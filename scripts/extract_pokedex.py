import csv
import json
import re
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed
from html import unescape
from pathlib import Path
from urllib.request import Request, urlopen

SOURCE_URL = "https://pokemondb.net/pokedex/national"
POKEAPI_URL = "https://pokeapi.co/api/v2/pokemon"
ROOT = Path(__file__).resolve().parents[1]
DATA_DIR = ROOT / "pokedex-data"
IMAGE_DIR = DATA_DIR / "images"

GENERATION_RANGES = {
    1: (1, 151),
    2: (152, 251),
    3: (252, 386),
    4: (387, 493),
    5: (494, 649),
    6: (650, 721),
    7: (722, 809),
    8: (810, 905),
    9: (906, 1025),
}


def fetch(url, timeout=30):
    request = Request(url, headers={"User-Agent": "Mozilla/5.0 Poke-RPG Pokedex Extractor"})
    with urlopen(request, timeout=timeout) as response:
        return response.read()


def get_generation(serial):
    for generation, (start, end) in GENERATION_RANGES.items():
        if start <= serial <= end:
            return generation
    return 0


def extract_cards(html):
    cards = re.findall(r'<div class="infocard [^"]*">(.*?)</div>', html, flags=re.DOTALL)
    entries = []
    for card in cards:
        serial_match = re.search(r'<small>#(\d+)</small>', card)
        name_match = re.search(r'<a class="ent-name"[^>]*>([^<]+)</a>', card)
        image_match = re.search(r'<img[^>]+src="([^"]+)"[^>]+alt="([^"]+)"', card)
        if not image_match:
            image_match = re.search(r'<img[^>]+alt="([^"]+)"[^>]+src="([^"]+)"', card)
        type_matches = re.findall(r'class="itype [^"]+">([^<]+)</a>', card)
        if not (serial_match and name_match):
            continue
        serial = int(serial_match.group(1))
        name = unescape(name_match.group(1).strip())
        image_url = unescape(image_match.group(1)) if image_match else ""
        entries.append({
            "serial": serial,
            "name": name,
            "slug": re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-"),
            "generation": get_generation(serial),
            "types": [unescape(value.strip()) for value in type_matches],
            "image_url": image_url,
        })
    unique = {entry["serial"]: entry for entry in entries}
    return [unique[serial] for serial in sorted(unique)]


def enrich_entry(entry):
    try:
        data = json.loads(fetch(f"{POKEAPI_URL}/{entry['serial']}"))
        artwork = data["sprites"].get("other", {}).get("official-artwork", {})
        entry.update({
            "image_url": artwork.get("front_default") or artwork.get("front_shiny") or entry["image_url"],
            "height_m": data["height"] / 10,
            "weight_kg": data["weight"] / 10,
            "base_experience": data["base_experience"],
            "abilities": [ability["ability"]["name"] for ability in data["abilities"] if not ability["is_hidden"]],
            "hidden_abilities": [ability["ability"]["name"] for ability in data["abilities"] if ability["is_hidden"]],
            "base_stats": {stat["stat"]["name"]: stat["base_stat"] for stat in data["stats"]},
        })
    except Exception as error:
        print(f"Metadata unavailable for #{entry['serial']:04d} {entry['name']}: {error}", file=sys.stderr)
        entry.update({
            "height_m": None,
            "weight_kg": None,
            "base_experience": None,
            "abilities": [],
            "hidden_abilities": [],
            "base_stats": {},
        })
    return entry


def download_image(entry):
    if not entry["image_url"]:
        return
    generation_dir = IMAGE_DIR / f"generation-{entry['generation']}"
    generation_dir.mkdir(parents=True, exist_ok=True)
    filename = f"{entry['serial']:04d}-{entry['slug']}.png"
    try:
        image = fetch(entry["image_url"])
        (generation_dir / filename).write_bytes(image)
        entry["image_file"] = str((generation_dir / filename).relative_to(ROOT)).replace("\\", "/")
    except Exception as error:
        print(f"Image unavailable for #{entry['serial']:04d} {entry['name']}: {error}", file=sys.stderr)
        entry["image_file"] = ""


def main():
    html = fetch(SOURCE_URL).decode("utf-8", errors="replace")
    entries = extract_cards(html)
    if not entries:
        raise RuntimeError("No Pokemon cards could be parsed from PokemonDB.")

    DATA_DIR.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(max_workers=12) as executor:
        futures = [executor.submit(enrich_entry, entry) for entry in entries]
        for future in as_completed(futures):
            future.result()

    with ThreadPoolExecutor(max_workers=12) as executor:
        futures = [executor.submit(download_image, entry) for entry in entries]
        for future in as_completed(futures):
            future.result()

    (DATA_DIR / "pokedex.json").write_text(json.dumps(entries, indent=2, ensure_ascii=False), encoding="utf-8")

    fieldnames = [
        "serial", "name", "slug", "generation", "types", "height_m", "weight_kg",
        "base_experience", "abilities", "hidden_abilities", "base_stats", "image_url", "image_file"
    ]
    with (DATA_DIR / "pokedex.csv").open("w", newline="", encoding="utf-8") as csv_file:
        writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
        writer.writeheader()
        for entry in entries:
            row = dict(entry)
            row["types"] = " | ".join(entry["types"])
            row["abilities"] = " | ".join(entry["abilities"])
            row["hidden_abilities"] = " | ".join(entry["hidden_abilities"])
            row["base_stats"] = json.dumps(entry["base_stats"], ensure_ascii=False)
            writer.writerow(row)

    print(f"Extracted {len(entries)} Pokemon across generations 1-{get_generation(entries[-1]['serial'])}.")
    print(f"Data: {DATA_DIR / 'pokedex.json'}")
    print(f"Data: {DATA_DIR / 'pokedex.csv'}")
    print(f"Images: {IMAGE_DIR}")


if __name__ == "__main__":
    main()
