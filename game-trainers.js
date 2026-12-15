(function (root) {
  const isCommonJS = typeof module !== "undefined" && module.exports;
  const FORM_ALIASES = {
    "alolan rattata": { slug: "rattata", types: ["dark", "normal"] },
    "alolan persian": { slug: "persian", types: ["dark"] },
    "alolan marowak": { slug: "marowak", types: ["fire", "ghost"] },
    "galarian weezing": { slug: "weezing", types: ["poison", "fairy"] },
    "galarian mr. mime": { slug: "mr-mime", types: ["ice", "psychic"] },
    "galarian rapidash": { slug: "rapidash", types: ["psychic", "fairy"] },
    "galarian yamask": { slug: "yamask", types: ["ground", "ghost"] },
    "nidoran♀": { id: 29 },
    "nidoran♂": { id: 32 }
  };
  const ROMAN_NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];
  const IMAGE_SLUG_OVERRIDES = {
    "lt. surge": "ltsurge",
    "crasher wake": "crasherwake",
    "tate and liza": "tate"
  };

  function normalizeName(name) {
    return String(name).normalize("NFKD").toLowerCase()
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function trainerImageSlug(name) {
    const key = String(name).toLowerCase();
    if (IMAGE_SLUG_OVERRIDES[key]) return IMAGE_SLUG_OVERRIDES[key];
    return normalizeName(key.split(" / ")[0]);
  }

  function createTeam(species, generation, challengeIndex, configurationIndex = 0) {
    const region = root.GameTrainerData.generations[generation - 1];
    const trainer = region?.leaders[challengeIndex];
    if (!trainer) throw new RangeError("Unknown generation or trainer index");

    if (trainer.configurations?.length && !trainer.configurations[configurationIndex]) {
      throw new RangeError("Unknown Gym battle configuration");
    }
    const configuration = trainer.configurations?.[configurationIndex] || null;
    const teamNames = configuration?.team || trainer.team;
    const aceName = configuration?.ace || trainer.ace;
    if (!Array.isArray(teamNames)) throw new Error(`No configured team for ${trainer.name}.`);

    const bySlug = new Map(species.map((entry) => [normalizeName(entry.name), entry]));
    const byId = new Map(species.map((entry) => [Number(entry.id), entry]));
    const resolved = teamNames.map((requestedName) => {
      const alias = FORM_ALIASES[String(requestedName).toLowerCase()];
      const base = alias?.id ? byId.get(alias.id) : bySlug.get(alias?.slug || normalizeName(requestedName));
      if (!base) throw new Error(`Pokédex entry is missing for ${requestedName} (${trainer.name}).`);
      return {
        ...base,
        battleName: requestedName,
        types: alias?.types || base.types,
        isAce: normalizeName(requestedName) === normalizeName(aceName)
      };
    });

    const teamSize = generation === 1 ? 5 : 4;
    let selected = resolved.slice(0, teamSize);
    const ace = resolved.find((entry) => entry.isAce);
    if (!ace) throw new Error(`Configured ace ${aceName} is missing from ${trainer.name}'s team.`);
    if (!selected.some((entry) => entry.isAce)) selected = [...selected.slice(0, teamSize - 1), ace];
    if (selected.length !== teamSize) throw new Error(`${trainer.name}'s configured roster does not meet the ${teamSize}-Pokémon game team size.`);

    const level = Math.max(8, 8 + (generation - 1) * 8 + challengeIndex * 4);
    return {
      trainer,
      configuration,
      team: selected.map((entry) => ({ ...entry, level })),
      aceName
    };
  }

  function initializeData(records) {
    const generations = records.map((entry, index) => ({
      ...entry,
      generation: index + 1,
      roman: ROMAN_NUMERALS[index],
      leaders: entry.leaders.map((trainer) => ({
        ...trainer,
        generation: index + 1,
        image: `https://battlenest.jp/static/trainers-sd/${trainerImageSlug(trainer.name)}.png`
      }))
    }));
    const data = Object.freeze({
      generations: Object.freeze(generations),
      createTeam
    });
    root.GameTrainerData = data;
    return data;
  }

  if (isCommonJS) {
    module.exports = initializeData(require("./data/gym-leaders.json"));
  } else {
    root.GameTrainerData = {
      ready: fetch("data/gym-leaders.json")
        .then((response) => {
          if (!response.ok) throw new Error(`Gym Leader data request failed with status ${response.status}`);
          return response.json();
        })
        .then(initializeData)
    };
  }
})(globalThis);
