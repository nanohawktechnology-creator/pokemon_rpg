const STORAGE_KEY = "pokemon-rpg-profiles";
const LANGUAGE_KEY = "pokemon-rpg-language";
const STARTERS = [
  { name: "Bulbasaur", type: "Grass / Poison", icon: "🌱", id: 1 },
  { name: "Charmander", type: "Fire", icon: "🔥", id: 4 },
  { name: "Squirtle", type: "Water", icon: "💧", id: 7 }
];
const LANGUAGES = ["English", "Spanish", "French", "Japanese", "Chinese", "Portuguese", "German"];
const LOCATIONS = [
  { name: "Forest Map", icon: "🌳", description: "Explore forest paths and search the tall grass for wild Pokemon.", types: ["grass", "normal", "ground", "flying", "water", "poison", "bug"] },
  { name: "Fire Map", icon: "🔥", description: "Explore a volcanic landscape filled with rocky trails and warm caves.", types: ["fire", "rock", "ground", "dragon"] },
  { name: "Mansion Map", icon: "🏚️", description: "Search an old mansion for unusual Pokemon hiding in its rooms.", types: ["ghost", "psychic", "poison", "dark"] },
  { name: "Factory Map", icon: "🏭", description: "Explore an abandoned factory full of machinery and hidden corners.", types: ["electric", "steel", "poison"] },
  { name: "Ice Map", icon: "❄️", description: "Explore a frozen landscape and its slippery ice caves.", types: ["ice", "water", "psychic"] },
  { name: "Cave Map", icon: "🪨", description: "Search a winding cave for Pokemon from across the Pokedex.", types: ["rock", "ground", "bug", "dragon"] }
];
const REGION_MAPS = [
  { generation: 1, region: "Kanto", group: "Core", subtitle: "Kanto region", locations: ["Pallet Town", "Viridian Forest", "Mt. Moon", "Cerulean Cave", "Silph Co."] },
  { generation: 2, region: "Johto", group: "Core", subtitle: "Johto region", locations: ["New Bark Town", "Ilex Forest", "Mt. Silver", "Lake of Rage", "Bell Tower"] },
  { generation: 3, region: "Hoenn", group: "Core", subtitle: "Hoenn region", locations: ["Littleroot Town", "Petalburg Woods", "Mt. Chimney", "Sootopolis City", "Sky Pillar"] },
  { generation: 4, region: "Sinnoh", group: "Core", subtitle: "Sinnoh region", locations: ["Twinleaf Town", "Eterna Forest", "Mt. Coronet", "Distortion World", "Snowpoint Temple"] },
  { generation: 5, region: "Unova", group: "Core", subtitle: "Unova region", locations: ["Nuvema Town", "Pinwheel Forest", "Twist Mountain", "Black City", "Victory Road"] },
  { generation: 6, region: "Kalos", group: "Plus", subtitle: "Kalos region", locations: ["Lumiose City", "Santalune Forest", "Glittering Cave", "Terminus Cave", "Pokémon Village"] },
  { generation: 7, region: "Alola", group: "Plus", subtitle: "Alola region", locations: ["Melemele Island", "Akala Island", "Ula'ula Island", "Poni Island", "Ultra Space"] },
  { generation: 8, region: "Galar", group: "Plus", subtitle: "Galar region", locations: ["Postwick", "Glimwood Tangle", "Ballonlea", "Slumbering Weald", "Energy Plant"] },
  { generation: 9, region: "Paldea", group: "Plus", subtitle: "Paldea region", locations: ["Los Platos", "Casseroya Lake", "Glaseado Mountain", "Area Zero", "Great Crater"] }
];
const GENERATION_CHALLENGES = REGION_MAPS.map((region, index) => ({
  generation: region.generation,
  region: GameReferenceData.generations[String(region.generation)].region,
  challengeLabel: GameTrainerData.generations[index].challengeLabel,
  league: GameReferenceData.generations[String(region.generation)].league,
  leaders: GameTrainerData.generations[index].leaders
}));
const LEGACY_MAP_NAMES = {
  Forest: "Forest Map",
  Fire: "Fire Map",
  Mansion: "Mansion Map",
  Factory: "Factory Map",
  Ice: "Ice Map",
  Cave: "Cave Map",
  "Forests & Jungles": "Forest Map",
  "Caves & Tunnels": "Cave Map",
  "Volcanoes & Fiery Areas": "Fire Map",
  "Ice Caves & Snowfields": "Ice Map",
  "Mountains & Canyons": "Cave Map",
  "Water Bodies & Underwater": "Forest Map",
  "Deserts & Wastelands": "Fire Map",
  "Swamps & Marshes": "Forest Map",
  "Meadows, Plains & Beaches": "Forest Map",
  "Mansions & Abandoned Buildings": "Mansion Map",
  "Towers & Burial Grounds": "Mansion Map",
  "Ruins & Temples": "Cave Map",
  "Power Plants & Factories": "Factory Map",
  "Villainous Team Bases": "Factory Map",
  "Victory Roads": "Cave Map",
  "Safari Zones & Parks": "Forest Map",
  "Dimensions & Special Realms": "Mansion Map"
};
const POKEMON_API = "https://pokeapi.co/api/v2";
const MAX_POKEMON_ID = 1025;
const POKEDEX_PAGE_SIZE = 30;
const SHINY_RATE = 4096;
const NO_ENCOUNTER_CHANCE = 0.25;
const MIN_POKEMON_LEVEL = 15;
const MAX_POKEMON_LEVEL = 100;
const HP_PER_POKEMON_LEVEL = 4;
const LEGENDARY_MYTHICAL_MIN_PLAYER_LEVEL = 800;
const GYM_COIN_REWARD = 500;
const TRAINER_CATEGORIES = [
  { tier: 1, min: 21, max: 40, avatar: "🧢", trainers: ["Bug Catcher Milo", "Lass Nia", "Youngster Theo"] },
  { tier: 2, min: 41, max: 60, avatar: "🎒", trainers: ["Hiker Rowan", "Camper June", "Picnicker Ava"] },
  { tier: 3, min: 61, max: 80, avatar: "🧭", trainers: ["Ace Trainer Kai", "Ranger Mira", "Veteran Sol"] },
  { tier: 4, min: 81, max: 100, avatar: "🏅", trainers: ["Elite Trainer Iris", "Champion Scout Leon", "Master Trainer Skye"] }
];
const SHOP_ITEMS = [
  { id: "poke-ball", name: "Poke Ball", price: 200, tier: 1, category: "capture", catchRate: 0.65 },
  { id: "great-ball", name: "Great Ball", price: 300, tier: 1, category: "capture", catchRate: 0.8 },
  { id: "ultra-ball", name: "Ultra Ball", price: 1000, tier: 2, category: "capture", catchRate: 0.95 },
  { id: "master-ball", name: "Master Ball", price: 500, tier: 2, category: "capture", catchRate: 1 },
  { id: "master-ball-5000", name: "Master Ball", price: 5000, tier: 2, category: "capture", catchRate: 1 },
  { id: "premier-ball", name: "Premier Ball", price: 200, tier: 1, category: "capture", catchRate: 0.65 },
  { id: "net-ball", name: "Net Ball", price: 1000, tier: 1, category: "capture", catchRate: 0.75 },
  { id: "dive-ball", name: "Dive Ball", price: 1000, tier: 1, category: "capture", catchRate: 0.75 },
  { id: "nest-ball", name: "Nest Ball", price: 1000, tier: 1, category: "capture", catchRate: 0.7 },
  { id: "repeat-ball", name: "Repeat Ball", price: 1000, tier: 1, category: "capture", catchRate: 0.8 },
  { id: "timer-ball", name: "Timer Ball", price: 1000, tier: 1, category: "capture", catchRate: 0.8 },
  { id: "dusk-ball", name: "Dusk Ball", price: 1000, tier: 1, category: "capture", catchRate: 0.85 },
  { id: "quick-ball", name: "Quick Ball", price: 1000, tier: 1, category: "capture", catchRate: 0.8 },
  { id: "luxury-ball", name: "Luxury Ball", price: 1000, tier: 1, category: "capture", catchRate: 0.65 },
  { id: "heal-ball", name: "Heal Ball", price: 300, tier: 1, category: "capture", catchRate: 0.65 },
  { id: "potion", name: "Potion", price: 200, tier: 1, category: "healing", heal: 20 },
  { id: "super-potion", name: "Super Potion", price: 500, tier: 1, category: "healing", heal: 50 },
  { id: "hyper-potion", name: "Hyper Potion", price: 2500, tier: 2, category: "healing", heal: 200 },
  { id: "max-potion", name: "Max Potion", price: 4000, tier: 2, category: "healing", heal: "max" },
  { id: "full-restore", name: "Full Restore", price: 5000, tier: 2, category: "healing", heal: "max", status: "all" },
  { id: "antidote", name: "Antidote", price: 100, tier: 1, category: "healing", status: "poisoned" },
  { id: "paralyze-heal", name: "Paralyze Heal", price: 200, tier: 1, category: "healing", status: "paralyzed" },
  { id: "burn-heal", name: "Burn Heal", price: 250, tier: 1, category: "healing", status: "burned" },
  { id: "ice-heal", name: "Ice Heal", price: 250, tier: 1, category: "healing", status: "frozen" },
  { id: "awakening", name: "Awakening", price: 250, tier: 1, category: "healing", status: "asleep" },
  { id: "full-heal", name: "Full Heal", price: 600, tier: 1, category: "healing", status: "all" },
  { id: "revive", name: "Revive", price: 1500, tier: 2, category: "healing", revive: 0.5 },
  { id: "max-revive", name: "Max Revive", price: 4000, tier: 2, category: "healing", revive: 1 },
  { id: "rare-candy", name: "Rare Candy", price: 5000, tier: 1, category: "training" },
  { id: "fire-stone", name: "Fire Stone", price: 10000, tier: 1, category: "evolution" },
  { id: "water-stone", name: "Water Stone", price: 10000, tier: 1, category: "evolution" },
  { id: "thunder-stone", name: "Thunder Stone", price: 10000, tier: 1, category: "evolution" },
  { id: "leaf-stone", name: "Leaf Stone", price: 10000, tier: 1, category: "evolution" },
  { id: "moon-stone", name: "Moon Stone", price: 10000, tier: 1, category: "evolution" },
  { id: "sun-stone", name: "Sun Stone", price: 10000, tier: 2, category: "evolution" },
  { id: "shiny-stone", name: "Shiny Stone", price: 10000, tier: 2, category: "evolution" },
  { id: "dusk-stone", name: "Dusk Stone", price: 10000, tier: 2, category: "evolution" },
  { id: "dawn-stone", name: "Dawn Stone", price: 10000, tier: 2, category: "evolution" },
  { id: "icy-rock", name: "Icy Rock", price: 10000, tier: 2, category: "evolution" },
  { id: "moss-rock", name: "Moss Rock", price: 10000, tier: 2, category: "evolution" },
  { id: "ice-stone", name: "Ice Stone", price: 10000, tier: 2, category: "evolution" },
  { id: "kings-rock", name: "King's Rock", price: 10000, tier: 2, category: "evolution" },
  { id: "metal-coat", name: "Metal Coat", price: 20000, tier: 2, category: "evolution" },
  { id: "dragon-scale", name: "Dragon Scale", price: 20000, tier: 2, category: "evolution" },
  { id: "upgrade", name: "Up-Grade", price: 20000, tier: 2, category: "evolution" },
  { id: "dubious-disc", name: "Dubious Disc", price: 20000, tier: 2, category: "evolution" },
  { id: "protector", name: "Protector", price: 30000, tier: 2, category: "evolution" },
  { id: "electirizer", name: "Electrizer", price: 30000, tier: 2, category: "evolution" },
  { id: "magmarizer", name: "Magmarizer", price: 30000, tier: 2, category: "evolution" },
  { id: "reaper-cloth", name: "Reaper Cloth", price: 20000, tier: 2, category: "evolution" },
  { id: "prism-scale", name: "Prism Scale", price: 1500, tier: 2, category: "evolution" },
  { id: "sachet", name: "Sachet", price: 1500, tier: 2, category: "evolution" },
  { id: "whipped-dream", name: "Whipped Dream", price: 1500, tier: 2, category: "evolution" },
  { id: "razor-claw", name: "Razor Claw", price: 1500, tier: 2, category: "evolution" },
  { id: "razor-fang", name: "Razor Fang", price: 1500, tier: 2, category: "evolution" },
  { id: "deep-sea-tooth", name: "Deep Sea Tooth", price: 15000, tier: 2, category: "evolution" },
  { id: "deep-sea-scale", name: "Deep Sea Scale", price: 15000, tier: 2, category: "evolution" },
  { id: "prism-scale", name: "Prism Scale", price: 15000, tier: 2, category: "evolution" },
  { id: "sachet", name: "Sachet", price: 20000, tier: 2, category: "evolution" },
  { id: "whipped-dream", name: "Whipped Dream", price: 20000, tier: 2, category: "evolution" },
  { id: "razor-claw", name: "Razor Claw", price: 20000, tier: 2, category: "evolution" },
  { id: "razor-fang", name: "Razor Fang", price: 20000, tier: 2, category: "evolution" },
  { id: "oval-stone", name: "Oval Stone", price: 1500, tier: 2, category: "evolution" },
  { id: "sweet-apple", name: "Sweet Apple", price: 1500, tier: 2, category: "evolution" },
  { id: "tart-apple", name: "Tart Apple", price: 1500, tier: 2, category: "evolution" },
  { id: "cracked-pot", name: "Cracked Pot", price: 1500, tier: 2, category: "evolution" },
  { id: "chipped-pot", name: "Chipped Pot", price: 1500, tier: 2, category: "evolution" },
  { id: "galarica-cuff", name: "Galarica Cuff", price: 1500, tier: 2, category: "evolution" },
  { id: "galarica-wreath", name: "Galarica Wreath", price: 1500, tier: 2, category: "evolution" },
  { id: "black-augurite", name: "Black Augurite", price: 1500, tier: 2, category: "evolution" },
  { id: "peat-block", name: "Peat Block", price: 1500, tier: 2, category: "evolution" },
  { id: "auspicious-armor", name: "Auspicious Armor", price: 1500, tier: 2, category: "evolution" },
  { id: "malicious-armor", name: "Malicious Armor", price: 1500, tier: 2, category: "evolution" },
  { id: "syrupy-apple", name: "Syrupy Apple", price: 1500, tier: 2, category: "evolution" },
  { id: "unremarkable-teacup", name: "Unremarkable Teacup", price: 1500, tier: 2, category: "evolution" },
  { id: "masterpiece-teacup", name: "Masterpiece Teacup", price: 1500, tier: 2, category: "evolution" },
  { id: "metal-alloy", name: "Metal Alloy", price: 1500, tier: 2, category: "evolution" },
  { id: "scroll-of-darkness", name: "Scroll of Darkness", price: 1500, tier: 2, category: "evolution" },
  { id: "scroll-of-waters", name: "Scroll of Waters", price: 1500, tier: 2, category: "evolution" },
  { id: "link-cable", name: "Link Cable", price: 20000, tier: 2, category: "evolution" }
];
const DEFAULT_INVENTORY = { "poke-ball": 5 };
const canUseHealingItem = GameRules.canUseHealingItem;
const applyHealingItem = GameRules.applyHealingItem;
const SHOP_CATALOG_IDS = [
  "poke-ball", "great-ball", "ultra-ball", "master-ball", "premier-ball", "net-ball", "dive-ball",
  "nest-ball", "repeat-ball", "timer-ball", "dusk-ball", "quick-ball", "luxury-ball", "heal-ball",
  "potion", "super-potion", "hyper-potion", "max-potion", "full-restore",
  "antidote", "paralyze-heal", "burn-heal", "ice-heal", "awakening", "full-heal", "revive", "max-revive",
  "rare-candy", "fire-stone",
  "water-stone", "thunder-stone", "leaf-stone", "moon-stone", "shiny-stone",
  "sun-stone", "dusk-stone", "dawn-stone", "icy-rock", "moss-rock",
  "kings-rock", "metal-coat", "protector", "dragon-scale", "electirizer",
  "magmarizer", "upgrade", "dubious-disc", "reaper-cloth", "deep-sea-tooth",
  "deep-sea-scale"
];
const SHOP_ITEM_DESCRIPTIONS = {
  "poke-ball": "A standard ball used to catch wild Pokémon.",
  "master-ball": "A high-performance ball that catches a wild Pokémon without fail.",
  "master-ball-5000": "A separately listed Master Ball catalogue offer.",
  "ultra-ball": "A dependable ball with an improved catch chance.",
  potion: "Restores 20 HP to one Pokémon.",
  "super-potion": "Restores 50 HP to one Pokémon.",
  "hyper-potion": "Restores up to 200 HP to one Pokémon.",
  "rare-candy": "Raises one Pokémon's level by one, following the game's level cap.",
  "fire-stone": "An evolution item used by compatible Pokémon.",
  "water-stone": "An evolution item used by compatible Pokémon.",
  "thunder-stone": "An evolution item used by compatible Pokémon.",
  "leaf-stone": "An evolution item used by compatible Pokémon.",
  "moon-stone": "An evolution item used by compatible Pokémon.",
  "shiny-stone": "An evolution item used by compatible Pokémon.",
  "sun-stone": "An evolution item used by compatible Pokémon.",
  "dusk-stone": "An evolution item used by compatible Pokémon.",
  "dawn-stone": "An evolution item used by compatible Pokémon.",
  "icy-rock": "A catalogue item; its evolution effect depends on existing game data.",
  "moss-rock": "A catalogue item; its evolution effect depends on existing game data.",
  "kings-rock": "An evolution item used by compatible Pokémon.",
  "metal-coat": "An evolution item used by compatible Pokémon.",
  protector: "An evolution item used by compatible Pokémon.",
  "dragon-scale": "An evolution item used by compatible Pokémon.",
  electirizer: "An evolution item used by compatible Pokémon.",
  magmarizer: "An evolution item used by compatible Pokémon.",
  upgrade: "An evolution item used by compatible Pokémon.",
  "dubious-disc": "An evolution item used by compatible Pokémon.",
  "reaper-cloth": "An evolution item used by compatible Pokémon.",
  "deep-sea-tooth": "An evolution item used by compatible Pokémon.",
  "deep-sea-scale": "An evolution item used by compatible Pokémon."
};
const MY_POKEMON_PAGE_SIZE = 40;
const MY_POKEMON_MAX_PAGES = 30;
const COIN_PACKAGES = [
  { name: "Package 1", coins: 10000 },
  { name: "Package 2", coins: 100000 },
  { name: "Package 3", coins: 1000000 },
  { name: "Package 4", coins: 10000000 }
];
const BADGE_MOTIFS = [
  '<circle cx="24" cy="24" r="6"/>',
  '<path d="M24 15 33 24 24 33 15 24Z"/>',
  '<path d="m24 13 3.2 7 7.6.8-5.7 5.2 1.6 7.5-6.7-3.8-6.7 3.8 1.6-7.5-5.7-5.2 7.6-.8Z"/>',
  '<path d="M17 17h14v14H17z"/><path d="M20 24h8"/>',
  '<path d="m24 14 8 5v10l-8 5-8-5V19z"/><circle cx="24" cy="24" r="3"/>',
  '<path d="M24 14v20M14 24h20M17 17l14 14m0-14L17 31"/>',
  '<path d="M24 14c5 5 8 8 8 12a8 8 0 1 1-16 0c0-4 3-7 8-12Z"/>',
  '<path d="M16 28c4-1 6-4 8-11 2 7 4 10 8 11-4 1-6 3-8 7-2-4-4-6-8-7Z"/>'
];

function renderTrainerPortrait(generation, index, name) {
  const trainer = GameTrainerData.generations[generation - 1]?.leaders[index];
  const source = trainer?.image || `https://battlenest.jp/static/trainers-sd/${name.toLowerCase().replace(/[^a-z0-9]+/g, "")}.png`;
  return `<img class="trainer-portrait-art" src="${escapeHTML(source)}" alt="${escapeHTML(name)} artwork" loading="lazy" onerror="this.hidden=true">`;
}

function renderBadgeArtwork(generation, index, earned = false) {
  const hue = (generation * 31 + index * 41) % 360;
  const motif = BADGE_MOTIFS[index % BADGE_MOTIFS.length];
  return `<svg class="badge-art${earned ? " is-earned" : ""}" viewBox="0 0 48 48" role="img" aria-label="${earned ? "Earned" : "Locked"} original badge ${index + 1}">
    <path class="badge-shell" d="m24 3 19 11v20L24 45 5 34V14Z" fill="hsl(${hue} 68% 48%)"/>
    <path d="m24 8 14 8v15l-14 9-14-9V16Z" fill="hsl(${hue} 68% 30%)"/>
    <g class="badge-motif" fill="none" stroke="#fff1cb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${motif}</g>
  </svg>`;
}

function renderItemIcon(item) {
  const hue = [...item.id].reduce((sum, character) => sum + character.charCodeAt(0), 0) % 360;
  const icon = item.category === "capture"
    ? '<path d="M14 24 24 13l10 11-10 11Z"/><path d="M19 24h10"/>'
    : item.category === "healing"
      ? '<path d="M20 12h8v6l7 6v12H13V24l7-6Z"/><path d="M18 28h12M24 22v12"/>'
      : item.category === "training"
        ? '<path d="m24 11 4 9 10 1-7.5 6.5 2.5 10L24 32l-9 5 2.5-10L10 21l10-1Z"/>'
        : '<path d="m24 9 12 8v14l-12 8-12-8V17Z"/><path d="m24 9 0 30m12-22-24 14"/>'
  return `<svg class="item-art" viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="21" fill="hsl(${hue} 45% 21%)"/>
    <g fill="none" stroke="hsl(${hue} 82% 72%)" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">${icon}</g>
  </svg>`;
}

function itemEffectSummary(item) {
  if (item.category === "capture") return `Base catch chance: ${Math.round(item.catchRate * 100)}%`;
  if (item.category === "healing") {
    if (item.revive) return `Revives a fainted Pokémon to ${item.revive === 1 ? "full" : "half"} HP`;
    if (item.status) return item.status === "all" ? "Restores full HP and clears status" : `Cures ${item.status}`;
    return item.heal === "max" ? "Fully restores HP" : `Restores ${item.heal} HP`;
  }
  if (item.category === "training") return "Raises one Pokémon by one level";
  return item.category === "evolution" ? "Evolution material" : "Adventure supply";
}

const screen = document.querySelector("#screen");
document.querySelector(".brand").addEventListener("click", (event) => {
  event.preventDefault();
  renderHome();
});
let selectedStarter = "";
let noticeTimer;
let activeProfileId = "";
let activeView = "dashboard";
let activePokemonTab = "owned";
let activeTrainerTab = "profile";
let battleTab = "menu";
let selectedGymGeneration = 1;
let gymPreview = null;
let selectedTrainerTier = null;
let trainerPreview = null;
let pendingHealingItemId = "";
let myPokemonPage = 0;
let myPokemonSearch = "";
let myPokemonGeneration = "";
let myPokemonType = "";
let myPokemonSort = "number";
let ownedPokemonDetailsIndex = -1;
let wildEncounter = null;
let wildBattle = null;
let noPokemonFound = false;
let selectedMapDetails = false;
let encounterLoadingProfileId = "";
let encounterRequestId = 0;
let dexEntries = null;
let dexLoadPromise = null;
let dexError = "";
let dexPage = 0;
let dexSearch = "";
let dexGeneration = "";
let dexType = "";
let dexCaughtFilter = "all";
let dexSelected = null;
let dexDetails = null;
let dexDetailRequestId = 0;
let tierSearch = "";
let tierFilter = "all";
let tierSort = "number";
let tierGeneration = "";
let pokemonInfoId = null;
const gymRosterCache = new Map();
const speciesDetailsCache = new Map();
const evolutionChainCache = new Map();
const pokemonMoveCache = new Map();
const moveDetailsCache = new Map();
let trainerBattle = null;
let moveEditor = null;
let pendingEvolution = null;

function getProfiles() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter((profile) =>
      profile && typeof profile.id === "string" && typeof profile.name === "string" &&
      STARTERS.some((starter) => starter.name === profile.starter)
    ).map((profile) => {
      const caught = Array.isArray(profile.caught)
        ? profile.caught.filter((pokemon) => pokemon && typeof pokemon.name === "string").map(normalizePokemon)
        : [createPokemon(profile.starter)];
      if (!caught.length) caught.push(createPokemon(profile.starter));
      const savedInventory = profile.inventory && typeof profile.inventory === "object" && !Array.isArray(profile.inventory)
        ? profile.inventory
        : DEFAULT_INVENTORY;
      const inventory = Object.fromEntries(SHOP_ITEMS.map(({ id }) => [
        id,
        Number.isInteger(savedInventory[id]) ? Math.max(0, savedInventory[id]) : 0
      ]));
      const seenPokemon = [...new Set([
        ...(Array.isArray(profile.seenPokemon) ? profile.seenPokemon.filter((name) => typeof name === "string") : []),
        ...caught.map((pokemon) => pokemon.name)
      ].map((name) => name.toLowerCase()))];
      const team = Array.isArray(profile.team)
        ? [...new Set(profile.team.filter((name) => typeof name === "string"))].filter((name) =>
          caught.some((pokemon) => pokemon.name === name)
        ).slice(0, 6)
        : [];
      if (!team.length && caught.length) {
        team.push(caught.find((pokemon) => pokemon.name === profile.starter)?.name || caught[0].name);
      }
      const savedBadges = profile.gymBadges && typeof profile.gymBadges === "object"
        ? profile.gymBadges
        : {};
      const gymBadges = Object.fromEntries(GENERATION_CHALLENGES.map(({ generation }) => {
        const badges = Array.isArray(savedBadges[generation]) ? savedBadges[generation] : [];
        return [generation, [...new Set(badges.filter((index) =>
          Number.isInteger(index) && index >= 0 &&
          index < GENERATION_CHALLENGES[generation - 1].leaders.length
        ))]];
      }));
      return {
        ...profile,
        caught,
        seenPokemon,
        level: Number.isInteger(profile.level)
          ? Math.max(1, Math.min(9999, profile.level))
          : derivePlayerLevel(profile),
        playerExp: Number.isInteger(profile.playerExp) ? Math.max(0, profile.playerExp) : 0,
        totalPlayerExp: Number.isInteger(profile.totalPlayerExp) ? Math.max(0, profile.totalPlayerExp) : 0,
        coins: Number.isInteger(profile.coins) ? Math.max(0, profile.coins) : 1000,
        totalCoinsEarned: Number.isInteger(profile.totalCoinsEarned) ? Math.max(0, profile.totalCoinsEarned) : 0,
        totalCoinsSpent: Number.isInteger(profile.totalCoinsSpent) ? Math.max(0, profile.totalCoinsSpent) : 0,
        coinTransactions: Array.isArray(profile.coinTransactions)
          ? profile.coinTransactions.filter((entry) => entry && Number.isFinite(entry.amount) &&
            typeof entry.reason === "string" && typeof entry.timestamp === "string").slice(-500)
          : [],
        battlesWon: Number.isInteger(profile.battlesWon) ? Math.max(0, profile.battlesWon) : 0,
        battlesLost: Number.isInteger(profile.battlesLost) ? Math.max(0, profile.battlesLost) : 0,
        trainerWins: Number.isInteger(profile.trainerWins) ? Math.max(0, profile.trainerWins) : 0,
        wildBattlesWon: Number.isInteger(profile.wildBattlesWon) ? Math.max(0, profile.wildBattlesWon) : 0,
        wildBattlesLost: Number.isInteger(profile.wildBattlesLost) ? Math.max(0, profile.wildBattlesLost) : 0,
        pokemonEvolutions: Number.isInteger(profile.pokemonEvolutions) ? Math.max(0, profile.pokemonEvolutions) : 0,
        inventory,
        team,
        unlockedGeneration: Number.isInteger(profile.unlockedGeneration)
          ? Math.max(1, Math.min(9, profile.unlockedGeneration))
          : 1,
        gymBadges,
        visitedMaps: Array.isArray(profile.visitedMaps)
          ? [...new Set(profile.visitedMaps.map((name) => LEGACY_MAP_NAMES[name] || name))]
          : [],
        mapExplorations: profile.mapExplorations && typeof profile.mapExplorations === "object"
          ? Object.fromEntries(LOCATIONS.map((location) => [
            location.name,
            Number.isInteger(profile.mapExplorations[location.name]) ? Math.max(0, profile.mapExplorations[location.name]) : 0
          ]))
          : {},
        currentMap: typeof profile.currentMap === "string"
          ? LEGACY_MAP_NAMES[profile.currentMap] || profile.currentMap
          : "Forest Map"
      };
    }) : [];
  } catch (error) {
    console.error("Could not read saved Pokemon RPG profiles.", error);
    return [];
  }
}

function saveProfiles(profiles) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
    document.querySelector("#save-status").textContent = "Saved on this device";
  } catch (error) {
    console.error("Could not save Pokemon RPG profiles.", error);
    document.querySelector("#save-status").textContent = "Save failed";
    showNotice("Your game could not be saved in this browser. Check available storage and try again.");
    throw error;
  }
}

function getPokemonMaxHp(level) {
  return Math.min(MAX_POKEMON_LEVEL, Math.max(MIN_POKEMON_LEVEL, level)) * HP_PER_POKEMON_LEVEL;
}

function getHealthColor(currentHP, maxHP) {
  if (maxHP <= 0) return "#EF4444";

  const percentage = Math.max(
    0,
    Math.min(100, (currentHP / maxHP) * 100)
  );

  if (percentage > 50) return "#22C55E";
  if (percentage > 25) return "#FACC15";

  return "#EF4444";
}

function getHealthPercentage(currentHP, maxHP) {
  if (!Number.isFinite(maxHP) || maxHP <= 0 || !Number.isFinite(currentHP)) return 0;
  return Math.max(0, Math.min(100, (currentHP / maxHP) * 100));
}

function renderHealthMeter(currentHP, maxHP) {
  const safeMax = Number.isFinite(maxHP) ? Math.max(0, maxHP) : 0;
  const safeCurrent = Number.isFinite(currentHP)
    ? Math.max(0, Math.min(safeMax, currentHP))
    : 0;
  const percentage = getHealthPercentage(safeCurrent, safeMax);

  return `<div class="pokemon-health-meter">
    <div class="pokemon-health-track" role="progressbar" aria-label="Pokémon HP" aria-valuemin="0" aria-valuemax="${safeMax}" aria-valuenow="${safeCurrent}">
      <i style="width:${percentage}%;background-color:${getHealthColor(safeCurrent, safeMax)}"></i>
    </div>
    <small>${safeCurrent}/${safeMax} HP</small>
  </div>`;
}

function normalizePokemon(pokemon) {
  const level = Math.min(MAX_POKEMON_LEVEL, Math.max(
    MIN_POKEMON_LEVEL,
    Number.isInteger(pokemon.level) ? pokemon.level : MIN_POKEMON_LEVEL
  ));
  const oldMaxHp = Number.isFinite(pokemon.maxHp) && pokemon.maxHp > 0
    ? pokemon.maxHp
    : getPokemonMaxHp(level);
  const oldHp = Number.isFinite(pokemon.hp)
    ? Math.min(oldMaxHp, Math.max(0, pokemon.hp))
    : oldMaxHp;
  const maxHp = getPokemonMaxHp(level);
  return {
    ...pokemon,
    id: Number.isInteger(pokemon.id) && pokemon.id >= 1 && pokemon.id <= MAX_POKEMON_ID
      ? pokemon.id
      : STARTERS.find((starter) => starter.name.toLowerCase() === pokemon.name.toLowerCase())?.id,
    level,
    experience: Number.isInteger(pokemon.experience) ? Math.max(0, pokemon.experience) : 0,
    totalExperience: Number.isInteger(pokemon.totalExperience) ? Math.max(0, pokemon.totalExperience) : 0,
    moves: Array.isArray(pokemon.moves) ? pokemon.moves.slice(0, 4) : [],
    hp: Math.round((oldHp / oldMaxHp) * maxHp),
    maxHp
  };
}

function createPokemon(name, level = MIN_POKEMON_LEVEL, details = {}) {
  const normalizedLevel = Math.min(MAX_POKEMON_LEVEL, Math.max(MIN_POKEMON_LEVEL, level));
  const maxHp = getPokemonMaxHp(normalizedLevel);
  return { ...details, name, level: normalizedLevel, experience: 0, totalExperience: 0, hp: maxHp, maxHp };
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function renderHome() {
  encounterRequestId += 1;
  encounterLoadingProfileId = "";
  wildEncounter = null;
  wildBattle = null;
  noPokemonFound = false;
  selectedMapDetails = false;
  pendingEvolution = null;
  screen.innerHTML = `
    <div class="home-layout">
      <div class="hero">
        <h1 class="home-logo">POKE RPG</h1>
      </div>
      <nav class="menu-card" aria-label="Main menu">
        <button class="menu-button" data-action="load"><span class="menu-label"><span class="menu-icon">▣</span><strong>Load Game</strong></span><span class="arrow">›</span></button>
        <button class="menu-button" data-action="new"><span class="menu-label"><span class="menu-icon">✚</span><strong>New Game</strong></span><span class="arrow">›</span></button>
        <button class="menu-button" data-action="settings"><span class="menu-label"><span class="menu-icon">⚙</span><strong>Options</strong></span><span class="arrow">›</span></button>
        <button class="menu-button" data-action="about"><span class="menu-label"><span class="menu-icon">ⓘ</span><strong>About</strong></span><span class="arrow">›</span></button>
      </nav>
    </div>`;
}

function renderNewGame() {
  selectedStarter = "";
  screen.innerHTML = `
    <div class="page-layout">
      <div class="page-heading">
        <div><span class="eyebrow">A new beginning</span><h1>Create your profile</h1><p>First, tell us what to call you.</p></div>
        <button class="back-button" data-action="home">← Main menu</button>
      </div>
      <form class="panel" id="new-game-form">
        <div class="form-section">
          <label class="form-label" for="trainer-name">Your name</label>
          <input class="text-input" id="trainer-name" name="name" maxlength="24" autocomplete="given-name" placeholder="Enter your name" required>
        </div>
        <div class="form-section">
          <h2 class="section-title">Choose your first partner</h2>
          <div class="starter-grid" role="group" aria-label="Starter Pokemon">
            ${STARTERS.map((starter) => `
              <button type="button" class="starter-card" data-starter="${starter.name}" aria-pressed="false">
                <img class="starter-pokemon-art" src="pokedex-data/images/generation-1/${String(starter.id).padStart(4, "0")}-${starter.name.toLowerCase()}.png" alt="${starter.name}">
                <strong>${starter.name}</strong><span class="starter-type">${starter.type}</span>
              </button>`).join("")}
          </div>
        </div>
        <button class="primary-button" id="start-game" type="submit" disabled>Choose a partner to continue</button>
      </form>
    </div>`;
}

function renderProfiles(mode = "load") {
  const profiles = getProfiles();
  const heading = mode === "users" ? "Game profiles" : "Load your game";
  const subheading = mode === "users" ? "Manage the adventures saved on this device." : "All saved profiles on this device are listed below.";
  screen.innerHTML = `
    <div class="page-layout">
      <div class="page-heading">
        <div><span class="eyebrow">${mode === "users" ? "Trainer list" : "Welcome back"}</span><h1>${heading}</h1><p>${subheading}</p></div>
        <button class="back-button" data-action="home">← Main menu</button>
      </div>
      <div class="panel">
        ${profiles.length ? `<div class="profile-list">${profiles.map((profile) => {
          const starter = STARTERS.find((item) => item.name === profile.starter);
          const created = new Date(profile.createdAt);
          const date = Number.isNaN(created.getTime()) ? "" : created.toLocaleDateString();
          return `<div class="profile-row">
            <div class="profile-info"><strong>${escapeHTML(profile.name)}</strong><span>Level ${getPlayerLevel(profile)} · ${starter.icon} ${starter.name}${date ? ` · Started ${date}` : ""}</span></div>
            <div class="profile-actions">
              ${mode === "load" ? `<button class="secondary-button" data-action="open-profile" data-id="${escapeHTML(profile.id)}">Continue</button>` : ""}
              <button class="danger-button" data-action="delete-profile" data-id="${escapeHTML(profile.id)}">Delete</button>
            </div>
          </div>`;
        }).join("")}</div>` : `<div class="empty-state">No saved profiles yet.<br>Start a new game to begin your adventure.</div>`}
      </div>
    </div>`;
}

function renderSettings() {
  const currentLanguage = localStorage.getItem(LANGUAGE_KEY) || "English";
  const animationSettings = BattleAnimations.getSettings();
  screen.innerHTML = `
    <div class="page-layout">
      <div class="page-heading">
        <div><span class="eyebrow">Preferences</span><h1>Options</h1><p>Choose your language and manage your local game data.</p></div>
        <button class="back-button" data-action="home">← Main menu</button>
      </div>
      <div class="panel">
        <label class="setting-row" for="animation-speed">
          <span class="setting-copy"><strong>Battle animation speed</strong><span>Adjust cinematic attack timing.</span></span>
          <select class="language-select" id="animation-speed" aria-label="Battle animation speed">
            <option value="slow"${animationSettings.speed === "slow" ? " selected" : ""}>Slow</option>
            <option value="normal"${animationSettings.speed === "normal" ? " selected" : ""}>Normal</option>
            <option value="fast"${animationSettings.speed === "fast" ? " selected" : ""}>Fast</option>
          </select>
        </label>
        <label class="setting-row" for="reduced-motion">
          <span class="setting-copy"><strong>Reduced battle motion</strong><span>Use subtle impacts instead of cinematic movement.</span></span>
          <select class="language-select" id="reduced-motion" aria-label="Reduced battle motion">
            <option value="false"${!animationSettings.reduced ? " selected" : ""}>Off</option>
            <option value="true"${animationSettings.reduced ? " selected" : ""}>On</option>
          </select>
        </label>
        <label class="setting-row" for="language-select">
          <span class="setting-copy"><strong>Display language</strong><span>English is selected by default.</span></span>
          <select class="language-select" id="language-select" aria-label="Display language">
            ${LANGUAGES.map((language) => `<option${language === currentLanguage ? " selected" : ""}>${language}</option>`).join("")}
          </select>
        </label>
        <div class="setting-row">
          <span class="setting-copy"><strong>Game profiles</strong><span>Manage the adventures saved on this device.</span></span>
          <button class="secondary-button" data-action="users">Manage profiles</button>
        </div>
        <div class="setting-row">
          <span class="setting-copy"><strong>Save data</strong><span>View sync status for your game data.</span></span>
          <button class="secondary-button" data-action="sync">Sync data</button>
        </div>
      </div>
      <div class="notice">Your language preference is saved on this device. Game text is currently available in English.</div>
    </div>`;
}

function renderAbout() {
  screen.innerHTML = `
    <div class="page-layout">
      <div class="page-heading">
        <div><span class="eyebrow">About</span><h1>Poke RPG</h1><p>A Pokémon-inspired adventure game.</p></div>
        <button class="back-button" data-action="home">← Main menu</button>
      </div>
      <div class="panel">
        <h2>Your adventure starts here</h2>
        <p>Choose a partner, explore regions, collect Pokémon, and take on trainer and gym challenges.</p>
        <button class="primary-button" data-action="home">Return to main menu</button>
      </div>
    </div>`;
}

function showNotice(message, success = false) {
  clearTimeout(noticeTimer);
  let notice = screen.querySelector(".notice");
  if (!notice) {
    notice = document.createElement("div");
    notice.className = "notice";
    const parent = screen.querySelector(".page-layout") || screen.querySelector("#hub-content") || screen.querySelector(".hub-main");
    parent?.append(notice);
  }
  if (notice) {
    notice.textContent = message;
    notice.classList.toggle("success", success);
    noticeTimer = setTimeout(() => notice.remove(), 5000);
  }
}

function renderSync() {
  screen.innerHTML = `
    <div class="page-layout">
      <div class="page-heading">
        <div><span class="eyebrow">Keep your adventure safe</span><h1>Sync data</h1><p>Manage how your game data is kept up to date.</p></div>
        <button class="back-button" data-action="home">← Main menu</button>
      </div>
      <div class="panel">
        <div class="setting-row">
          <span class="setting-copy"><strong>Cloud sync</strong><span>Your profiles are saved in this browser.</span></span>
          <span class="stat-chip">Not connected</span>
        </div>
      </div>
      <div class="notice">Cloud sync isn't configured yet. Your saved profiles remain available on this device.</div>
    </div>`;
}

function getActiveProfile() {
  return getProfiles().find((profile) => profile.id === activeProfileId) || null;
}

function hasBattleInProgress(profileId) {
  const isInProgress = (battle) => battle?.profileId === profileId &&
    (battle.status === "active" || battle.status === "switch" || battle.resolvingTurn);
  return isInProgress(trainerBattle) || isInProgress(wildBattle);
}

function updateActiveProfile(changes) {
  const profiles = getProfiles();
  const index = profiles.findIndex((profile) => profile.id === activeProfileId);
  if (index < 0) return null;
  profiles[index] = { ...profiles[index], ...changes };
  saveProfiles(profiles);
  return profiles[index];
}

function uniquePokemonCount(profile) {
  const seen = Array.isArray(profile.seenPokemon)
    ? profile.seenPokemon
    : profile.caught.map((pokemon) => pokemon.name);
  return new Set(seen.map((name) => name.toLowerCase())).size;
}

function derivePlayerLevel(profile) {
  const badgeCount = Object.values(profile.gymBadges || {}).reduce((total, badges) =>
    total + (Array.isArray(badges) ? badges.length : 0), 0);
  const caughtCount = Array.isArray(profile.caught) ? profile.caught.length : 0;
  const battlesWon = Number.isInteger(profile.battlesWon) ? Math.max(0, profile.battlesWon) : 0;
  const generation = Number.isInteger(profile.unlockedGeneration) ? profile.unlockedGeneration : 1;
  return Math.max(1, Math.min(9999,
    1 + ((generation - 1) * 100) + (badgeCount * 50) + (caughtCount * 5) + (battlesWon * 25)
  ));
}

function getPlayerLevel(profile) {
  return Number.isInteger(profile?.level)
    ? Math.max(1, Math.min(9999, profile.level))
    : derivePlayerLevel(profile);
}

function playerExpToNextLevel(level) {
  return GameRules.experienceToNextLevel("player", level);
}

function pokemonExpToNextLevel(level) {
  return GameRules.experienceToNextLevel("pokemon", level);
}

function battleStats(name, level, id) {
  const species = dexEntries?.find((entry) =>
    entry.id === id || entry.name === slugPokemonName(name)
  );
  const baseStats = species?.base_stats || {};
  const scaledStat = (stat) => Math.max(1, Math.floor((2 * (baseStats[stat] || 50) * level) / 100) + 5);
  return {
    attack: scaledStat("attack"),
    defense: scaledStat("defense"),
    specialAttack: scaledStat("special-attack"),
    specialDefense: scaledStat("special-defense"),
    types: (species?.types || []).map((type) => type.toLowerCase())
  };
}

function resolveBattleMove(attacker, defender, move, attackerId, defenderId) {
  const attackerStats = battleStats(attacker.name, attacker.level, attackerId);
  const defenderStats = battleStats(defender.name, defender.level, defenderId);
  const moveType = move.type || attackerStats.types[0] || "normal";
  const isSpecialMove = move.category === "special";
  const attackTypes = Array.isArray(attacker.types) ? attacker.types : attackerStats.types;
  const defenseTypes = Array.isArray(defender.types) ? defender.types : defenderStats.types;
  return GameRules.resolveMove(
    { ...move, type: moveType },
    {
      level: attacker.level,
      attack: isSpecialMove ? attackerStats.specialAttack : attackerStats.attack,
      types: attackTypes
    },
    {
      defense: isSpecialMove ? defenderStats.specialDefense : defenderStats.defense,
      types: defenseTypes
    }
  );
}

function battleExperience(opponentLevel, encounterType) {
  return GameRules.battleExperience(opponentLevel, encounterType);
}

function awardPokemonExperience(pokemon, amount) {
  if (pokemon.level >= MAX_POKEMON_LEVEL) return { pokemon, leveledUp: false };
  let level = pokemon.level;
  let experience = pokemon.experience + amount;
  while (level < MAX_POKEMON_LEVEL && experience >= pokemonExpToNextLevel(level)) {
    experience -= pokemonExpToNextLevel(level);
    level += 1;
  }
  return {
    pokemon: normalizePokemon({
      ...pokemon,
      level,
      experience,
      totalExperience: pokemon.totalExperience + amount
    }),
    leveledUp: level > pokemon.level
  };
}

function playerExperienceChange(profile, amount) {
  let level = getPlayerLevel(profile);
  let playerExp = Math.max(0, Number.isInteger(profile.playerExp) ? profile.playerExp : 0) + amount;
  while (level < 9999 && playerExp >= playerExpToNextLevel(level)) {
    playerExp -= playerExpToNextLevel(level);
    level += 1;
  }
  return { level, playerExp, totalPlayerExp: (profile.totalPlayerExp || 0) + amount };
}

function generationCollectionGoal(generation) {
  return generation * 75;
}

function nextGenerationIfReady(profile, progress = {}) {
  const generation = profile.unlockedGeneration;
  const gymBadges = progress.gymBadges || profile.gymBadges;
  const caught = progress.caught || profile.caught;
  const seenPokemon = progress.seenPokemon || profile.seenPokemon;
  const badges = gymBadges[generation] || [];
  if (generation >= 9 || badges.length < 8 ||
    uniquePokemonCount({ caught, seenPokemon }) < generationCollectionGoal(generation)) {
    return null;
  }
  return generation + 1;
}

function gymPower(generation, challengeIndex) {
  return 8 + (generation - 1) * 8 + challengeIndex * 4;
}

function slugPokemonName(name) {
  return name.toLowerCase()
    .replace("mr. mime", "mr-mime")
    .replace("galarian ", "galarian-")
    .replace("alolan ", "alolan-")
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

async function loadGymRoster(generation, challengeIndex, configurationIndex = 0) {
  const cacheKey = `${generation}-${challengeIndex}-${configurationIndex}`;
  if (gymRosterCache.has(cacheKey)) return gymRosterCache.get(cacheKey);
  const trainer = GENERATION_CHALLENGES[generation - 1]?.leaders[challengeIndex];
  if (!trainer) throw new Error(`No original trainer is defined for generation ${generation}, challenge ${challengeIndex + 1}.`);

  const request = loadAllPokemonSpecies().then((species) => {
    const { team } = GameTrainerData.createTeam(species, generation, challengeIndex, configurationIndex);
    return team.map((entry) => {
      const baseStats = entry.base_stats || {};
      return {
        name: entry.battleName || formatPokemonName(entry.name),
        id: entry.id,
        image: entry.image_file || "",
        types: entry.types,
        level: entry.level,
        isAce: entry.isAce,
        stats: {
          hp: baseStats.hp,
          attack: baseStats.attack,
          defense: baseStats.defense,
          spAtk: baseStats["special-attack"],
          spDef: baseStats["special-defense"],
          speed: baseStats.speed
        }
      };
    });
  }).catch((error) => {
    gymRosterCache.delete(cacheKey);
    throw error;
  });
  gymRosterCache.set(cacheKey, request);
  return request;
}

function gymOpponentLevel(generation, challengeIndex) {
  return Math.max(8, Math.floor(gymPower(generation, challengeIndex) / 2));
}

function renderGymPanel(profile) {
  const selectedGeneration = Math.max(1, Math.min(9, selectedGymGeneration));
  selectedGymGeneration = selectedGeneration;
  const region = GENERATION_CHALLENGES[selectedGeneration - 1];
  const badges = profile.gymBadges[region.generation] || [];
  const pokemonCount = uniquePokemonCount(profile);
  const collectionGoal = generationCollectionGoal(region.generation);
  const isUnlocked = region.generation <= profile.unlockedGeneration;
  const challenges = region.leaders.map((leader, index) => {
    const earned = badges.includes(index);
    const status = earned ? "Badge earned" : isUnlocked ? "Available" : "Locked";
    return `<article class="gym-leader-row" data-gym-card data-generation="${region.generation}" data-challenge-index="${index}">
      <div class="gym-leader-information"><strong>${escapeHTML(leader.gym)}</strong><span>Leader: ${escapeHTML(leader.name)}</span><small>${escapeHTML(leader.location)} · ${escapeHTML(leader.type)} specialist</small><span class="gym-lock-status">${isUnlocked ? status : `🔒 ${status}`}</span><button class="gym-details-button" data-action="challenge-gym" data-generation="${region.generation}" data-challenge-index="${index}">${earned ? "Review Gym" : "Gym details"}</button></div>
      <div class="gym-leader-image">${renderTrainerPortrait(region.generation, index, leader.name)}</div>
      <div class="gym-card-badge"><strong>${escapeHTML(leader.badge)}</strong>${renderBadgeArtwork(region.generation, index, earned)}</div>
    </article>`;
  }).join("");
  const nextRequirement = !isUnlocked
    ? `Locked — unlock Generation ${region.generation} by completing the previous region's progression requirements. You can preview these Gym Leaders, but cannot start battles.`
    : region.generation < 9
    ? `Win 8 challenges and collect at least ${collectionGoal} unique Pokemon to unlock Generation ${region.generation + 1}. Both are required.`
    : "You have reached the final generation.";
  const generationSelector = `<div class="gym-generation-selector" aria-label="Select Pokémon generation">${GENERATION_CHALLENGES.map((entry) =>
    `<button class="gym-generation-button${entry.generation === selectedGeneration ? " selected" : ""}" data-action="select-gym-generation" data-generation="${entry.generation}" aria-label="Generation ${entry.generation}, ${entry.region}, ${entry.generation <= profile.unlockedGeneration ? "unlocked" : "locked"}" aria-current="${entry.generation === selectedGeneration ? "true" : "false"}"><span>GEN. ${entry.roman}</span><small>${entry.generation <= profile.unlockedGeneration ? "✓" : "🔒"}</small></button>`
  ).join("")}</div>`;
  const configOptions = gymPreview?.leader.configurations?.map((configuration, index) =>
    `<button class="secondary-button${index === gymPreview.configurationIndex ? " selected" : ""}" data-action="select-gym-configuration" data-configuration="${index}" data-generation="${selectedGeneration}" data-challenge-index="${gymPreview.challengeIndex}">${escapeHTML(configuration.name)}</button>`
  ).join("") || "";
  const preview = gymPreview?.generation === selectedGeneration
    ? `<section class="panel gym-preview"><div class="gym-preview-header">${renderTrainerPortrait(selectedGeneration, gymPreview.challengeIndex, gymPreview.leader.name)}<div><span class="eyebrow">${escapeHTML(gymPreview.leader.category || "Gym Leader")} · ${escapeHTML(region.league)}</span><h2>${escapeHTML(gymPreview.leader.name)} · ${escapeHTML(gymPreview.leader.gym)}</h2><p>${escapeHTML(gymPreview.leader.location)} · ${escapeHTML(gymPreview.leader.type)} · Reward: ${escapeHTML(gymPreview.leader.badge)}</p></div>${renderBadgeArtwork(selectedGeneration, gymPreview.challengeIndex, badges.includes(gymPreview.challengeIndex))}</div>${configOptions ? `<div class="gym-configuration-selector" aria-label="Battle configuration">${configOptions}</div>` : ""}<div class="gym-preview-team">${gymPreview.roster.map((pokemon) => `<article><img src="${escapeHTML(pokemon.image || "icons/pokeball-classic-64.png")}" alt="${escapeHTML(pokemon.name)}"><strong>${escapeHTML(pokemon.name)}</strong><span>${pokemon.types.map((type) => escapeHTML(type)).join(" / ")}</span><span>Lv. ${pokemon.level} · HP ${pokemon.stats?.hp || "—"}${pokemon.isAce ? " · Ace" : ""}</span></article>`).join("")}</div><div class="gym-preview-actions"><button class="primary-button" data-action="confirm-gym-battle" data-generation="${selectedGeneration}" data-challenge-index="${gymPreview.challengeIndex}"${isUnlocked ? "" : " disabled"}>${isUnlocked ? "Start battle" : "Generation locked"}</button><button class="secondary-button" data-action="cancel-gym-preview">Back to leaders</button></div></section>`
    : "";
  return `<section class="panel generation-progress">
    ${generationSelector}
    <h1 class="gym-screen-title">Gyms</h1>
    <span class="eyebrow">${escapeHTML(region.league)}</span>
    <h2 class="gym-region-heading">${region.generation === 7 ? "Alola Island Challenges" : `Gym Leaders of ${escapeHTML(region.region)}`}</h2>
    <div class="progress-stats"><span class="stat-chip">${Math.min(badges.length, 8)}/8 ${region.generation === 7 ? "challenges" : "badges"}</span><span class="stat-chip">${pokemonCount}/${collectionGoal} unique Pokemon</span>${!isUnlocked ? `<span class="stat-chip generation-locked">🔒 Locked</span>` : ""}</div>
    <p class="helper-text">${nextRequirement}</p>
  </section>${preview}
  <div class="gym-grid" aria-label="${region.generation === 7 ? "Island challenges" : "Gym Leaders"}">${challenges}</div>
  <p class="source-reference">Trainer identities and badge artwork are original. Teams are generated from the local Pokédex and do not copy source-game rosters.</p>`;
}

function renderBattleSelection() {
  return `<section class="battle-selection" aria-label="Choose a battle category">
    <article class="game-card battle-category-card">
      <span class="game-card-icon" aria-hidden="true">🏆</span>
      <h2>Gyms</h2>
      <p>Challenge Gym Leaders across all nine generations. Existing badges, unlocks, and team requirements apply.</p>
      <button class="primary-button" data-action="select-battle-category" data-category="gyms">Choose a Gym</button>
    </article>
    <article class="game-card battle-category-card">
      <span class="game-card-icon" aria-hidden="true">⚔️</span>
      <h2>Trainer</h2>
      <p>Choose a level range and challenge a trainer with a three-Pokémon team.</p>
      <button class="primary-button" data-action="select-battle-category" data-category="trainers">Choose a Trainer</button>
    </article>
  </section>`;
}

function renderTrainerVictory(profile, battle, reward) {
  const defeated = reward.defeatedPokemon || battle?.defeatedPokemon || [];
  const claimed = reward.claimed || Boolean(battle?.rewardClaimed);
  const balanceAfter = profile.coins + (claimed ? 0 : reward.total);
  return `<section class="panel trainer-result-card trainer-victory" aria-labelledby="trainer-victory-title">
    <span class="eyebrow">Trainer battle complete</span>
    <h2 id="trainer-victory-title">Victory!</h2>
    <p><strong>${escapeHTML(reward.trainerName)}</strong> has been defeated. All three opposing Pokémon were defeated.</p>
    <div class="trainer-defeated-list" aria-label="Defeated Pokémon">${defeated.map((entry) => `<article>
      <img src="${entry.id ? `pokedex-data/images/generation-${generationFor(entry.id)}/${String(entry.id).padStart(4, "0")}-${slugPokemonName(entry.name)}.png` : "icons/pokeball-classic-64.png"}" alt="${escapeHTML(entry.name)}">
      <span><strong>${escapeHTML(entry.name)}</strong><small>Lv. ${entry.level} · defeated by ${escapeHTML(entry.playerPokemonName)} (Lv. ${entry.playerLevel})</small></span>
      <b>${entry.reward === null ? "Unspecified" : `${entry.reward.toLocaleString()} coins`}</b>
    </article>`).join("")}</div>
    ${defeated.some((entry) => entry.reward === null) ? `<p class="helper-text">Coin values for level differences of 1–4 are not configured, so those defeats add no coins.</p>` : ""}
    <div class="trainer-reward-summary">
      <span>Total coins earned <strong>${reward.total.toLocaleString()}</strong></span>
      <span>${claimed ? "Updated coin balance" : "Balance after collection"} <strong>${balanceAfter.toLocaleString()}</strong></span>
    </div>
    ${claimed ? `<p class="notice success">Coins collected. This reward has already been claimed.</p>` : `<button class="primary-button" data-action="collect-trainer-coins" data-reward-id="${escapeHTML(reward.id)}">Collect Coins</button>`}
    ${claimed ? `<button class="secondary-button" data-action="return-trainer-selection">Return to Trainer selection</button>` : ""}
  </section>`;
}

function renderTrainerDefeat(battle) {
  return `<section class="panel trainer-result-card trainer-defeat" aria-labelledby="trainer-defeat-title">
    <span class="eyebrow">Trainer battle complete</span>
    <h2 id="trainer-defeat-title">Defeat</h2>
    <p>${escapeHTML(battle.message)} No victory coins were awarded.</p>
    <div class="trainer-defeated-list" aria-label="Opponent team">${battle.opponentRoster.map((pokemon, index) => `<article>
      <img src="pokedex-data/images/generation-${generationFor(pokemon.id)}/${String(pokemon.id).padStart(4, "0")}-${slugPokemonName(pokemon.name)}.png" alt="${escapeHTML(pokemon.name)}">
      <span><strong>${escapeHTML(pokemon.name)}</strong><small>Lv. ${pokemon.level}</small></span>
      <b>${battle.defeatedPokemon.some((entry) => entry.id === pokemon.id) ? "Defeated" : index === battle.opponentIndex ? "Active" : "Not battled"}</b>
    </article>`).join("")}</div>
    <div class="battle-actions">
      <button class="primary-button" data-action="start-trainer-battle" data-tier="${battle.tier}" data-trainer-index="${battle.trainerIndex}">Battle again</button>
      <button class="secondary-button" data-action="return-trainer-selection">Return to Trainer selection</button>
    </div>
  </section>`;
}

function renderGymVictory(profile, battle) {
  const reward = battle.gymVictory;
  const phase = battle.victoryPhase || "victory";
  const showBadge = phase === "badge" || phase === "continue";
  const badgeLabel = reward.firstClear
    ? `You received the ${reward.badgeName}!`
    : `You already received the ${reward.badgeName}.`;
  return `<section class="panel gym-victory-panel" aria-labelledby="gym-victory-title">
    <span class="eyebrow">Gym battle complete</span>
    <h2 id="gym-victory-title">Victory!</h2>
    <div class="battle-message" aria-live="polite">${escapeHTML(battle.message)}</div>
    ${phase === "reward" && reward.firstClear ? `<div class="gym-coin-award" aria-label="${reward.coinAmount} coins awarded">
      <span class="gym-coin-sparkle" aria-hidden="true">✦</span>
      <span class="gym-coin-icon" aria-hidden="true">🪙</span>
      <strong>+${reward.coinAmount.toLocaleString()} Coins</strong>
      <span class="gym-coin-sparkle second" aria-hidden="true">✦</span>
    </div>` : ""}
    ${showBadge ? `<div class="gym-victory-badge${phase === "badge" && reward.firstClear ? " is-entering" : reward.firstClear ? "" : " is-previously-earned"}">
      <div class="gym-victory-badge-art">${renderBadgeArtwork(battle.generation, battle.challengeIndex, true)}</div>
      <strong>${escapeHTML(reward.badgeName)}</strong>
      <p>${escapeHTML(badgeLabel)}</p>
    </div>` : ""}
    ${battle.levelUpMessage ? `<p class="gym-victory-level-up">${escapeHTML(battle.levelUpMessage)}</p>` : ""}
    <p class="gym-victory-balance">Coin balance: <strong>🪙 ${profile.coins.toLocaleString()}</strong></p>
    <div class="gym-victory-actions">${phase === "continue"
      ? `<button class="primary-button gym-victory-continue" data-action="continue-gym-victory">CONTINUE</button>`
      : ""}</div>
  </section>`;
}

async function playGymVictorySequence(profile, battle) {
  const canContinue = () => trainerBattle === battle && activeProfileId === profile.id;
  const renderStage = () => {
    if (canContinue() && activeView === "battles") renderGameHub("battles");
  };

  battle.victoryPhase = "victory";
  battle.message = `${profile.name} has defeated ${battle.leader}!`;
  renderStage();
  await BattleAnimations.pause(1100);
  if (!canContinue()) return;

  battle.victoryPhase = "reward";
  battle.message = battle.gymVictory.firstClear
    ? `${profile.name} has earned ${battle.gymVictory.coinAmount.toLocaleString()} Coins and received the ${battle.gymVictory.badgeName}!`
    : `The ${battle.gymVictory.badgeName} and this Gym's coin reward were already claimed.`;
  renderStage();
  if (battle.gymVictory.firstClear) await BattleAnimations.playGymCoinReward();
  if (!canContinue()) return;

  battle.victoryPhase = "badge";
  battle.message = battle.gymVictory.firstClear
    ? `You received the ${battle.gymVictory.badgeName}!`
    : `You already received the ${battle.gymVictory.badgeName}.`;
  renderStage();
  if (battle.gymVictory.firstClear) await BattleAnimations.playGymBadgeAward();
  if (!canContinue()) return;

  battle.victoryPhase = "continue";
  const actions = activeView === "battles" ? screen.querySelector(".gym-victory-actions") : null;
  if (actions) {
    actions.innerHTML = '<button class="primary-button gym-victory-continue" data-action="continue-gym-victory">CONTINUE</button>';
  }
}

function renderBattleMoveView(moves, action, backAction, loading, error) {
  const slots = Array.from({ length: 4 }, (_, index) => {
    const move = moves[index];
    if (!move) {
      return `<button class="battle-menu-item battle-move-button battle-move-empty" disabled aria-label="Empty move slot ${index + 1}"><strong>Empty slot</strong></button>`;
    }
    const pp = Number.isFinite(move.pp) ? move.pp : 20;
    return `<button class="battle-menu-item battle-move-button" data-action="${action}" data-move="${escapeHTML(move.name)}"${pp <= 0 || loading ? " disabled" : ""}>
      <strong>${escapeHTML(formatPokemonName(move.name))}</strong>
      <span>${escapeHTML(formatPokemonName(move.type || "normal"))} · ${escapeHTML(formatPokemonName(move.category || "physical"))}</span>
      <small>Power ${Number.isFinite(move.power) ? move.power : "—"} · Accuracy ${Number.isFinite(move.accuracy) ? move.accuracy : "—"} · PP ${pp}/${Number.isFinite(move.maxPp) ? move.maxPp : pp}</small>
    </button>`;
  }).join("");
  return `<div class="battle-move-view" aria-live="polite">
    ${loading ? `<p class="battle-menu-empty">Loading learned moves…</p>` : ""}
    ${error ? `<p class="move-editor-error">Learned moves couldn’t be loaded. Check your connection and retry.</p><button class="secondary-button battle-move-retry" data-action="${error.retryAction}">Retry</button>` : ""}
    <div class="battle-move-grid">${slots}</div>
    <button class="battle-menu-back" data-action="${backAction}">Back</button>
  </div>`;
}

function renderTrainerBattle(profile) {
  const isCurrentGymBattle = trainerBattle?.profileId === profile.id &&
    trainerBattle.isGym && battleTab === "gyms";
  const currentTrainerBattle = trainerBattle?.profileId === profile.id && !trainerBattle.isGym
    ? trainerBattle
    : null;
  if (currentTrainerBattle?.status === "won") return renderTrainerVictory(profile, currentTrainerBattle, currentTrainerBattle.reward);
  if (currentTrainerBattle?.status === "lost") return renderTrainerDefeat(currentTrainerBattle);
  if (isCurrentGymBattle && trainerBattle.status === "won") return renderGymVictory(profile, trainerBattle);
  const pendingReward = profile.pendingTrainerReward;
  if (!currentTrainerBattle && !isCurrentGymBattle && pendingReward && !pendingReward.claimed) {
    return renderTrainerVictory(profile, null, pendingReward);
  }

  if (!currentTrainerBattle && !isCurrentGymBattle) {
    if (selectedTrainerTier === null) {
      return `<section class="trainer-tier-grid" aria-label="Trainer level categories">
        ${TRAINER_CATEGORIES.map(({ tier, min, max, avatar }) => `<article class="game-card trainer-tier-card">
          <span class="game-card-icon" aria-hidden="true">${avatar}</span>
          <h2>Level ${min}–${max}</h2>
          <p>Opposing Pokémon are between levels ${min} and ${max}. Each trainer has three Pokémon.</p>
          <p class="helper-text">${profile.caught.filter((pokemon) =>
            profile.team.includes(pokemon.name) && pokemon.hp > 0 && pokemon.level >= min && pokemon.level <= max
          ).length} eligible team Pokémon</p>
          <button class="secondary-button" data-action="select-trainer-tier" data-tier="${tier}">View trainers</button>
        </article>`).join("")}
      </section>`;
    }

    const category = TRAINER_CATEGORIES.find((entry) => entry.tier === selectedTrainerTier);
    if (!category) {
      selectedTrainerTier = null;
      trainerPreview = null;
      return renderTrainerBattle(profile);
    }
    if (trainerPreview?.profileId === profile.id && trainerPreview.tier === category.tier) {
      return `<section class="panel trainer-preview">
        <button class="text-button" data-action="back-to-trainer-list">← Back to trainers</button>
        <span class="eyebrow">Level ${category.min}–${category.max}</span>
        <h2>${escapeHTML(trainerPreview.name)}</h2>
        <p>This trainer has exactly three Pokémon in the selected level range.</p>
        <div class="trainer-preview-team">${trainerPreview.roster.map((pokemon) => `<article>
          <img src="pokedex-data/images/generation-${generationFor(pokemon.id)}/${String(pokemon.id).padStart(4, "0")}-${slugPokemonName(pokemon.name)}.png" alt="${escapeHTML(pokemon.name)}">
          <strong>${escapeHTML(pokemon.name)}</strong>
          <span>Lv. ${pokemon.level} · ${pokemon.types.map((type) => escapeHTML(formatPokemonName(type))).join(" / ")}</span>
          <small>${pokemon.abilities.length ? `Ability: ${pokemon.abilities.map(formatPokemonName).map(escapeHTML).join(", ")}` : "Ability data unavailable"}</small>
        </article>`).join("")}</div>
        <div class="trainer-preview-actions">
          <button class="primary-button" data-action="start-trainer-battle" data-tier="${category.tier}" data-trainer-index="${trainerPreview.trainerIndex}">Start Trainer Battle</button>
          <button class="secondary-button" data-action="back-to-trainer-list">Choose another trainer</button>
        </div>
      </section>`;
    }
    return `<section class="panel trainer-list">
      <button class="text-button" data-action="back-to-trainer-categories">← Back to level categories</button>
      <span class="eyebrow">Level ${category.min}–${category.max}</span>
      <h2>Available trainers</h2>
      <div class="trainer-list-grid">${category.trainers.map((name, index) => `<article class="game-card">
        <span class="trainer-avatar" aria-hidden="true">${category.avatar}</span>
        <h3>${escapeHTML(name)}</h3>
        <p>Three Pokémon · Levels ${category.min}–${category.max}</p>
        <button class="secondary-button" data-action="select-trainer" data-tier="${category.tier}" data-trainer-index="${index}">View team</button>
      </article>`).join("")}</div>
    </section>`;
  }

  const battle = trainerBattle;
  const playerPercent = getHealthPercentage(battle.player.hp, battle.player.maxHp);
  const opponentPercent = getHealthPercentage(battle.opponent.hp, battle.opponent.maxHp);
  const finished = battle.status === "won" || battle.status === "lost";
  const activePokemon = profile.caught[battle.player.caughtIndex];
  const knownMoves = Array.isArray(activePokemon?.moves) ? activePokemon.moves.map((move) =>
    typeof move === "string" ? { name: move } : move
  ).filter((move) => typeof move?.name === "string") : [];
  const switchOptions = profile.team.flatMap((name) => {
    const index = profile.caught.findIndex((pokemon) => pokemon.name === name);
    const pokemon = profile.caught[index];
    const [minimum, maximum] = trainerLevelRange(battle.tier || 1);
    if (index < 0 || index === battle.player.caughtIndex || pokemon.hp <= 0 ||
      (!battle.isGym && (pokemon.level < minimum || pokemon.level > maximum))) return [];
    return [{ pokemon: profile.caught[index], index }];
  });
  const healingOptions = profile.caught.flatMap((pokemon, index) =>
    profile.team.includes(pokemon.name) && canUseHealingItem(SHOP_ITEMS.find((item) => item.id === battle.menu?.slice(5)), pokemon)
      ? [{ pokemon, index }]
      : []
  );
  const menu = battle.menu || "";
  const menuContent = menu.startsWith("heal:")
    ? `${healingOptions.map(({ pokemon, index }) => `<button class="battle-menu-item" data-action="heal-battle-pokemon" data-index="${index}" data-item="${escapeHTML(menu.slice(5))}">${escapeHTML(pokemon.name)} <span>Lv. ${pokemon.level}</span>${renderHealthMeter(pokemon.hp, pokemon.maxHp)}</button>`).join("") || `<p class="battle-menu-empty">No Pokémon in your team can use this item.</p>`}<button class="battle-menu-back" data-action="close-trainer-menu">Back</button>`
    : menu === "moves"
    ? renderBattleMoveView(knownMoves, "trainer-battle-attack", "close-trainer-menu", battle.movesLoading, battle.movesError ? { retryAction: "load-trainer-moves" } : null)
    : menu === "bag"
      ? `${SHOP_ITEMS.filter((item) => item.category === "healing" && profile.inventory[item.id] > 0).map((item) => `<button class="battle-menu-item" data-action="use-battle-healing-item" data-item="${item.id}">${escapeHTML(item.name)} <span>× ${profile.inventory[item.id]}</span></button>`).join("") || `<p class="battle-menu-empty">No healing items in your Bag.</p>`}<button class="battle-menu-back" data-action="close-trainer-menu">Back</button>`
      : menu === "pokemon"
        ? `${switchOptions.map(({ pokemon, index }) => `<button class="battle-menu-item" data-action="switch-trainer-pokemon" data-index="${index}">${escapeHTML(pokemon.name)} <span>Lv. ${pokemon.level}</span>${renderHealthMeter(pokemon.hp, pokemon.maxHp)}</button>`).join("") || `<p class="battle-menu-empty">No other able Pokemon in your team.</p>`}<button class="battle-menu-back" data-action="close-trainer-menu">Back</button>`
        : "";
  return `<section class="battle-arena ${battle.status}${battle.opponentSwitching ? " gym-opponent-switching" : ""}">
    <div class="battle-topline">${battle.isGym
      ? `<span class="trainer-nameplate">${renderTrainerPortrait(battle.generation, battle.challengeIndex, battle.leader)}<span><b>${escapeHTML(battle.leader)}</b><small>Original gym trainer · ${escapeHTML(battle.generation ? GENERATION_CHALLENGES[battle.generation - 1].region : "")}</small></span></span>`
      : `<span class="trainer-nameplate"><span class="trainer-avatar" aria-hidden="true">⚔️</span><span><b>${escapeHTML(battle.trainerName)}</b><small>Trainer · Pokémon ${battle.opponentIndex + 1} of 3</small></span></span>`}<span class="stat-chip">Turn ${battle.turn}</span></div>
    ${battle.opponentSwitching ? '<div class="gym-sendout-animation" aria-hidden="true"><span class="gym-sendout-pokeball"></span></div>' : ""}
    <div class="battle-combatants">
      <article class="battle-combatant player">
        <span class="battle-avatar"><img class="trainer-battle-art player-battle-art" src="${battlePokemonArtwork(profile.caught[battle.player.caughtIndex]) || "icons/pokeball-classic-64.png"}" alt="${escapeHTML(battle.player.name)}" onerror="this.src='icons/pokeball-classic-64.png'"></span>
        <div><span>${escapeHTML(profile.name)}'s Pokemon</span><strong>${escapeHTML(battle.player.name)}${battle.player.id ? `<button class="text-button pokemon-info-button" data-action="pokemon-info" data-id="${battle.player.id}" aria-label="Information about ${escapeHTML(battle.player.name)}">ⓘ</button>` : ""}</strong></div>
        <div class="battle-health"><span><b>HP ${battle.player.hp}/${battle.player.maxHp}</b></span><div role="progressbar" aria-label="${escapeHTML(battle.player.name)} HP" aria-valuemin="0" aria-valuemax="${battle.player.maxHp}" aria-valuenow="${battle.player.hp}"><i style="width:${playerPercent}%;background-color:${getHealthColor(battle.player.hp, battle.player.maxHp)}"></i></div></div>
      </article>
      <article class="battle-combatant opponent">
        <span class="battle-avatar rival"><img class="trainer-battle-art opponent-battle-art" src="${(() => {
          const species = dexEntries?.find((entry) => entry.name === slugPokemonName(battle.opponent.name));
          return species ? `pokedex-data/images/generation-${generationFor(species.id)}/${String(species.id).padStart(4, "0")}-${species.name}.png` : "icons/pokeball-classic-64.png";
        })()}" alt="${battle.opponentSwitching ? `${escapeHTML(battle.leader)} is sending out a Pokémon` : escapeHTML(battle.opponent.name)}" onerror="this.src='icons/pokeball-classic-64.png'"></span>
        <div><span>${battle.opponentSwitching ? `${escapeHTML(battle.leader)} is sending out a Pokémon` : `${battle.isGym ? `${escapeHTML(battle.leader)}'s Pokémon` : "Trainer's Pokémon"}${battle.opponent.level ? ` · Lv. ${battle.opponent.level}` : ""}`}</span><strong>${battle.opponentSwitching ? "A Poké Ball is opening" : `${escapeHTML(battle.opponent.name)}${(() => { const species = dexEntries?.find((entry) => entry.name === slugPokemonName(battle.opponent.name)); return species ? `<button class="text-button pokemon-info-button" data-action="pokemon-info" data-id="${species.id}" aria-label="Information about ${escapeHTML(battle.opponent.name)}">ⓘ</button>` : ""; })()}`}</strong></div>
        ${battle.opponentSwitching ? "" : `<div class="battle-health"><span><b>HP ${battle.opponent.hp}/${battle.opponent.maxHp}</b></span><div role="progressbar" aria-label="${escapeHTML(battle.opponent.name)} HP" aria-valuemin="0" aria-valuemax="${battle.opponent.maxHp}" aria-valuenow="${battle.opponent.hp}"><i style="width:${opponentPercent}%;background-color:${getHealthColor(battle.opponent.hp, battle.opponent.maxHp)}"></i></div></div>`}
      </article>
    </div>
    <div class="battle-message" aria-live="polite">${escapeHTML(battle.message)}</div>
    ${finished
      ? `<div class="battle-actions">${battle.isGym ? "" : `<button class="primary-button" data-action="start-trainer-battle" data-tier="${battle.tier || 1}">Battle again</button>`}<button class="secondary-button" data-action="exit-trainer-battle">${battle.isGym ? "Return to gyms" : "Exit battle"}</button></div>`
      : battle.status === "switch"
        ? `<div class="switch-pokemon-options">${switchOptions.map(({ pokemon, index }) => `<button class="switch-pokemon-choice" data-action="switch-trainer-pokemon" data-index="${index}"><strong>${escapeHTML(pokemon.name)}</strong><span>Lv. ${pokemon.level}</span>${renderHealthMeter(pokemon.hp, pokemon.maxHp)}</button>`).join("")}</div>`
        : battle.opponentSwitching
          ? `<div class="battle-actions"><p class="battle-menu-empty">The Gym Leader is sending out the next Pokémon…</p></div>`
        : menu
          ? `<div class="battle-actions menu-open">${menuContent}</div>`
          : `<div class="battle-actions${battle.isGym ? " gym-choice-menu" : ""}">
              <button class="battle-action-button" data-action="open-trainer-moves">${battle.isGym ? "FIGHT" : "Fight"}</button>
              <button class="battle-action-button" data-action="open-trainer-bag">${battle.isGym ? "BAG" : "Bag"}</button>
              <button class="battle-action-button battle-pokemon-action" data-action="open-trainer-pokemon">${battle.isGym ? "POKÉMON" : "Pokemon"}</button>
            ${battle.isGym ? "" : `<button class="battle-run-action" data-action="exit-trainer-battle">Run away</button>`}
          </div>`}
  </section>`;
}

function trainerLevelRange(tier) {
  return ({ 1: [21, 40], 2: [41, 60], 3: [61, 80], 4: [81, 100] })[tier] || [21, 40];
}

function createTrainerRoster(species, tier, trainerIndex) {
  const [minimum, maximum] = trainerLevelRange(tier);
  if (!Array.isArray(species) || species.length < 3) throw new Error("The Pokédex is unavailable for trainer teams.");
  const start = ((tier - 1) * TRAINER_CATEGORIES[tier - 1].trainers.length + trainerIndex) * 3;
  return Array.from({ length: 3 }, (_, index) => {
    const entry = species[(start + index) % species.length];
    if (!Number.isInteger(entry.id) || !Array.isArray(entry.types)) {
      throw new Error("A trainer Pokémon record is missing its valid Pokédex data.");
    }
    const level = minimum + ((trainerIndex * 7 + index * 5) % (maximum - minimum + 1));
    return {
      name: formatPokemonName(entry.name),
      id: entry.id,
      generation: entry.generation,
      level,
      types: entry.types,
      abilities: entry.abilities || [],
      image: entry.image_file || ""
    };
  });
}

function startTrainerBattle(profile, tier = 1, trainerIndex = 0) {
  const category = TRAINER_CATEGORIES.find((entry) => entry.tier === tier);
  const preview = trainerPreview;
  if (!category || !preview || preview.profileId !== profile.id || preview.tier !== tier ||
    preview.trainerIndex !== trainerIndex || preview.roster.length !== 3) {
    showNotice("Choose a trainer and review their team before starting the battle.");
    return;
  }
  if (profile.pendingTrainerReward && !profile.pendingTrainerReward.claimed) {
    showNotice("Collect your previous Trainer Battle reward before starting another challenge.");
    return;
  }
  const [minimum, maximum] = trainerLevelRange(tier);
  const playerPokemon = profile.caught.find((pokemon) =>
    profile.team.includes(pokemon.name) && pokemon.hp > 0 && pokemon.level >= minimum && pokemon.level <= maximum
  );
  if (!playerPokemon) {
    showNotice(`Add a team Pokemon between levels ${minimum} and ${maximum} to challenge Trainer ${tier}.`);
    return;
  }
  const opponentRoster = preview.roster;
  const firstOpponent = opponentRoster[0];
  const opponentMaxHp = getPokemonMaxHp(firstOpponent.level);
  trainerBattle = {
    profileId: profile.id,
    tier,
    trainerIndex,
    trainerName: preview.name,
    opponentTeam: opponentRoster.map((pokemon) => pokemon.name),
    opponentRoster,
    opponentIndex: 0,
    defeatedPokemon: [],
    pendingReward: 0,
    status: "active",
    turn: 1,
    player: {
      caughtIndex: profile.caught.indexOf(playerPokemon),
      name: playerPokemon?.name || profile.starter,
      level: playerPokemon?.level ?? MIN_POKEMON_LEVEL,
      hp: playerPokemon?.hp ?? getPokemonMaxHp(playerPokemon?.level ?? MIN_POKEMON_LEVEL),
      maxHp: playerPokemon?.maxHp ?? getPokemonMaxHp(playerPokemon?.level ?? MIN_POKEMON_LEVEL)
    },
    opponent: {
      name: firstOpponent.name,
      id: firstOpponent.id,
      level: firstOpponent.level,
      types: firstOpponent.types,
      hp: opponentMaxHp,
      maxHp: opponentMaxHp
    },
    message: `${preview.name} sent out ${firstOpponent.name}! Choose your move.`
  };
  battleTab = "trainers";
  renderGameHub("battles");
}

async function performTrainerAttack(profile, selectedMoveName = "") {
  if (!trainerBattle || trainerBattle.profileId !== profile.id ||
    trainerBattle.status !== "active" || trainerBattle.resolvingTurn) return;
  const battle = trainerBattle;
  const activePokemon = profile.caught[battle.player.caughtIndex];
  const selectedMove = selectedMoveName && Array.isArray(activePokemon?.moves)
    ? activePokemon.moves.find((move) => (typeof move === "string" ? move : move?.name) === selectedMoveName)
    : null;
  if (selectedMoveName && !selectedMove) return;
  if (selectedMove && typeof selectedMove === "object" && Number.isFinite(selectedMove.pp) && selectedMove.pp <= 0) {
    showNotice(`${formatPokemonName(selectedMove.name)} has no PP remaining.`);
    return;
  }
  battle.resolvingTurn = true;
  let move;
  try {
    move = selectedMoveName
      ? (typeof selectedMove === "object" && Number.isFinite(selectedMove.power)
        ? selectedMove
        : await loadMoveDetails(selectedMoveName))
      : GameRules.basicMove;
  } catch (error) {
    console.error("Could not load move details.", error);
    battle.resolvingTurn = false;
    showNotice("Move data couldn't be loaded. Check your internet connection and try again.");
    return;
  }
  if (trainerBattle !== battle || battle.status !== "active" || activeProfileId !== profile.id) return;
  if (selectedMoveName && typeof selectedMove === "object" && Array.isArray(activePokemon?.moves)) {
    const caught = profile.caught.map((pokemon, index) => index === battle.player.caughtIndex
      ? {
        ...pokemon,
        moves: pokemon.moves.map((candidate) => candidate?.name === selectedMoveName
          ? { ...candidate, pp: Math.max(0, (Number.isFinite(candidate.pp) ? candidate.pp : 20) - 1) }
          : candidate)
      }
      : pokemon);
    updateActiveProfile({ caught });
  }
  const moveResult = resolveBattleMove(
    battle.player,
    battle.opponent,
    move,
    activePokemon?.id,
    battle.opponent.id,
    undefined,
    battle.opponent.types
  );
  const playerDamage = moveResult.damage;
  battle.lastMove = move.name || selectedMoveName || GameRules.basicMove.name;
  await BattleAnimations.playAttack({
    move,
    result: moveResult,
    attackerSide: "player",
    targetSide: "opponent",
    nextHP: Math.max(0, battle.opponent.hp - playerDamage),
    maxHP: battle.opponent.maxHp
  });
  if (trainerBattle !== battle || activeProfileId !== profile.id || battle.status !== "active") return;
  battle.opponent.hp = Math.max(0, battle.opponent.hp - playerDamage);
  if (battle.opponent.hp === 0) {
    await BattleAnimations.playFaint("opponent");
    if (trainerBattle !== battle || activeProfileId !== profile.id || battle.status !== "active") return;
    if (!battle.isGym) {
      const reward = GameRules.trainerCoinReward(battle.player.level, battle.opponent.level);
      battle.defeatedPokemon.push({
        name: battle.opponent.name,
        id: battle.opponent.id,
        level: battle.opponent.level,
        playerPokemonName: battle.player.name,
        playerCaughtIndex: battle.player.caughtIndex,
        playerLevel: battle.player.level,
        reward
      });
      if (reward !== null) battle.pendingReward += reward;
    }
    const nextBattleState = GameRules.nextTrainerBattleState(battle, getPokemonMaxHp);
    if (nextBattleState) {
      const faintedOpponentName = battle.opponent.name;
      Object.assign(battle, nextBattleState);
      if (battle.isGym) {
        battle.message = `${faintedOpponentName} has fainted! ${battle.leader} is preparing to send out the next Pokémon.`;
        if (activeView === "battles") renderGameHub("battles");
        await BattleAnimations.playGymOpponentSendOut();
        if (trainerBattle !== battle || activeProfileId !== profile.id || battle.status !== "active") return;
        battle.opponentSwitching = false;
        battle.resolvingTurn = false;
        battle.message = `${battle.leader} has chosen ${battle.opponent.name}! What would you do?`;
      } else {
        battle.message = `${battle.player.name} used ${battle.lastMove}. ${battle.trainerName} sent out ${battle.opponent.name}!`;
      }
      if (activeView === "battles") renderGameHub("battles");
      return;
    }
    battle.status = "won";
    battle.message = `${battle.player.name} used ${battle.lastMove} and defeated ${battle.isGym ? battle.leader : battle.trainerName}'s ${battle.opponent.name}!`;
    if (battle.isGym) {
      const gymConfiguration = GENERATION_CHALLENGES[battle.generation - 1]?.leaders?.[battle.challengeIndex];
      if (typeof gymConfiguration?.badge !== "string" || !gymConfiguration.badge) {
        throw new Error(`Missing Gym badge configuration for ${battle.leader}.`);
      }
      const gymAward = GameRules.gymVictoryReward(
        profile,
        battle.generation,
        battle.challengeIndex,
        GYM_COIN_REWARD
      );
      const reward = gymAward.coinAmount;
      const coinTransactions = gymAward.firstClear
        ? [...(profile.coinTransactions || []), {
          amount: reward,
          reason: `${battle.leader} gym victory`,
          timestamp: new Date().toISOString()
        }]
        : [...(profile.coinTransactions || [])];
      const rewards = battleExperience(battle.opponent.level, "gym");
      const caught = profile.caught.map((pokemon, index) => {
        if (index !== battle.player.caughtIndex) return pokemon;
        const awarded = awardPokemonExperience({ ...pokemon, hp: battle.player.hp }, rewards.pokemon);
        battle.player.leveledUp = awarded.leveledUp;
        return awarded.pokemon;
      });
      const changes = {
        battlesWon: (profile.battlesWon || 0) + 1,
        coins: profile.coins + reward,
        totalCoinsEarned: (profile.totalCoinsEarned || 0) + reward,
        coinTransactions,
        caught,
        ...playerExperienceChange(profile, rewards.player)
      };
      if (gymAward.firstClear) {
        const gymBadges = { ...profile.gymBadges, [battle.generation]: gymAward.badges };
        const unlockedGeneration = nextGenerationIfReady(profile, { gymBadges });
        changes.gymBadges = gymBadges;
        if (unlockedGeneration) changes.unlockedGeneration = unlockedGeneration;
      }
      battle.gymVictory = {
        coinAmount: reward,
        badgeName: gymConfiguration.badge,
        firstClear: gymAward.firstClear
      };
      battle.resolvingTurn = false;
      const levelUp = changes.level > getPlayerLevel(profile) ? `Player level up: Level ${changes.level}!` : "";
      const pokemonLevelUp = battle.player.leveledUp ? `${battle.player.name} leveled up!` : "";
      battle.levelUpMessage = [levelUp, pokemonLevelUp].filter(Boolean).join(" ");
      updateActiveProfile(changes);
      await playGymVictorySequence(profile, battle);
    } else {
      const defeatedPokemon = battle.defeatedPokemon;
      const reward = {
        id: globalThis.crypto?.randomUUID?.() || `trainer-${Date.now()}-${Math.random().toString(36).slice(2)}`,
        trainerName: battle.trainerName,
        defeatedPokemon,
        total: battle.pendingReward,
        claimed: false,
        createdAt: new Date().toISOString()
      };
      battle.reward = reward;
      const caught = [...profile.caught];
      const experienceProfile = { ...profile };
      const leveledPokemon = new Set();
      for (const defeated of defeatedPokemon) {
        const defeatedIndex = defeated.playerCaughtIndex;
        if (!caught[defeatedIndex]) continue;
        const experience = battleExperience(defeated.level, "trainer");
        const awarded = awardPokemonExperience(caught[defeatedIndex], experience.pokemon);
        caught[defeatedIndex] = awarded.pokemon;
        if (awarded.leveledUp) leveledPokemon.add(awarded.pokemon.name);
        Object.assign(experienceProfile, playerExperienceChange(experienceProfile, experience.player));
      }
      battle.leveledPokemon = [...leveledPokemon];
      const changes = {
        battlesWon: (profile.battlesWon || 0) + 1,
        trainerWins: (profile.trainerWins || 0) + 1,
        caught,
        pendingTrainerReward: reward,
        level: experienceProfile.level,
        playerExp: experienceProfile.playerExp,
        totalPlayerExp: experienceProfile.totalPlayerExp
      };
      updateActiveProfile(changes);
      renderGameHub("battles");
    }
    return;
  }
  const opponentMove = {
    ...GameRules.counterMove,
    type: battle.opponent.types?.[0] || battleStats(battle.opponent.name, battle.opponent.level, battle.opponent.id).types[0] || "normal"
  };
  const opponentResult = resolveBattleMove(
    battle.opponent,
    battle.player,
    opponentMove,
    battle.opponent.id,
    activePokemon?.id,
    battle.opponent.types,
    undefined
  );
  const opponentDamage = opponentResult.damage;
  await BattleAnimations.playAttack({
    move: opponentMove,
    result: opponentResult,
    attackerSide: "opponent",
    targetSide: "player",
    nextHP: Math.max(0, battle.player.hp - opponentDamage),
    maxHP: battle.player.maxHp
  });
  if (trainerBattle !== battle || activeProfileId !== profile.id || battle.status !== "active") return;
  battle.player.hp = Math.max(0, battle.player.hp - opponentDamage);
  if (battle.player.hp === 0) {
    await BattleAnimations.playFaint("player");
    if (trainerBattle !== battle || activeProfileId !== profile.id || battle.status !== "active") return;
    const caught = profile.caught.map((pokemon, index) =>
      index === battle.player.caughtIndex ? { ...pokemon, hp: 0 } : pokemon
    );
    const hasAbleTeammate = profile.team.some((name) =>
      profile.caught.some((pokemon, index) =>
        pokemon.name === name && index !== battle.player.caughtIndex && pokemon.hp > 0 &&
        (battle.isGym || (pokemon.level >= trainerLevelRange(battle.tier)[0] &&
          pokemon.level <= trainerLevelRange(battle.tier)[1]))
      )
    );
    if (hasAbleTeammate) {
      battle.status = "switch";
      battle.message = `${battle.player.name} fainted. Choose an able teammate to continue.`;
      updateActiveProfile({ caught });
    } else {
      battle.status = "lost";
      battle.message = `Your team is unable to battle. Heal at the Pokémon Center before trying again.`;
      updateActiveProfile({ battlesLost: (profile.battlesLost || 0) + 1, caught });
    }
  } else {
    const playerText = moveResult.hit
      ? `${battle.player.name} used ${battle.lastMove} for ${playerDamage} damage${moveResult.critical ? " (critical hit)" : ""}.`
      : `${battle.player.name}'s ${battle.lastMove} missed.`;
    const opponentText = opponentResult.hit
      ? `${battle.opponent.name} countered with ${opponentDamage} damage${opponentResult.critical ? " (critical hit)" : ""}!`
      : `${battle.opponent.name}'s counter missed!`;
    battle.message = `${playerText} ${opponentText}`;
  }
  if (battle.player.hp > 0) {
    const caught = profile.caught.map((pokemon, index) =>
      index === battle.player.caughtIndex ? { ...pokemon, hp: battle.player.hp } : pokemon
    );
    updateActiveProfile({ caught });
    battle.menu = "";
  }
  battle.turn += 1;
  battle.resolvingTurn = false;
  renderGameHub("battles");
}

function encounterArtwork(encounter) {
  if (encounter.shiny) {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/${encounter.id}.png`;
  }
  return `pokedex-data/images/generation-${encounter.generation}/${String(encounter.id).padStart(4, "0")}-${encounter.slug}.png`;
}

function battlePokemonArtwork(pokemon) {
  const starterId = STARTERS.find((starter) => starter.name === pokemon?.name)?.id;
  const id = pokemon?.id || starterId;
  if (!id) return "";
  return `pokedex-data/images/generation-${generationFor(id)}/${String(id).padStart(4, "0")}-${slugPokemonName(pokemon.name)}.png`;
}

function renderWildEncounterCard(encounter) {
  const specialLabel = encounter.mythical ? " · Mythical" : encounter.legendary ? " · Legendary" : "";
  return `<div class="wild-encounter">
    <img class="encounter-pokemon-art${encounter.shiny ? " shiny" : ""}" src="${encounterArtwork(encounter)}" alt="${encounter.shiny ? "Shiny " : ""}${escapeHTML(encounter.name)}" loading="lazy">
    <div class="wild-encounter-info"><strong>${encounter.shiny ? "✨ " : ""}Pokemon ${escapeHTML(encounter.name)} found!</strong><button class="text-button pokemon-info-button" data-action="pokemon-info" data-id="${encounter.id}" aria-label="Information about ${escapeHTML(encounter.name)}">ⓘ Info</button><span>◉ Level ${encounter.level}${specialLabel}${encounter.shiny ? " · Shiny" : ""}</span>
      <div class="pokemon-type-list">${encounter.types.map((type) => `<span class="type-badge type-${type}">${escapeHTML(type.toUpperCase())}</span>`).join("")}</div>
      ${encounter.message ? `<p class="helper-text">${escapeHTML(encounter.message)}</p>` : ""}
    </div>
    <div class="encounter-actions">
      <button class="primary-button" data-action="start-wild-battle">Click here to fight</button>
      <button class="secondary-button" data-action="explore-map"${encounterLoadingProfileId ? " disabled" : ""}>Explore Map</button>
    </div>
  </div>`;
}

function ableTeamMembers(profile, caught = profile.caught, excludedIndex = -1) {
  return profile.team.flatMap((name) => {
    const index = caught.findIndex((pokemon) => pokemon.name === name);
    if (index < 0 || index === excludedIndex || caught[index].hp <= 0) return [];
    return [{ pokemon: caught[index], index }];
  });
}

function renderWildBattle(profile, encounter, battle) {
  const playerPercent = getHealthPercentage(battle.player.hp, battle.player.maxHp);
  const opponentPercent = getHealthPercentage(battle.opponent.hp, battle.opponent.maxHp);
  const isActive = battle.status === "active";
  const currentPokemon = profile.caught[battle.player.caughtIndex];
  const switchOptions = ableTeamMembers(profile, profile.caught, battle.player.caughtIndex);
  const hasAbleTeamPokemon = ableTeamMembers(profile).length > 0;
  const menu = battle.menu || "";
  const healingItem = SHOP_ITEMS.find((item) => item.id === menu.slice(5));
  const healingOptions = profile.caught.flatMap((pokemon, index) =>
    profile.team.includes(pokemon.name) && canUseHealingItem(healingItem, pokemon) ? [{ pokemon, index }] : []
  );
  const availableBalls = SHOP_ITEMS.filter((item) =>
    item.category === "capture" && profile.inventory[item.id] > 0
  );
  const healingItems = SHOP_ITEMS.filter((item) =>
    item.category === "healing" && profile.inventory[item.id] > 0
  );
  const knownMoves = Array.isArray(currentPokemon?.moves) ? currentPokemon.moves.slice(0, 4).map((move) =>
    typeof move === "string" ? { name: move, power: 40, accuracy: 100, category: "physical", type: "normal", pp: 20 } : move
  ) : [];
  const activeMenu = isActive && menu.startsWith("heal:")
    ? `${healingOptions.map(({ pokemon, index }) => `<button class="battle-menu-item" data-action="heal-battle-pokemon" data-index="${index}" data-item="${escapeHTML(menu.slice(5))}">${escapeHTML(pokemon.name)} <span>Lv. ${pokemon.level}</span>${renderHealthMeter(pokemon.hp, pokemon.maxHp)}</button>`).join("") || `<p class="battle-menu-empty">No Pokémon in your team can use this item.</p>`}<button class="battle-menu-back" data-action="close-wild-menu">Back</button>`
    : isActive && menu === "moves"
    ? renderBattleMoveView(knownMoves, "wild-attack", "close-wild-menu", battle.movesLoading, battle.movesError ? { retryAction: "load-wild-moves" } : null)
    : isActive && menu === "bag"
    ? `${healingItems.map((item) => `<button class="battle-menu-item" data-action="use-battle-healing-item" data-item="${item.id}">${escapeHTML(item.name)} <span>× ${profile.inventory[item.id]}</span></button>`).join("")}${availableBalls.map((ball) => `<button class="battle-menu-item" data-action="catch-pokemon" data-ball="${ball.id}">${escapeHTML(ball.name)} <span>× ${profile.inventory[ball.id]}</span></button>`).join("") || `<p class="battle-menu-empty">Your Bag has no Poke Balls.</p><button class="battle-menu-item" data-action="open-mart">Buy Poke Balls</button>`}<button class="battle-menu-back" data-action="close-wild-menu">Back</button>`
    : isActive && menu === "pokemon"
      ? `${switchOptions.map(({ pokemon, index }) => `<button class="battle-menu-item" data-action="switch-wild-pokemon" data-index="${index}">${pokemon.shiny ? "✨ " : ""}${escapeHTML(pokemon.name)} <span>Lv. ${pokemon.level}</span>${renderHealthMeter(pokemon.hp, pokemon.maxHp)}</button>`).join("") || `<p class="battle-menu-empty">No other able Pokemon in your team.</p>`}<button class="battle-menu-back" data-action="close-wild-menu">Back</button>`
      : "";
  const mainActions = isActive && !menu
    ? `<button class="battle-action-button" data-action="open-wild-moves">Fight</button><button class="battle-action-button" data-action="wild-bag">Bag</button><button class="battle-action-button battle-pokemon-action" data-action="wild-pokemon-menu">Pokemon</button><button class="battle-run-action" data-action="run-away">Run away</button>`
    : activeMenu;
  const finishedActions = battle.status === "won"
    ? `${availableBalls.map((ball) => `<button class="battle-action-button" data-action="catch-pokemon" data-ball="${ball.id}">${escapeHTML(ball.name)} × ${profile.inventory[ball.id]}</button>`).join("") || `<button class="battle-menu-item" data-action="open-mart">Buy Poke Balls</button>`}<button class="battle-run-action" data-action="run-away">Leave Pokemon</button>`
    : battle.status === "switch"
      ? ""
      : `<button class="battle-action-button" data-action="start-wild-battle"${hasAbleTeamPokemon ? "" : " disabled"}>Try battle again</button><button class="battle-action-button" data-action="navigate-view" data-view="center">Pokemon Center</button><button class="battle-run-action" data-action="run-away">Leave Pokemon</button>`;
  return `<section class="battle-arena wild-battle ${battle.status}">
    <div class="battle-field">
      <article class="battle-status-card wild-status">
        <span class="battle-kind">${encounter.shiny ? "Shiny " : ""}${encounter.mythical ? "Mythical " : encounter.legendary ? "Legendary " : "Wild"} Pokemon</span>
        <div class="battle-status-heading"><strong>${escapeHTML(encounter.name)}</strong><span>Lv. ${encounter.level}</span><button class="text-button pokemon-info-button" data-action="pokemon-info" data-id="${encounter.id}" aria-label="Information about ${escapeHTML(encounter.name)}">ⓘ</button></div>
        <div class="battle-hp-row"><span>HP</span><div class="battle-hp-track" role="progressbar" aria-label="${escapeHTML(encounter.name)} HP" aria-valuemin="0" aria-valuemax="${battle.opponent.maxHp}" aria-valuenow="${battle.opponent.hp}"><i style="width:${opponentPercent}%;background-color:${getHealthColor(battle.opponent.hp, battle.opponent.maxHp)}"></i></div></div>
        <small>${battle.opponent.hp}/${battle.opponent.maxHp} HP</small>
      </article>
      <img class="battle-field-pokemon wild-field-pokemon${encounter.shiny ? " shiny" : ""}" src="${encounterArtwork(encounter)}" alt="${encounter.shiny ? "Shiny " : ""}${escapeHTML(encounter.name)}">
      <img class="battle-field-pokemon player-field-pokemon" src="${battlePokemonArtwork(currentPokemon)}" alt="${escapeHTML(battle.player.name)}">
      <article class="battle-status-card player-status">
        <span class="battle-kind">${escapeHTML(profile.name)}'s Pokemon</span>
        <div class="battle-status-heading"><strong>${escapeHTML(battle.player.name)}</strong><span>Lv. ${battle.player.level}</span>${battle.player.id ? `<button class="text-button pokemon-info-button" data-action="pokemon-info" data-id="${battle.player.id}" aria-label="Information about ${escapeHTML(battle.player.name)}">ⓘ</button>` : ""}</div>
        <div class="battle-hp-row"><span>HP</span><div class="battle-hp-track" role="progressbar" aria-label="${escapeHTML(battle.player.name)} HP" aria-valuemin="0" aria-valuemax="${battle.player.maxHp}" aria-valuenow="${battle.player.hp}"><i style="width:${playerPercent}%;background-color:${getHealthColor(battle.player.hp, battle.player.maxHp)}"></i></div></div>
        <small>${battle.player.hp}/${battle.player.maxHp} HP</small>
      </article>
    </div>
    <div class="battle-message" aria-live="polite">${escapeHTML(battle.message)}</div>
    <div class="battle-actions${menu ? " menu-open" : ""}">
      ${isActive ? mainActions : finishedActions}
    </div>
    ${battle.status === "switch" ? `<div class="switch-pokemon-overlay">
      <section class="switch-pokemon-dialog" role="dialog" aria-modal="true" aria-labelledby="switch-pokemon-title">
        <span class="eyebrow">Battle switch</span>
        <h2 id="switch-pokemon-title">${escapeHTML(battle.player.name)} fainted!</h2>
        <p>Choose another Pokemon from your team to continue the battle.</p>
        <div class="switch-pokemon-options">${switchOptions.map(({ pokemon, index }) => `<button class="switch-pokemon-choice" data-action="switch-wild-pokemon" data-index="${index}">
          <strong>${pokemon.shiny ? "✨ " : ""}${escapeHTML(pokemon.name)}</strong><span>Level ${pokemon.level}</span>${renderHealthMeter(pokemon.hp, pokemon.maxHp)}
        </button>`).join("")}</div>
        <button class="secondary-button switch-cancel" data-action="run-away">Run away</button>
      </section>
    </div>` : ""}
  </section>`;
}

function renderHubContent(profile) {
  if (activeView === "maps") {
    const location = LOCATIONS.find((item) => item.name === profile.currentMap) || LOCATIONS[0];
    const availableSpecies = dexEntries?.filter((species) =>
      generationFor(species.id) === profile.unlockedGeneration && species.types.some((type) => location.types.includes(type))
    ).length;
    const encounter = wildEncounter?.profileId === profile.id ? wildEncounter : null;
    const battle = wildBattle?.profileId === profile.id ? wildBattle : null;
    if (!selectedMapDetails) {
      return `<section class="panel map-picker" aria-labelledby="map-picker-title">
        <div class="map-picker-heading">
          <div><span class="eyebrow">Choose an area</span><h2 id="map-picker-title">Maps</h2></div>
          <span class="stat-chip">6 maps</span>
        </div>
        <div class="map-option-list">
          ${LOCATIONS.map((option, index) => {
            const count = dexEntries?.filter((species) =>
              generationFor(species.id) === profile.unlockedGeneration && species.types.some((type) => option.types.includes(type))
            ).length;
            return `<button class="map-option${profile.currentMap === option.name ? " active" : ""}" data-action="choose-map" data-map="${escapeHTML(option.name)}" aria-pressed="${profile.currentMap === option.name}">
            <span class="map-option-art map-option-art-${index + 1}" aria-hidden="true">${option.icon}</span>
            <span class="map-option-copy"><strong>${escapeHTML(option.name.replace(" Map", ""))}</strong><small>${count ?? "—"} available · ${profile.mapExplorations?.[option.name] || 0} explorations</small></span>
            ${profile.currentMap === option.name ? '<span class="map-option-current">Current</span>' : '<span class="map-option-current">Enter</span>'}
          </button>`;
          }).join("")}
        </div>
      </section>`;
    }
    return `<div class="map-page${encounter || noPokemonFound || encounterLoadingProfileId === profile.id ? " map-page-exploring" : ""}">
      <section class="panel exploration-panel map-detail-panel" aria-live="polite">
        <button class="text-button map-list-link" data-action="map-list">← All maps</button>
        <h1 class="map-detail-title">${escapeHTML(location.name)}</h1>
        <div class="map-detail-intro"><div class="map-preview map-preview-${LOCATIONS.indexOf(location) + 1}" role="img" aria-label="${escapeHTML(location.name)} preview">${location.icon}</div><p>${location.description}</p></div>
        <p class="map-type-heading">Featured Pokemon types on this map:</p>
        <div class="map-type-list">${location.types.map((type) => `<span class="type-badge type-${type}">${escapeHTML(type.toUpperCase())}</span>`).join("")}</div>
        <p class="encounter-pool-note">${availableSpecies ?? "Loading"} species in this region match the map's habitat types. Generation ${profile.unlockedGeneration} base-stage Pokemon can appear here. Wild Pokemon are level 8–15; Legendary and Mythical Pokemon are level 70–100 and require player level ${LEGENDARY_MYTHICAL_MIN_PLAYER_LEVEL}. Shiny odds: 1 in ${SHINY_RATE.toLocaleString()}.</p>
        ${encounter && battle ? renderWildBattle(profile, encounter, battle) : ""}
        ${noPokemonFound && !encounter ? '<p class="empty-encounter-result" aria-live="polite">No Pokemon found.</p>' : ""}
        ${encounter && !battle ? renderWildEncounterCard(encounter) : ""}
        ${!battle ? `<button class="primary-button explore-button" data-action="explore-map"${encounterLoadingProfileId === profile.id ? " disabled" : ""}>${encounterLoadingProfileId === profile.id ? "Searching..." : "Explore Map"}</button>` : ""}
      </section>
    </div>`;
  }
  if (activeView === "gyms") return renderGymPanel(profile);
  if (activeView === "battles") {
    const activeBattle = trainerBattle?.profileId === profile.id ? trainerBattle : null;
    if (battleTab === "menu") return renderBattleSelection();
    if (battleTab === "gyms") {
      return activeBattle?.isGym ? renderTrainerBattle(profile) : renderGymPanel(profile);
    }
    return renderTrainerBattle(profile);
  }
  if (activeView === "pokemon") return renderPokemonPanel(profile);
  if (activeView === "center") {
    const team = profile.caught.filter((pokemon) => profile.team.includes(pokemon.name));
    return `<div class="panel center-panel">
      <span class="game-card-icon" aria-hidden="true">✚</span>
      <h2>Pokemon Center</h2>
      <p>Your current team: ${team.length} Pokemon. Healing is always free.</p>
      <button class="primary-button" data-action="heal-team">Heal All Pokémon</button>
      <div class="center-team-grid">${team.map((pokemon) => `<article class="center-pokemon">
        <img src="${battlePokemonArtwork(pokemon) || "icons/pokeball-classic-64.png"}" alt="${escapeHTML(pokemon.name)}">
        <div><strong>${escapeHTML(pokemon.name)}</strong>${renderHealthMeter(pokemon.hp, pokemon.maxHp)}<small>${pokemon.status ? escapeHTML(pokemon.status) : "No status condition"}</small></div>
      </article>`).join("")}</div>
    </div>`;
  }
  if (activeView === "trainer") return renderTrainerPanel(profile);
  const starter = STARTERS.find((item) => item.name === profile.starter);
  return `<div class="dashboard-home">
    <section class="dashboard-hero">
      <div class="dashboard-greeting">
        <div><strong>Hello, ${escapeHTML(profile.name)}!</strong><span>Welcome back to</span></div>
        <span class="dashboard-trainer-id">Trainer ID · ${escapeHTML(profile.id.slice(-6).toUpperCase())}</span>
      </div>
      <h2>Pokemon <span>RPG</span></h2>
      <p>Your partner ${starter.icon} ${starter.name} is ready for the next adventure.</p>
    </section>
    <section class="dashboard-guide">
      <p>Ready to continue your journey?</p>
      <button class="primary-button" data-action="navigate-view" data-view="maps">Explore your region</button>
      <span class="stat-chip">Level ${getPlayerLevel(profile)}</span>
      <span class="stat-chip">🪙 ${profile.coins} coins</span>
    </section>
    <section class="dashboard-generations" aria-labelledby="generation-list-title">
      <div class="dashboard-section-heading"><h2 id="generation-list-title">Regions</h2><span>Gen ${profile.unlockedGeneration} unlocked</span></div>
      <div class="dashboard-generation-grid">
        ${REGION_MAPS.map((region) => {
          const unlocked = region.generation <= profile.unlockedGeneration;
          return `<article class="dashboard-generation-card${unlocked ? " unlocked" : " locked"}">
            <div class="dashboard-region-art region-art-${region.generation}" aria-hidden="true">
              <span>GEN ${region.generation}</span><strong>${region.region.slice(0, 1)}</strong>
              <span>${unlocked ? "UNLOCKED" : "REGION LOCKED"}</span>
            </div>
            <div class="dashboard-generation-info"><strong>${escapeHTML(region.region)}</strong><span>${unlocked ? "Challenges available" : "Complete challenges and collection goal"}</span></div>
          </article>`;
        }).join("")}
      </div>
    </section>
    <div class="dashboard-shortcuts">
      <button class="secondary-button" data-action="navigate-view" data-view="pokemon">My Pokemon</button>
      <button class="secondary-button" data-action="navigate-view" data-view="battles">Battles</button>
      <button class="secondary-button" data-action="navigate-view" data-view="gyms">Challenges</button>
    </div>
  </div>`;
}

function findEvolutionNode(node, speciesName) {
  if (node.species?.name === speciesName) return node;
  for (const next of node.evolves_to || []) {
    const match = findEvolutionNode(next, speciesName);
    if (match) return match;
  }
  return null;
}

function completeEvolution(caughtIndex, option) {
  const profile = getActiveProfile();
  const member = profile?.caught[caughtIndex];
  if (!profile || !member || (option.levelRequirement && member.level < option.levelRequirement)) {
    showNotice("This Pokemon no longer meets the evolution requirements.");
    return;
  }
  if (option.itemId && profile.inventory[option.itemId] < 1) {
    showNotice(`You need a ${SHOP_ITEMS.find((item) => item.id === option.itemId)?.name || formatPokemonName(option.itemId)} to evolve it.`);
    return;
  }
  const evolvedName = formatPokemonName(option.name);
  const caught = profile.caught.map((pokemon, index) => index === caughtIndex
    ? { ...pokemon, id: option.id, name: evolvedName }
    : pokemon);
  const seenPokemon = [...new Set([...profile.seenPokemon, option.name])];
  const inventory = option.itemId
    ? { ...profile.inventory, [option.itemId]: profile.inventory[option.itemId] - 1 }
    : profile.inventory;
  const team = profile.team.map((name) => name === member.name ? evolvedName : name);
  const unlockedGeneration = nextGenerationIfReady(profile, { caught, seenPokemon });
  updateActiveProfile({
    caught,
    seenPokemon,
    inventory,
    team,
    pokemonEvolutions: (profile.pokemonEvolutions || 0) + 1,
    ...(unlockedGeneration ? { unlockedGeneration } : {})
  });
  pendingEvolution = null;
  renderGameHub("pokemon", activePokemonTab);
  showNotice(
    unlockedGeneration
      ? `${member.name} evolved into ${evolvedName}! Generation ${unlockedGeneration} is now unlocked!`
      : `${member.name} evolved into ${evolvedName}!`,
    true
  );
}

async function checkPokemonEvolution(caughtIndex) {
  const profile = getActiveProfile();
  const member = profile?.caught[caughtIndex];
  if (!profile || !member) return;
  let availableOptions;
  try {
    const species = await loadAllPokemonSpecies();
    const speciesEntry = species.find((entry) =>
      entry.id === member.id || entry.name === slugPokemonName(member.name)
    );
    if (!speciesEntry) throw new Error(`Could not find Pokedex data for ${member.name}`);
    const speciesDetails = await loadPokemonSpeciesDetails(speciesEntry.id);
    if (!speciesDetails.evolution_chain?.url) throw new Error(`No evolution chain is available for ${member.name}`);
    const chain = await loadEvolutionChain(speciesDetails.evolution_chain.url);
    if (activeProfileId !== profile.id) return;
    const node = findEvolutionNode(chain.chain, speciesEntry.name);
    if (!node?.evolves_to?.length) {
      showNotice(`${member.name} has no further evolution.`);
      return;
    }
    const options = node.evolves_to.flatMap((next) => {
      const id = speciesIdFromURL(next.species.url);
      if (!id) throw new Error(`Invalid evolution target data for ${member.name}`);
      return (next.evolution_details || []).map((detail) => {
        const trigger = detail.trigger?.name;
        const itemId = detail.item?.name || detail.held_item?.name ||
          (trigger === "trade" ? "link-cable" : null);
        const levelRequirement = detail.min_level || (trigger === "level-up" ? 15 : null);
        return { id, name: next.species.name, itemId, levelRequirement };
      });
    });
    if (!options.length) {
      showNotice(`${member.name}'s next evolution requirements aren't supported yet.`);
      return;
    }
    const availableOptions = options.filter((option) =>
      (!option.levelRequirement || member.level >= option.levelRequirement) &&
      (!option.itemId || profile.inventory[option.itemId] > 0) &&
      (!option.itemId || SHOP_ITEMS.some((item) => item.id === option.itemId))
    );
    if (!availableOptions.length) {
      const nextOption = options[0];
      const item = nextOption.itemId && SHOP_ITEMS.find((shopItem) => shopItem.id === nextOption.itemId);
      const requirements = [
        nextOption.levelRequirement && member.level < nextOption.levelRequirement
          ? `reach level ${nextOption.levelRequirement}`
          : "",
        nextOption.itemId && !profile.inventory[nextOption.itemId]
          ? item ? `have a ${item.name}` : `find an evolution item (${formatPokemonName(nextOption.itemId)})`
          : ""
      ].filter(Boolean);
      showNotice(requirements.length
        ? `${member.name} can evolve when you ${requirements.join(" and ")}.`
        : `${member.name}'s next evolution requirements aren't available.`);
      return;
    }
  } catch (error) {
    console.error("Could not check Pokemon evolution.", error);
    showNotice("Evolution information couldn't be loaded. Check your internet connection and try again.");
    return;
  }
  if (activeProfileId !== profile.id) return;
  if (availableOptions.length === 1) {
    showEvolutionPopup(member, availableOptions[0], () => completeEvolution(caughtIndex, availableOptions[0]));
    return;
  }
  pendingEvolution = { caughtIndex, options: availableOptions };
  renderGameHub("pokemon", activePokemonTab);
}

function renderTierList(profile) {
  const query = tierSearch.trim().toLowerCase();
  const entries = (dexEntries || []).filter((entry) =>
    (!query || entry.name.includes(query) || String(entry.id).includes(query)) &&
    (!tierGeneration || generationFor(entry.id) === Number(tierGeneration)) &&
    (tierFilter === "all" || GameDatabase.getTier(entry.id) === tierFilter)
  ).sort((a, b) => {
    if (tierSort === "name") return formatPokemonName(a.name).localeCompare(formatPokemonName(b.name));
    if (tierSort === "tier") {
      const order = { "S": 0, "A": 1, "B": 2, "C": 3, "D": 4, "Unranked": 5 };
      return (order[GameDatabase.getTier(a.id)] ?? 9) - (order[GameDatabase.getTier(b.id)] ?? 9);
    }
    return a.id - b.id;
  });
  const caughtIds = new Set((profile?.caught || []).map((pokemon) => pokemon.id).filter(Boolean));
  return `<div class="tier-list-panel">
    <div class="collection-filters">
      <label class="sr-only" for="tier-search">Search tier list</label>
      <input class="text-input" id="tier-search" type="search" placeholder="Search Pokémon" value="${escapeHTML(tierSearch)}">
      <select class="language-select" id="tier-filter" aria-label="Filter tier"><option value="all">All tiers</option>${["S","A","B","C","D","Unranked"].map((tier) => `<option value="${tier}"${tierFilter === tier ? " selected" : ""}>${tier}</option>`).join("")}</select>
      <select class="language-select" id="tier-generation" aria-label="Filter by generation"><option value="">All generations</option>${REGION_MAPS.map((region) => `<option value="${region.generation}"${tierGeneration === String(region.generation) ? " selected" : ""}>Generation ${region.generation}</option>`).join("")}</select>
      <select class="language-select" id="tier-sort" aria-label="Sort tier list"><option value="number"${tierSort === "number" ? " selected" : ""}>Pokédex number</option><option value="name"${tierSort === "name" ? " selected" : ""}>Name</option><option value="tier"${tierSort === "tier" ? " selected" : ""}>Tier</option></select>
    </div>
    ${!dexEntries ? `<div class="empty-state">Loading tier rankings…</div>` : entries.length ? `<div class="tier-grid">${entries.map((entry) => {
      const tier = GameDatabase.getTier(entry.id);
      return `<article class="tier-card">
        <span class="tier-badge tier-${tier.toLowerCase().replace(/[^a-z]/g, "")}">${tier}</span>
        <img class="tier-pokemon-art" src="${escapeHTML(entry.image_file || `pokedex-data/images/generation-${generationFor(entry.id)}/${String(entry.id).padStart(4, "0")}-${entry.name}.png`)}" alt="${escapeHTML(formatPokemonName(entry.name))}" loading="lazy" onerror="this.src='icons/pokeball-classic-64.png'">
        <div><strong>#${String(entry.id).padStart(3, "0")} ${escapeHTML(formatPokemonName(entry.name))}</strong><div class="pokemon-type-list">${entry.types.map((type) => `<span class="type-badge type-${type}">${escapeHTML(type.toUpperCase())}</span>`).join("")}</div>${caughtIds.has(entry.id) ? '<span class="caught-marker">Caught</span>' : ""}</div>
        <button class="secondary-button pokemon-info-button" data-action="pokemon-info" data-id="${entry.id}" aria-label="Information about ${escapeHTML(formatPokemonName(entry.name))}">ⓘ Info</button>
      </article>`;
    }).join("")}</div>` : `<div class="empty-state">No Pokémon match those tier filters.</div>`}
  </div>`;
}

async function openPokemonInfo(id) {
  const pokemonId = Number(id);
  if (!Number.isInteger(pokemonId) || pokemonId < 1 || pokemonId > MAX_POKEMON_ID) return;
  pokemonInfoId = pokemonId;
  const dialog = document.createElement("div");
  dialog.className = "pokemon-info-overlay";
  dialog.innerHTML = `<section class="pokemon-info-dialog" role="dialog" aria-modal="true" aria-labelledby="pokemon-info-title"><button class="pokemon-info-close" data-action="close-pokemon-info" aria-label="Close Pokémon information">×</button><div class="empty-state">Loading Pokémon information…</div></section>`;
  document.body.append(dialog);
  try {
    const [pokemon, species] = await Promise.all([
      loadPokemonDetails(pokemonId),
      loadPokemonSpeciesDetails(pokemonId)
    ]);
    if (pokemonInfoId !== pokemonId) return;
    const types = pokemon.types.map((entry) => entry.type.name);
    const stats = pokemon.stats.map((entry) => ({ name: entry.stat.name, value: entry.base_stat }));
    const total = stats.reduce((sum, stat) => sum + stat.value, 0);
    const defensive = GameDatabase.types.map((type) => ({
      type,
      multiplier: GameDatabase.defensiveMultiplier(type, types)
    }));
    const evolutionRecords = species.evolution_chain?.url
      ? await loadEvolutionChain(species.evolution_chain.url).then((chain) => GameDatabase.flattenEvolutionChain(chain.chain))
      : [];
    const chain = evolutionRecords.length
      ? evolutionRecords.map((record) => formatPokemonName(record.name)).join(" → ")
      : formatPokemonName(species.name);
    const tier = GameDatabase.getTier(pokemonId);
    const artwork = pokemon.sprites?.other?.["official-artwork"]?.front_default ||
      pokemon.sprites?.front_default ||
      `pokedex-data/images/generation-${generationFor(pokemonId)}/${String(pokemonId).padStart(4, "0")}-${pokemon.name}.png`;
    dialog.innerHTML = `<section class="pokemon-info-dialog" role="dialog" aria-modal="true" aria-labelledby="pokemon-info-title">
      <button class="pokemon-info-close" data-action="close-pokemon-info" aria-label="Close Pokémon information">×</button>
      <div class="pokemon-info-header"><img src="${escapeHTML(artwork)}" alt="${escapeHTML(formatPokemonName(pokemon.name))}"><div><span class="dex-number">#${String(pokemonId).padStart(3, "0")} · Generation ${generationFor(pokemonId)}</span><h2 id="pokemon-info-title">${escapeHTML(formatPokemonName(pokemon.name))}</h2><div class="pokemon-type-list">${types.map((type) => `<span class="type-badge type-${type}">${escapeHTML(type.toUpperCase())}</span>`).join("")}</div><span class="tier-badge tier-${tier.toLowerCase().replace(/[^a-z]/g, "")}">${tier} Tier</span></div></div>
      <div class="pokemon-info-section"><h3>Evolution</h3><p>${escapeHTML(chain)}</p></div>
      <div class="pokemon-info-section"><h3>Base stats</h3><div class="pokemon-info-stats">${stats.map((stat) => {
        const percent = Math.min(100, stat.value / 2);
        return `<div class="pokemon-stat-row"><span>${escapeHTML(formatPokemonName(stat.name))}</span><div class="pokemon-stat-bar"><i style="width:${percent}%"></i></div><strong>${stat.value}</strong></div>`;
      }).join("")}<div class="pokemon-stat-total"><span>Total Base Stats</span><strong>${total}</strong></div></div></div>
      <div class="pokemon-info-section"><h3>Defensive effectiveness</h3><div class="effectiveness-grid">${defensive.map((entry) => {
        const category = GameDatabase.effectivenessCategory(entry.multiplier);
        const colorClass = entry.multiplier === 0 ? "immunity" : entry.multiplier > 1 ? "weakness" : entry.multiplier < 1 ? "resistance" : "neutral";
        return `<span class="effectiveness-item ${colorClass}" title="${escapeHTML(category)}"><i class="type-badge type-${entry.type}">${escapeHTML(entry.type.toUpperCase())}</i><strong>${entry.multiplier}×</strong></span>`;
      }).join("")}</div></div>
      <div class="pokemon-info-section"><h3>Offensive effectiveness</h3><div class="effectiveness-grid">${types.map((ownType) => `<div class="offensive-type"><strong>${escapeHTML(formatPokemonName(ownType))}</strong>${GameDatabase.types.map((defender) => {
        const multiplier = GameDatabase.offensiveMultiplier(ownType, defender);
        const colorClass = multiplier === 0 ? "immunity" : multiplier > 1 ? "weakness" : multiplier < 1 ? "resistance" : "neutral";
        return `<span class="effectiveness-item ${colorClass}"><i class="type-badge type-${defender}">${escapeHTML(defender.toUpperCase())}</i><strong>${multiplier}×</strong></span>`;
      }).join("")}</div>`).join("")}</div></div>
    </section>`;
  } catch (error) {
    console.error("Could not load Pokémon information.", error);
    dialog.innerHTML = `<section class="pokemon-info-dialog" role="dialog" aria-modal="true"><button class="pokemon-info-close" data-action="close-pokemon-info" aria-label="Close Pokémon information">×</button><div class="empty-state">Pokémon information could not be loaded.</div></section>`;
  }
}

function showEvolutionPopup(member, option, onYes) {
  const existing = document.querySelector(".pokemon-info-overlay");
  if (existing) existing.remove();
  const overlay = document.createElement("div");
  overlay.className = "pokemon-info-overlay evolution-confirm-overlay";
  overlay.innerHTML = `<section class="pokemon-info-dialog evolution-confirm" role="dialog" aria-modal="true" aria-labelledby="evolution-title">
    <h2 id="evolution-title">${escapeHTML(member.name)} can evolve!</h2>
    <img src="${member.id ? `pokedex-data/images/generation-${generationFor(option.id)}/${String(option.id).padStart(4, "0")}-${slugPokemonName(option.name)}.png` : "icons/pokeball-classic-64.png"}" alt="${escapeHTML(formatPokemonName(option.name))}">
    <p>Would you like ${escapeHTML(member.name)} to evolve into <strong>${escapeHTML(formatPokemonName(option.name))}</strong>?</p>
    <div class="evolution-confirm-actions"><button class="primary-button" data-action="confirm-evolution-yes">YES</button><button class="secondary-button" data-action="confirm-evolution-no">NO</button></div>
  </section>`;
  overlay.querySelector('[data-action="confirm-evolution-yes"]').addEventListener("click", () => {
    overlay.remove();
    onYes();
  });
  overlay.querySelector('[data-action="confirm-evolution-no"]').addEventListener("click", () => {
    overlay.remove();
    showNotice(`${member.name} retained its current form.`, true);
  });
  document.body.append(overlay);
}

function moveEditorHasChanges() {
  if (!moveEditor) return false;
  const current = moveEditor.currentMoves.map((move) => move.name);
  const selected = moveEditor.selectedMoves.filter(Boolean);
  return current.length !== selected.length || current.some((name, index) => name !== selected[index]);
}

function renderMoveEditor(profile) {
  if (!moveEditor || moveEditor.profileId !== profile.id) return "";
  const pokemon = profile.caught[moveEditor.caughtIndex];
  if (!pokemon) return "";
  if (moveEditor.loading) {
    return `<section class="panel move-editor" aria-live="polite"><h2>Change moves · ${escapeHTML(pokemon.name)}</h2><p>Loading available level-up moves…</p></section>`;
  }
  if (moveEditor.error) {
    return `<section class="panel move-editor" aria-live="polite">
      <h2>Change moves · ${escapeHTML(pokemon.name)}</h2>
      <p class="move-editor-error">Available moves couldn’t be loaded. Check your connection and retry.</p>
      <div class="move-editor-actions">
        <button class="primary-button" data-action="retry-pokemon-moves" data-index="${moveEditor.caughtIndex}">Retry</button>
        <button class="secondary-button" data-action="cancel-move-editor">Cancel</button>
      </div>
    </section>`;
  }

  const hasBattle = hasBattleInProgress(profile.id);
  const changed = moveEditorHasChanges();
  const selectedNames = moveEditor.selectedMoves;
  const nonEmptyNames = selectedNames.filter(Boolean);
  const unique = new Set(nonEmptyNames).size === nonEmptyNames.length;
  const choices = moveEditor.availableMoves;
  const slots = Array.from({ length: 4 }, (_, index) => {
    const selected = selectedNames[index] || "";
    const usedElsewhere = selectedNames.filter((name, slot) => slot !== index && name);
    const options = choices.filter((move) => !usedElsewhere.includes(move.name) || move.name === selected);
    return `<label class="move-editor-slot" for="move-editor-slot-${index + 1}">
      <span>Move slot ${index + 1}</span>
      <select class="language-select" id="move-editor-slot-${index + 1}" data-move-editor-slot="${index}" aria-label="Move slot ${index + 1}">
        <option value="">Empty slot</option>
        ${options.map((move) => `<option value="${escapeHTML(move.name)}"${move.name === selected ? " selected" : ""}>${escapeHTML(formatPokemonName(move.name))} · ${escapeHTML(formatPokemonName(move.type))} · ${escapeHTML(formatPokemonName(move.category))} · Power ${move.power} · Acc. ${move.accuracy ?? "—"}</option>`).join("")}
      </select>
    </label>`;
  }).join("");
  return `<section class="panel move-editor" aria-labelledby="move-editor-title">
    <h2 id="move-editor-title">Change moves · ${escapeHTML(pokemon.name)}</h2>
    <p>Choose up to four attacking level-up moves learned by Level ${pokemon.level}. Saving a changed set costs 2500 coins; Cancel is free.</p>
    ${choices.length ? `<div class="move-editor-grid">${slots}</div>` : `<p>No attacking level-up moves are available at this level.</p>`}
    ${hasBattle ? `<p class="move-editor-error">Moves can’t be changed while a battle is in progress.</p>` : ""}
    ${profile.coins < 2500 && changed ? `<p class="move-editor-error">You need 2500 coins to save these changes.</p>` : ""}
    <div class="move-editor-actions">
      <button class="primary-button" data-action="save-pokemon-moves"${!choices.length || !changed || !unique || hasBattle || profile.coins < 2500 ? " disabled" : ""}>Save changed moves · 2500 coins</button>
      <button class="secondary-button" data-action="cancel-move-editor">Cancel</button>
    </div>
  </section>`;
}

function renderPokemonPanel(profile) {
  const team = profile.team;
  let content = "";
  if (activePokemonTab === "tier") {
    content = renderTierList(profile);
  } else if (activePokemonTab === "pokedex") {
    content = `<div class="dex-panel">
      ${dexSelected ? "" : `<div class="collection-filters">
        <label class="sr-only" for="dex-search">Search the Pokedex</label>
        <input class="text-input" id="dex-search" type="search" placeholder="Search by name or number" value="${escapeHTML(dexSearch)}">
        <select class="language-select" id="dex-generation" aria-label="Filter by generation"><option value="">All generations</option>${REGION_MAPS.map((region) => `<option value="${region.generation}"${dexGeneration === String(region.generation) ? " selected" : ""}>Generation ${region.generation}</option>`).join("")}</select>
        <select class="language-select" id="dex-type" aria-label="Filter by type"><option value="">All types</option>${["normal", "fire", "water", "electric", "grass", "ice", "fighting", "poison", "ground", "flying", "psychic", "bug", "rock", "ghost", "dragon", "dark", "steel", "fairy"].map((type) => `<option value="${type}"${dexType === type ? " selected" : ""}>${formatPokemonName(type)}</option>`).join("")}</select>
        <select class="language-select" id="dex-caught" aria-label="Filter by caught status"><option value="all"${dexCaughtFilter === "all" ? " selected" : ""}>Caught and uncaught</option><option value="caught"${dexCaughtFilter === "caught" ? " selected" : ""}>Caught only</option><option value="uncaught"${dexCaughtFilter === "uncaught" ? " selected" : ""}>Uncaught only</option></select>
      </div>`}
      <div id="dex-results">${renderDexResults()}</div>
    </div>`;
  } else if (activePokemonTab === "team") {
    const team = profile.team.map((name) => profile.caught.find((item) => item.name === name)).filter(Boolean);
    content = `${renderMoveEditor(profile)}<div class="team-slot-grid">${Array.from({ length: 6 }, (_, index) => {
      const member = team[index];
      if (!member) return `<article class="team-slot empty-team-slot"><span class="team-slot-number">Slot ${index + 1}</span><p>Empty team slot</p><button class="secondary-button" data-action="pokemon-tab" data-tab="owned">Add Pokémon</button></article>`;
      const caughtIndex = profile.caught.indexOf(member);
      const species = dexEntries?.find((entry) => entry.id === member.id);
      const moves = Array.isArray(member.moves) ? member.moves.map((move) =>
        typeof move === "string" ? move : move?.name
      ).filter(Boolean) : [];
      return `<article class="team-slot">
        <span class="team-slot-number">Slot ${index + 1}</span>
        <img class="collection-pokemon-art" src="${member.id ? `pokedex-data/images/generation-${generationFor(member.id)}/${String(member.id).padStart(4, "0")}-${slugPokemonName(member.name)}.png` : "icons/pokeball-classic-64.png"}" alt="${escapeHTML(member.name)}" loading="lazy" onerror="this.src='icons/pokeball-classic-64.png'">
        <strong>${member.shiny ? "✨ " : ""}${escapeHTML(member.name)}</strong>
        <span>${species?.types.map(formatPokemonName).join(" / ") || "Type not recorded"}</span>
        <span>Lv. ${member.level}</span>
        ${renderHealthMeter(member.hp, member.maxHp)}
        <span>EXP ${member.experience}/${pokemonExpToNextLevel(member.level)}</span>
        <span>${moves.length ? `Moves: ${moves.map(escapeHTML).join(", ")}` : "Moves not recorded"}</span>
        <div class="team-slot-actions">
          <button class="text-button" data-action="team-move" data-index="${index}" data-direction="-1"${index === 0 ? " disabled" : ""} aria-label="Move ${escapeHTML(member.name)} earlier">↑</button>
          <button class="text-button" data-action="team-move" data-index="${index}" data-direction="1"${index === team.length - 1 ? " disabled" : ""} aria-label="Move ${escapeHTML(member.name)} later">↓</button>
          <button class="secondary-button" data-action="team-remove" data-species="${escapeHTML(member.name)}"${team.length <= 1 ? " disabled" : ""}>Remove</button>
          <button class="secondary-button" data-action="owned-detail" data-index="${caughtIndex}">Info</button>
          <button class="secondary-button change-moves-button" data-action="change-pokemon-moves" data-index="${caughtIndex}">Change moves (2500 coins)</button>
          ${member.id ? `<button class="secondary-button pokemon-info-button" data-action="pokemon-info" data-id="${member.id}" aria-label="Information about ${escapeHTML(member.name)}">ⓘ</button>` : ""}
        </div>
      </article>`;
    }).join("")}
    ${ownedPokemonDetailsIndex >= 0 ? renderOwnedPokemonDetails(profile, ownedPokemonDetailsIndex) : ""}
    <p class="helper-text">${team.length}/6 active Pokémon. At least one teammate must remain active.</p>`;
  } else {
    const filtered = profile.caught.map((member, index) => ({ member, index })).filter(({ member }) => {
      const species = dexEntries?.find((entry) => entry.id === member.id);
      const query = myPokemonSearch.trim().toLowerCase();
      return (!query || member.name.toLowerCase().includes(query) || String(member.id || "").includes(query)) &&
        (!myPokemonGeneration || (member.id && generationFor(member.id) === Number(myPokemonGeneration))) &&
        (!myPokemonType || species?.types.includes(myPokemonType));
    }).sort((a, b) => {
      if (myPokemonSort === "level") return b.member.level - a.member.level || a.index - b.index;
      if (myPokemonSort === "name") return a.member.name.localeCompare(b.member.name) || a.index - b.index;
      return (a.member.id || Number.MAX_SAFE_INTEGER) - (b.member.id || Number.MAX_SAFE_INTEGER) || a.index - b.index;
    }).slice(0, MY_POKEMON_PAGE_SIZE * MY_POKEMON_MAX_PAGES);
    const pageCount = Math.max(1, Math.min(MY_POKEMON_MAX_PAGES, Math.ceil(filtered.length / MY_POKEMON_PAGE_SIZE)));
    myPokemonPage = Math.min(myPokemonPage, pageCount - 1);
    const page = filtered.slice(myPokemonPage * MY_POKEMON_PAGE_SIZE, (myPokemonPage + 1) * MY_POKEMON_PAGE_SIZE);
    const pokemon = page.map(({ member, index }) => {
      const onTeam = team.includes(member.name);
      const caughtIndex = index;
      const showEvolutionChoices = pendingEvolution?.caughtIndex === caughtIndex;
      const species = dexEntries?.find((entry) => entry.id === member.id);
      return `<div class="pokemon-item"><article class="pokemon-row">
        <img class="collection-pokemon-art" src="${member.id ? `pokedex-data/images/generation-${generationFor(member.id)}/${String(member.id).padStart(4, "0")}-${slugPokemonName(member.name)}.png` : "icons/pokeball-classic-64.png"}" alt="${escapeHTML(member.name)}" loading="lazy" onerror="this.src='icons/pokeball-classic-64.png'">
        <div class="profile-info"><strong>${member.shiny ? "✨ " : ""}${escapeHTML(member.name)}</strong><span>#${String(member.id || "—").padStart(3, "0")} · Lv. ${member.level} · ${species?.types.map(formatPokemonName).join(" / ") || "Type not recorded"} · EXP ${member.experience}/${pokemonExpToNextLevel(member.level)}${member.gender ? ` · ${escapeHTML(member.gender)}` : ""}${member.shiny ? " · Shiny" : ""}${onTeam ? " · On your team" : ""}</span>${renderHealthMeter(member.hp, member.maxHp)}</div>
        <div class="pokemon-row-actions">
          <button class="secondary-button" data-action="owned-detail" data-index="${caughtIndex}" aria-label="Information about ${escapeHTML(member.name)}">ⓘ Info</button>
          ${member.id ? `<button class="secondary-button pokemon-info-button" data-action="pokemon-info" data-id="${member.id}" aria-label="Information about ${escapeHTML(member.name)}">ⓘ</button>` : ""}
          <button class="secondary-button" data-action="${onTeam ? "team-remove" : "team-add"}" data-species="${escapeHTML(member.name)}"${((onTeam && team.length <= 1) || (!onTeam && team.length >= 6)) ? " disabled" : ""}>${onTeam ? "Remove from team" : "Add to team"}</button>
          <button class="secondary-button" data-action="check-evolution" data-index="${caughtIndex}">Evolve</button>
          ${profile.inventory["rare-candy"] > 0 ? `<button class="secondary-button" data-action="use-rare-candy" data-index="${caughtIndex}">Rare Candy (${profile.inventory["rare-candy"]})</button>` : ""}
        </div>
      </article>
      ${showEvolutionChoices ? `<div class="evolution-options" aria-label="Choose an evolution">${pendingEvolution.options.map((option) => {
        const item = option.itemId ? SHOP_ITEMS.find((shopItem) => shopItem.id === option.itemId) : null;
        const requirement = [option.levelRequirement ? `Level ${option.levelRequirement}` : "", item?.name || ""].filter(Boolean).join(" + ");
        return `<button class="secondary-button" data-action="choose-evolution" data-index="${caughtIndex}" data-target-id="${option.id}" data-target-name="${escapeHTML(option.name)}" data-item="${escapeHTML(option.itemId || "")}" data-level="${option.levelRequirement || ""}">Evolve into ${escapeHTML(formatPokemonName(option.name))}${requirement ? ` · ${escapeHTML(requirement)}` : ""}</button>`;
      }).join("")}</div>` : ""}
      </div>`;
    }).join("");
    const pageControls = `<div class="pagination"><button class="secondary-button" data-action="my-pokemon-page" data-direction="-1"${myPokemonPage === 0 ? " disabled" : ""}>Previous</button><span>Page ${myPokemonPage + 1} of ${pageCount} · ${filtered.length} collected Pokémon</span><button class="secondary-button" data-action="my-pokemon-page" data-direction="1"${myPokemonPage + 1 >= pageCount ? " disabled" : ""}>Next</button></div>`;
    content = `<div class="collection-filters">
      <input class="text-input" id="my-pokemon-search" type="search" placeholder="Search your collection" value="${escapeHTML(myPokemonSearch)}">
      <select class="language-select" id="my-pokemon-generation" aria-label="Filter by generation"><option value="">All generations</option>${REGION_MAPS.map((region) => `<option value="${region.generation}"${myPokemonGeneration === String(region.generation) ? " selected" : ""}>Generation ${region.generation}</option>`).join("")}</select>
      <select class="language-select" id="my-pokemon-type" aria-label="Filter by type"><option value="">All types</option>${["normal", "fire", "water", "electric", "grass", "ice", "fighting", "poison", "ground", "flying", "psychic", "bug", "rock", "ghost", "dragon", "dark", "steel", "fairy"].map((type) => `<option value="${type}"${myPokemonType === type ? " selected" : ""}>${formatPokemonName(type)}</option>`).join("")}</select>
      <select class="language-select" id="my-pokemon-sort" aria-label="Sort collection"><option value="number"${myPokemonSort === "number" ? " selected" : ""}>Pokédex number</option><option value="level"${myPokemonSort === "level" ? " selected" : ""}>Level</option><option value="name"${myPokemonSort === "name" ? " selected" : ""}>Name</option></select>
    </div>
    <p class="helper-text">${profile.caught.length} Pokémon collected · ${uniquePokemonCount(profile)} unique species · 40 per page (up to 30 pages)</p>
    ${ownedPokemonDetailsIndex >= 0 ? renderOwnedPokemonDetails(profile, ownedPokemonDetailsIndex) : ""}
    ${pokemon.length ? `<div class="pokemon-list">${pokemon}</div>` : `<div class="empty-state">${profile.caught.length ? "No Pokémon match those filters." : "Your collection is empty. Catch Pokémon to add them here."}</div>`}
    ${filtered.length ? pageControls : ""}`;
  }
  return content;
}

function renderOwnedPokemonDetails(profile, index) {
  const member = profile.caught[index];
  if (!member) return "";
  const types = dexEntries?.find((entry) => entry.id === member.id)?.types || [];
  return `<article class="owned-details panel">
    <button class="text-button" data-action="owned-detail-close">← Back to collection</button>
    <h2>${member.shiny ? "✨ " : ""}${escapeHTML(member.name)} <span>#${String(member.id || "—").padStart(3, "0")}</span></h2>
    <p>${types.map((type) => `<span class="type-badge type-${type}">${escapeHTML(type.toUpperCase())}</span>`).join(" ") || "Type not recorded"} · Level ${member.level}</p>
    ${renderHealthMeter(member.hp, member.maxHp)}
    <p>EXP ${member.experience}/${pokemonExpToNextLevel(member.level)} · Total Pokémon EXP ${member.totalExperience}${member.nature ? ` · Nature: ${escapeHTML(member.nature)}` : ""}${member.ability ? ` · Ability: ${escapeHTML(member.ability)}` : ""}</p>
    <div class="stats-list">${["attack", "defense", "special-attack", "special-defense", "speed"].map((stat) => `<span>${formatPokemonName(stat)}: ${Number.isFinite(member.stats?.[stat]) ? member.stats[stat] : "Not recorded"}</span>`).join("")}</div>
    <p>Gender: ${member.gender ? escapeHTML(member.gender) : "Not recorded"} · Capture details: ${member.capturedAt ? escapeHTML(member.capturedAt) : "Not recorded"}</p>
    ${member.moves?.length ? `<p><strong>Moves:</strong> ${member.moves.map((move) => escapeHTML(typeof move === "string" ? move : move.name)).join(", ")}</p>` : ""}
  </article>`;
}

function dexResultMarkup() {
  if (dexError) return `<div class="notice">The Pokedex couldn't load. Check your internet connection and <button class="inline-button" data-action="dex-retry">try again</button>.</div>`;
  if (!dexEntries) return `<div class="empty-state">Loading Pokemon entries…</div>`;
  const query = dexSearch.trim().toLowerCase();
  const profile = getActiveProfile();
  const caughtIds = new Set((profile?.caught || []).map((pokemon) => pokemon.id).filter(Boolean));
  const caughtNames = new Set((profile?.caught || []).map((pokemon) => slugPokemonName(pokemon.name)));
  const shinyIds = new Set((profile?.caught || []).filter((pokemon) => pokemon.shiny).map((pokemon) => pokemon.id).filter(Boolean));
  const shinyNames = new Set((profile?.caught || []).filter((pokemon) => pokemon.shiny).map((pokemon) => slugPokemonName(pokemon.name)));
  const filtered = dexEntries.filter((entry) =>
    (!query || entry.name.includes(query) || String(entry.id).includes(query)) &&
    (!dexGeneration || generationFor(entry.id) === Number(dexGeneration)) &&
    (!dexType || entry.types.includes(dexType)) &&
    (dexCaughtFilter === "all" ||
      (dexCaughtFilter === "caught" && (caughtIds.has(entry.id) || caughtNames.has(entry.name))) ||
      (dexCaughtFilter === "uncaught" && !caughtIds.has(entry.id) && !caughtNames.has(entry.name)))
  );
  const pageCount = Math.max(1, Math.ceil(filtered.length / POKEDEX_PAGE_SIZE));
  dexPage = Math.min(dexPage, pageCount - 1);
  const page = filtered.slice(dexPage * POKEDEX_PAGE_SIZE, (dexPage + 1) * POKEDEX_PAGE_SIZE);
  if (!page.length) return `<div class="empty-state">No Pokemon match that search.</div>`;
  return `<div class="dex-grid">${page.map((entry) => `
    <button class="dex-entry" data-action="dex-detail" data-id="${entry.id}">
      <span class="dex-number">#${String(entry.id).padStart(3, "0")}</span>
      <img class="dex-thumb" src="pokedex-data/images/generation-${generationFor(entry.id)}/${String(entry.id).padStart(4, "0")}-${entry.name}.png" alt="${escapeHTML(formatPokemonName(entry.name))}" loading="lazy" onerror="this.remove()">
      <strong>${escapeHTML(formatPokemonName(entry.name))}</strong>
      <span class="dex-generation">${entry.types.map((type) => `<i class="type-badge type-${type}">${escapeHTML(type)}</i>`).join(" ")}${caughtIds.has(entry.id) || caughtNames.has(entry.name) ? '<i class="caught-marker">Caught</i>' : ""}${shinyIds.has(entry.id) || shinyNames.has(entry.name) ? '<i class="shiny-marker">✨</i>' : ""}<span class="pokemon-info-button" data-action="pokemon-info" data-id="${entry.id}" role="button" aria-label="Information about ${escapeHTML(formatPokemonName(entry.name))}" title="Information">ⓘ</span></span>
    </button>`).join("")}</div>
    <div class="pagination"><button class="secondary-button" data-action="dex-page" data-direction="-1"${dexPage === 0 ? " disabled" : ""}>Previous</button><span>Page ${dexPage + 1} of ${pageCount} · ${filtered.length} Pokemon</span><button class="secondary-button" data-action="dex-page" data-direction="1"${dexPage + 1 >= pageCount ? " disabled" : ""}>Next</button></div>`;
}

function renderDexResults() {
  if (dexSelected) {
    if (!dexDetails) return `<button class="text-button" data-action="dex-back">← Back to Pokedex</button><div class="empty-state">${dexError || "Loading Pokemon details…"}</div>`;
    const { pokemon, species } = dexDetails;
    const description = species.flavor_text_entries?.find((entry) => entry.language.name === "en")?.flavor_text?.replace(/[\n\f]/g, " ") || "No description is available.";
    const artwork = pokemon.sprites.other?.["official-artwork"]?.front_default;
    const image = artwork || pokemon.sprites.front_default;
    const knownEvolutions = species.evolves_from_species
      ? `Evolves from ${escapeHTML(formatPokemonName(species.evolves_from_species.name))}`
      : "Evolution details are available when supported by the species record.";
    const learnedMoves = pokemon.moves.slice(0, 4).map((entry) => formatPokemonName(entry.move.name));
    return `<button class="text-button" data-action="dex-back">← Back to Pokedex</button>
      <article class="dex-detail">
        ${image ? `<img src="${escapeHTML(image)}" alt="${escapeHTML(formatPokemonName(pokemon.name))}">` : ""}
        <div><span class="dex-number">#${String(pokemon.id).padStart(3, "0")} · Generation ${generationFor(pokemon.id)}</span>
        <h2>${escapeHTML(formatPokemonName(pokemon.name))}</h2>
        <p>${escapeHTML(description)}</p>
        <p><strong>Types:</strong> ${pokemon.types.map((entry) => escapeHTML(formatPokemonName(entry.type.name))).join(", ")}</p>
        <p><strong>Height:</strong> ${pokemon.height / 10} m · <strong>Weight:</strong> ${pokemon.weight / 10} kg</p>
        <p><strong>Collection:</strong> ${getActiveProfile()?.caught.some((member) => member.id === pokemon.id || slugPokemonName(member.name) === pokemon.name) ? "Caught" : "Not caught yet"}</p>
        <p><strong>Evolution:</strong> ${knownEvolutions}</p>
        <p><strong>Learned moves:</strong> ${learnedMoves.length ? learnedMoves.map(escapeHTML).join(", ") : "No moves recorded"}</p>
        <div class="stats-list">${pokemon.stats.map((entry) => `<span>${escapeHTML(formatPokemonName(entry.stat.name))}: ${entry.base_stat}</span>`).join("")}</div></div>
      </article>`;
  }
  return dexResultMarkup();
}

function formatPokemonName(name) {
  return name.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
}

function generationFor(id) {
  if (id <= 151) return 1;
  if (id <= 251) return 2;
  if (id <= 386) return 3;
  if (id <= 493) return 4;
  if (id <= 649) return 5;
  if (id <= 721) return 6;
  if (id <= 809) return 7;
  if (id <= 905) return 8;
  return 9;
}

async function loadAllPokemonSpecies() {
  if (dexEntries) return dexEntries;
  if (!dexLoadPromise) {
    dexLoadPromise = (async () => {
      const response = await fetch("pokedex-data/pokedex.json");
      if (!response.ok) throw new Error(`Pokedex data request failed with status ${response.status}`);
      const result = await response.json();
      if (!Array.isArray(result)) throw new Error("Invalid Pokedex data.");
      const entries = result.map((entry) => ({
        id: Number(entry.serial),
        name: entry.slug,
        generation: Number(entry.generation),
        types: Array.isArray(entry.types)
          ? entry.types.filter((type) => typeof type === "string").map((type) => type.toLowerCase())
          : [],
        abilities: Array.isArray(entry.abilities)
          ? entry.abilities.filter((ability) => typeof ability === "string")
          : [],
        base_stats: entry.base_stats && typeof entry.base_stats === "object" ? entry.base_stats : {},
        image_file: typeof entry.image_file === "string" ? entry.image_file : ""
      })).filter((entry) => Number.isInteger(entry.id) && entry.id >= 1 &&
        entry.id <= MAX_POKEMON_ID && typeof entry.name === "string" &&
        Number.isInteger(entry.generation) && entry.generation >= 1 && entry.generation <= 9 &&
        entry.generation === generationFor(entry.id));
      if (entries.length !== MAX_POKEMON_ID) throw new Error("The complete Pokedex could not be loaded.");
      return entries;
    })();
  }
  try {
    dexEntries = await dexLoadPromise;
    return dexEntries;
  } catch (error) {
    dexLoadPromise = null;
    throw error;
  }
}

async function loadPokemonSpeciesDetails(id) {
  const key = Number(id);
  if (!speciesDetailsCache.has(key)) {
    speciesDetailsCache.set(key, fetch(`${POKEMON_API}/pokemon-species/${key}`)
      .then((response) => {
        if (!response.ok) throw new Error(`Pokemon species request failed with status ${response.status}`);
        return response.json();
      })
      .catch((error) => {
        speciesDetailsCache.delete(key);
        throw error;
      }));
  }
  return speciesDetailsCache.get(key);
}

async function loadEvolutionChain(url) {
  if (!evolutionChainCache.has(url)) {
    evolutionChainCache.set(url, fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(`Evolution chain request failed with status ${response.status}`);
        return response.json();
      })
      .catch((error) => {
        evolutionChainCache.delete(url);
        throw error;
      }));
  }
  return evolutionChainCache.get(url);
}

function speciesIdFromURL(url) {
  const match = typeof url === "string" && url.match(/\/pokemon-species\/(\d+)\/?$/);
  return match ? Number(match[1]) : null;
}

async function loadPokedex() {
  if (dexEntries) {
    if (activeView === "pokemon" && activePokemonTab === "pokedex") renderDexContent();
    return;
  }
  dexError = "";
  try {
    await loadAllPokemonSpecies();
  } catch (error) {
    console.error("Could not load local Pokedex data.", error);
    dexError = "The local Pokedex data couldn't be loaded.";
  }
  if (activeView === "pokemon") renderGameHub(activeView, activePokemonTab, activeTrainerTab);
  else if (activeView === "maps") renderGameHub(activeView);
}

async function startWildEncounter() {
  const profile = getActiveProfile();
  const location = profile && LOCATIONS.find((item) => item.name === profile.currentMap);
  if (!profile || !location || encounterLoadingProfileId) return;
  const requestId = ++encounterRequestId;
  updateActiveProfile({
    mapExplorations: {
      ...(profile.mapExplorations || {}),
      [location.name]: (profile.mapExplorations?.[location.name] || 0) + 1
    }
  });
  wildEncounter = null;
  wildBattle = null;
  noPokemonFound = false;
  encounterLoadingProfileId = profile.id;
  renderGameHub("maps");
  let notice = "";
  try {
    if (Math.random() < NO_ENCOUNTER_CHANCE) {
      noPokemonFound = true;
      return;
    }
    const species = await loadAllPokemonSpecies();
    if (requestId !== encounterRequestId || activeProfileId !== profile.id) return;
    const generation = profile.unlockedGeneration;
    if (Math.random() < 0.015 && getPlayerLevel(profile) >= LEGENDARY_MYTHICAL_MIN_PLAYER_LEVEL) {
      const legendaryCandidates = species.filter((pokemon) => generationFor(pokemon.id) === generation);
      while (legendaryCandidates.length) {
        const candidateIndex = Math.floor(Math.random() * legendaryCandidates.length);
        const [candidate] = legendaryCandidates.splice(candidateIndex, 1);
        const details = await loadPokemonSpeciesDetails(candidate.id);
        if (requestId !== encounterRequestId || activeProfileId !== profile.id) return;
        if (!details.is_legendary && !details.is_mythical) continue;
        const previousStageId = details.evolves_from_species
          ? speciesIdFromURL(details.evolves_from_species.url)
          : null;
        if (previousStageId) continue;
        wildEncounter = {
          profileId: profile.id,
          id: candidate.id,
          slug: candidate.name,
          name: formatPokemonName(candidate.name),
          types: candidate.types,
          generation,
          level: 70 + Math.floor(Math.random() * 31),
          legendary: Boolean(details.is_legendary),
          mythical: Boolean(details.is_mythical),
          legendaryOrMythical: true,
          baseStage: true,
          shiny: Math.random() < 1 / SHINY_RATE,
          message: GameDatabase.legendaryLocations[candidate.id]
            ? `Special encounter: ${GameDatabase.legendaryLocations[candidate.id]}`
            : "Special legendary encounter"
        };
        return;
      }
    }
    const candidates = species.filter((pokemon) =>
      generationFor(pokemon.id) === generation && pokemon.types.some((type) => location.types.includes(type))
    );
    let pokemon = null;
    let pokemonSpecies = null;
    while (candidates.length && !pokemon) {
      const candidateIndex = Math.floor(Math.random() * candidates.length);
      const [candidate] = candidates.splice(candidateIndex, 1);
      const details = await loadPokemonSpeciesDetails(candidate.id);
      if (requestId !== encounterRequestId || activeProfileId !== profile.id) return;
      const legendaryOrMythical = details.is_legendary || details.is_mythical;
      if (legendaryOrMythical) continue;
      if (legendaryOrMythical && getPlayerLevel(profile) < LEGENDARY_MYTHICAL_MIN_PLAYER_LEVEL) continue;
      const previousStageId = details.evolves_from_species
        ? speciesIdFromURL(details.evolves_from_species.url)
        : null;
      if (details.evolves_from_species && !previousStageId) {
        throw new Error(`Invalid evolution metadata for Pokemon ${candidate.id}`);
      }
      if (previousStageId && generationFor(previousStageId) <= generation) continue;
      pokemon = candidate;
      pokemonSpecies = details;
    }
    if (!pokemon || !pokemonSpecies) {
      throw new Error(`No base-stage Pokemon found for generation ${generation}`);
    }
    const legendary = Boolean(pokemonSpecies.is_legendary);
    const mythical = Boolean(pokemonSpecies.is_mythical);
    const legendaryOrMythical = legendary || mythical;
    const level = legendaryOrMythical
      ? 70 + Math.floor(Math.random() * 31)
      : 8 + Math.floor(Math.random() * 8);
    wildEncounter = {
      profileId: profile.id,
      id: pokemon.id,
      slug: pokemon.name,
      name: formatPokemonName(pokemon.name),
      types: pokemon.types,
      generation,
      level,
      legendary,
      mythical,
      legendaryOrMythical,
      baseStage: true,
      shiny: Math.random() < 1 / SHINY_RATE,
      message: ""
    };
  } catch (error) {
    console.error("Could not load wild Pokemon.", error);
    notice = "Wild Pokemon couldn't be loaded. Check your internet connection and try again.";
  } finally {
    if (requestId === encounterRequestId) {
      encounterLoadingProfileId = "";
      if (activeProfileId === profile.id && activeView === "maps") renderGameHub("maps");
      if (notice) showNotice(notice);
    }
  }
}

function startWildBattle() {
  const profile = getActiveProfile();
  if (!profile || wildEncounter?.profileId !== profile.id || wildBattle?.status === "active") return;
  const ableTeamMember = ableTeamMembers(profile)[0];
  const playerPokemonIndex = ableTeamMember?.index ?? -1;
  const playerPokemon = profile.caught[playerPokemonIndex];
  if (!playerPokemon) {
    showNotice("Your team has no able Pokemon. Heal your team at the Pokemon Center before battling.");
    return;
  }
  const maxHp = Number.isFinite(playerPokemon.maxHp) ? Math.max(1, playerPokemon.maxHp) : 20;
  const hp = Number.isFinite(playerPokemon.hp) ? Math.min(maxHp, Math.max(1, playerPokemon.hp)) : maxHp;
  const opponentMaxHp = Math.max(24, wildEncounter.level * 4);
  wildBattle = {
    profileId: profile.id,
    status: "active",
    menu: "",
    turn: 1,
    player: { caughtIndex: playerPokemonIndex, name: playerPokemon.name, level: playerPokemon.level || 5, hp, maxHp },
    opponent: { name: wildEncounter.name, hp: opponentMaxHp, maxHp: opponentMaxHp },
    message: `Wild ${wildEncounter.name} appeared! What will ${playerPokemon.name} do?`
  };
  renderGameHub("maps");
}

async function performWildAttack(profile, selectedMoveName = "") {
  if (!wildBattle || wildBattle.profileId !== profile.id || wildBattle.status !== "active" ||
    wildEncounter?.profileId !== profile.id || wildBattle.resolvingTurn) return;
  const battle = wildBattle;
  battle.resolvingTurn = true;
  const activePokemon = profile.caught[battle.player.caughtIndex];
  const selectedMove = selectedMoveName && Array.isArray(activePokemon?.moves)
    ? activePokemon.moves.find((move) => (typeof move === "string" ? move : move?.name) === selectedMoveName)
    : null;
  let move = selectedMoveName
    ? (typeof selectedMove === "object" ? selectedMove : GameRules.basicMove)
    : GameRules.basicMove;
  if (typeof move === "string") move = { ...GameRules.basicMove, name: move };
  const pp = Number.isFinite(move.pp) ? move.pp : 20;
  if (pp <= 0) {
    showNotice(`${formatPokemonName(move.name)} has no PP remaining.`);
    return;
  }
  if (selectedMoveName && Array.isArray(activePokemon?.moves)) {
    const caught = profile.caught.map((pokemon, index) => index === battle.player.caughtIndex
      ? {
        ...pokemon,
        moves: pokemon.moves.map((candidate) => {
          const candidateName = typeof candidate === "string" ? candidate : candidate.name;
          if (candidateName !== selectedMoveName || typeof candidate === "string") return candidate;
          return { ...candidate, pp: Math.max(0, pp - 1) };
        })
      }
      : pokemon);
    updateActiveProfile({ caught });
  }
  const moveResult = resolveBattleMove(
    battle.player,
    battle.opponent,
    move,
    activePokemon?.id,
    wildEncounter.id
  );
  const playerDamage = moveResult.damage;
  await BattleAnimations.playAttack({
    move,
    result: moveResult,
    attackerSide: "player",
    targetSide: "opponent",
    nextHP: Math.max(0, battle.opponent.hp - playerDamage),
    maxHP: battle.opponent.maxHp
  });
  battle.opponent.hp = Math.max(0, battle.opponent.hp - playerDamage);
  if (battle.opponent.hp === 0) {
    await BattleAnimations.playFaint("opponent");
    battle.resolvingTurn = false;
    battle.status = "won";
    battle.message = `${battle.player.name} defeated wild ${battle.opponent.name}${moveResult.critical ? " with a critical hit" : ""}! You can try to catch it now.`;
    const rewards = battleExperience(wildEncounter.level, "wild");
    const caught = profile.caught.map((pokemon, index) => {
      if (index !== battle.player.caughtIndex) return pokemon;
      const awarded = awardPokemonExperience({ ...pokemon, hp: battle.player.hp }, rewards.pokemon);
      battle.player.leveledUp = awarded.leveledUp;
      return awarded.pokemon;
    });
    updateActiveProfile({
      caught,
      battlesWon: (profile.battlesWon || 0) + 1,
      wildBattlesWon: (profile.wildBattlesWon || 0) + 1,
      ...playerExperienceChange(profile, rewards.player)
    });
    renderGameHub("maps");
    if (battle.player.leveledUp) showNotice(`${battle.player.name} gained experience and reached Level ${caught[battle.player.caughtIndex].level}!`, true);
    return;
  }
  const opponentResult = resolveBattleMove(
    battle.opponent,
    battle.player,
    { ...GameRules.counterMove, type: wildEncounter.types[0] || "normal" },
    wildEncounter.id,
    activePokemon?.id
  );
  const opponentDamage = opponentResult.damage;
  await BattleAnimations.playAttack({
    move: { ...GameRules.counterMove, type: wildEncounter.types[0] || "normal" },
    result: opponentResult,
    attackerSide: "opponent",
    targetSide: "player",
    nextHP: Math.max(0, battle.player.hp - opponentDamage),
    maxHP: battle.player.maxHp
  });
  battle.player.hp = Math.max(0, battle.player.hp - opponentDamage);
  const caught = profile.caught.map((pokemon, index) =>
    index === battle.player.caughtIndex ? { ...pokemon, hp: battle.player.hp } : pokemon
  );
  updateActiveProfile({ caught });
  battle.menu = "";
  if (battle.player.hp === 0) {
    await BattleAnimations.playFaint("player");
    battle.resolvingTurn = false;
    const hasAvailablePokemon = ableTeamMembers(profile, caught, battle.player.caughtIndex).length > 0;
    if (hasAvailablePokemon) {
      battle.status = "switch";
      battle.message = `${battle.player.name} fainted! Choose another Pokemon from your team.`;
    } else {
      battle.status = "lost";
      battle.message = `All of your team Pokemon have fainted. Heal at the Pokemon Center before trying again.`;
      updateActiveProfile({
        battlesLost: (profile.battlesLost || 0) + 1,
        wildBattlesLost: (profile.wildBattlesLost || 0) + 1
      });
    }
  } else {
    const playerText = moveResult.hit
      ? `${battle.player.name} dealt ${playerDamage} damage${moveResult.critical ? " (critical hit)" : ""}.`
      : `${battle.player.name}'s attack missed.`;
    const opponentText = opponentResult.hit
      ? `Wild ${battle.opponent.name} countered with ${opponentDamage} damage${opponentResult.critical ? " (critical hit)" : ""}!`
      : `Wild ${battle.opponent.name}'s counter missed!`;
    battle.message = `${playerText} ${opponentText}`;
  }
  battle.turn += 1;
  battle.resolvingTurn = false;
  renderGameHub("maps");
}

async function loadPokemonDetails(id) {
  const requestId = ++dexDetailRequestId;
  dexDetails = null;
  dexError = "";
  renderDexContent();
  try {
    const [pokemonResponse, speciesResponse] = await Promise.all([
      fetch(`${POKEMON_API}/pokemon/${id}`),
      fetch(`${POKEMON_API}/pokemon-species/${id}`)
    ]);
    if (!pokemonResponse.ok || !speciesResponse.ok) throw new Error("Pokemon details request failed.");
    const [pokemon, species] = await Promise.all([pokemonResponse.json(), speciesResponse.json()]);
    if (requestId === dexDetailRequestId && dexSelected === id) dexDetails = { pokemon, species };
  } catch (error) {
    console.error("Could not load Pokemon details.", error);
    if (requestId === dexDetailRequestId && dexSelected === id) dexError = "Pokemon details couldn't be loaded.";
  }
  if (activeView === "pokemon" && activePokemonTab === "pokedex" && dexSelected === id) renderDexContent();
}

async function loadMoveDetails(moveName) {
  const key = slugPokemonName(moveName);
  if (!moveDetailsCache.has(key)) {
    moveDetailsCache.set(key, fetch(`${POKEMON_API}/move/${encodeURIComponent(key)}`)
      .then((response) => {
        if (!response.ok) throw new Error(`Move data request failed with status ${response.status}`);
        return response.json();
      })
      .then((move) => ({
        name: move.name,
        power: Number.isFinite(move.power) ? move.power : 0,
        accuracy: Number.isFinite(move.accuracy) ? move.accuracy : null,
        type: move.type?.name || "normal",
        category: move.damage_class?.name || "status",
        pp: Number.isFinite(move.pp) ? move.pp : 0
      }))
      .catch((error) => {
        moveDetailsCache.delete(key);
        throw error;
      }));
  }
  return moveDetailsCache.get(key);
}

async function loadBattleMoves(pokemonId, level) {
  const id = Number(pokemonId);
  if (!Number.isInteger(id) || id < 1 || id > MAX_POKEMON_ID) throw new Error("This Pokémon has no valid Pokédex number.");
  if (!pokemonMoveCache.has(id)) {
    pokemonMoveCache.set(id, fetch(`${POKEMON_API}/pokemon/${id}`)
      .then((response) => {
        if (!response.ok) throw new Error(`Pokémon move request failed with status ${response.status}`);
        return response.json();
      })
      .then((pokemon) => pokemon.moves.flatMap(({ move, version_group_details }) => {
        const learnLevels = version_group_details
          .filter((entry) => entry.move_learn_method?.name === "level-up")
          .map((entry) => entry.level_learned_at)
          .filter((learnLevel) => Number.isInteger(learnLevel) && learnLevel >= 0);
        return learnLevels.length ? [{ name: move.name, level: Math.min(...learnLevels) }] : [];
      }))
      .catch((error) => {
        pokemonMoveCache.delete(id);
        throw error;
      }));
  }
  const learned = await pokemonMoveCache.get(id);
  const names = learned.filter((move) => move.level <= level)
    .sort((a, b) => a.level - b.level)
    .map((move) => move.name);
  const uniqueNames = [...new Set(names)].slice(-4);
  if (!uniqueNames.length) throw new Error(`No level-up moves are recorded for this Pokémon at Level ${level}.`);
  let pokemonTypes = [];
  try {
    const pokemonResponse = await fetch(`${POKEMON_API}/pokemon/${id}`);
    if (pokemonResponse.ok) {
      const pokemon = await pokemonResponse.json();
      pokemonTypes = pokemon.types.map((entry) => entry.type.name);
    }
  } catch {
    pokemonTypes = dexEntries?.find((entry) => entry.id === id)?.types || [];
  }
  const moveDetails = await Promise.all(uniqueNames.map(loadMoveDetails));
  const availableMoves = moveDetails
    .filter((move) => GameDatabase.isAttackingMove({
      name: move.name,
      power: move.power,
      type: move.type,
      category: move.category
    }))
    .sort((a, b) => {
      const aStab = pokemonTypes.includes(a.type) ? 1 : 0;
      const bStab = pokemonTypes.includes(b.type) ? 1 : 0;
      return bStab - aStab;
    })
    .slice(0, 4);
  const validMoves = availableMoves.length ? availableMoves : [{
    ...GameRules.basicMove,
    category: "physical",
    type: "normal",
    pp: 20,
    maxPp: 20
  }];
  return validMoves.slice(0, 4).map((move) => ({
    ...move,
    pp: Number.isFinite(move.pp) ? move.pp : 20,
    maxPp: Number.isFinite(move.pp) ? move.pp : 20
  }));
}

async function loadAvailableLevelUpMoves(pokemonId, level) {
  const id = Number(pokemonId);
  if (!Number.isInteger(id) || id < 1 || id > MAX_POKEMON_ID) {
    throw new Error("This Pokémon has no valid Pokédex number.");
  }
  if (!pokemonMoveCache.has(id)) {
    pokemonMoveCache.set(id, fetch(`${POKEMON_API}/pokemon/${id}`)
      .then((response) => {
        if (!response.ok) throw new Error(`Pokémon move request failed with status ${response.status}`);
        return response.json();
      })
      .then((pokemon) => pokemon.moves.flatMap(({ move, version_group_details }) => {
        const learnLevels = version_group_details
          .filter((entry) => entry.move_learn_method?.name === "level-up")
          .map((entry) => entry.level_learned_at)
          .filter((learnLevel) => Number.isInteger(learnLevel) && learnLevel >= 0);
        return learnLevels.length ? [{ name: move.name, level: Math.min(...learnLevels) }] : [];
      }))
      .catch((error) => {
        pokemonMoveCache.delete(id);
        throw error;
      }));
  }

  const learnedNames = [...new Set((await pokemonMoveCache.get(id))
    .filter((move) => move.level <= level)
    .sort((a, b) => a.level - b.level)
    .map((move) => move.name))];
  if (!learnedNames.length) return [];
  const types = dexEntries?.find((entry) => entry.id === id)?.types || [];
  const moves = [];
  for (let offset = 0; offset < learnedNames.length; offset += 8) {
    const batch = await Promise.all(learnedNames.slice(offset, offset + 8).map(loadMoveDetails));
    moves.push(...batch.filter((move) => GameDatabase.isAttackingMove(move)));
  }
  return moves.sort((a, b) => Number(types.includes(b.type)) - Number(types.includes(a.type)))
    .map((move) => ({ ...move, maxPp: move.pp, pp: move.pp }));
}

async function loadMoveEditorOptions(profile, caughtIndex) {
  const pokemon = profile.caught[caughtIndex];
  if (!pokemon) throw new Error("This Pokémon is no longer in the collection.");
  const availableMoves = await loadAvailableLevelUpMoves(pokemon.id, pokemon.level);
  const currentMoves = [];
  for (const move of Array.isArray(pokemon.moves) ? pokemon.moves.slice(0, 4) : []) {
    const name = typeof move === "string" ? move : move?.name;
    if (typeof name !== "string" || !name) continue;
    let details = availableMoves.find((available) => available.name === name);
    if (!details) {
      details = typeof move === "object" && Number.isFinite(move.power)
        ? move
        : await loadMoveDetails(name);
      if (!GameDatabase.isAttackingMove(details)) continue;
    }
    const maxPp = Number.isFinite(move?.maxPp) ? move.maxPp
      : Number.isFinite(details.maxPp) ? details.maxPp
        : Number.isFinite(details.pp) ? details.pp : 20;
    const normalized = {
      ...details,
      maxPp,
      pp: Number.isFinite(move?.pp) ? move.pp : maxPp
    };
    currentMoves.push(normalized);
    if (!availableMoves.some((available) => available.name === name)) availableMoves.push(normalized);
  }
  return {
    availableMoves,
    currentMoves,
    selectedMoves: currentMoves.map((move) => move.name)
  };
}

async function loadMovesIntoBattle(profile, battle, kind) {
  const isWildBattle = kind === "wild";
  const getBattle = () => isWildBattle ? wildBattle : trainerBattle;
  const currentBattle = getBattle();
  const pokemon = profile.caught[battle.player.caughtIndex];
  if (!pokemon?.id || currentBattle !== battle || battle.status !== "active" || battle.resolvingTurn) return;

  battle.movesLoading = true;
  battle.movesError = false;
  renderGameHub(isWildBattle ? "maps" : "battles");
  try {
    const storedMoves = Array.isArray(pokemon.moves) ? pokemon.moves.slice(0, 4) : [];
    const moves = storedMoves.length
      ? (await Promise.all(storedMoves.map(async (move) => {
        const name = typeof move === "string" ? move : move?.name;
        if (typeof name !== "string" || !name) return null;
        const details = typeof move === "object" && Number.isFinite(move.power) &&
          typeof move.category === "string" && typeof move.type === "string"
          ? move
          : await loadMoveDetails(name);
        if (!GameDatabase.isAttackingMove(details)) return null;
        const maxPp = Number.isFinite(move?.maxPp) ? move.maxPp
          : Number.isFinite(details.pp) ? details.pp : 20;
        return {
          ...details,
          maxPp,
          pp: Number.isFinite(move?.pp) ? move.pp : maxPp
        };
      }))).filter(Boolean)
      : [];
    const availableMoves = moves.length ? moves : await loadBattleMoves(pokemon.id, pokemon.level);
    if (getBattle() !== battle || activeProfileId !== profile.id) return;
    const latestProfile = getActiveProfile();
    if (!latestProfile) return;
    const caught = latestProfile.caught.map((member, index) =>
      index === battle.player.caughtIndex ? { ...member, moves: availableMoves } : member
    );
    battle.movesLoading = false;
    updateActiveProfile({ caught });
    renderGameHub(isWildBattle ? "maps" : "battles");
  } catch (error) {
    console.error(`Could not load ${kind} battle moves.`, error);
    if (getBattle() !== battle || activeProfileId !== profile.id) return;
    battle.movesLoading = false;
    battle.movesError = true;
    renderGameHub(isWildBattle ? "maps" : "battles");
  }
}

function renderDexContent() {
  const results = screen.querySelector("#dex-results");
  if (results) results.innerHTML = renderDexResults();
}

function renderShopPanel(profile, premium = false) {
  if (premium) return `<section class="panel shop-panel">
    <div class="shop-heading"><div><span class="eyebrow">Coin redemption</span><h2>Super Poké Mart</h2></div><span class="coin-balance">🪙 ${profile.coins.toLocaleString()} coins</span></div>
    <p>Coin packages require a configured and verified redemption provider. No payment provider is configured, so these packages are unavailable.</p>
    <div class="coin-package-grid">${COIN_PACKAGES.map((pack) => `<article class="coin-package-card">
      <span class="game-card-icon" aria-hidden="true">🪙</span><h3>${pack.name}</h3>
      <strong>${pack.coins.toLocaleString()} coins</strong><p>Price: Not configured</p>
      <button class="secondary-button" type="button" disabled title="No payment or redemption provider is configured">Unavailable</button>
    </article>`).join("")}</div>
  </section>`;
  const items = SHOP_CATALOG_IDS.map((id) => SHOP_ITEMS.find((item) => item.id === id)).filter(Boolean);
  return `<section class="panel shop-panel">
    <div class="shop-heading"><div><span class="eyebrow">Everyday supplies</span><h2>Poké Mart</h2></div><span class="coin-balance">🪙 ${profile.coins.toLocaleString()} coins</span></div>
    <div class="shop-economy-summary">
      <span>Total earned: ${Number(profile.totalCoinsEarned || 0).toLocaleString()}</span>
      <span>Total spent: ${Number(profile.totalCoinsSpent || 0).toLocaleString()}</span>
      <button class="text-button" data-action="trainer-tab" data-tab="bag">Open Bag</button>
    </div>
    <div class="shop-item-list">${items.map((item, index) => `<article class="shop-item">
      <span class="shop-item-icon">${renderItemIcon(item)}</span>
      <div class="shop-item-copy"><strong>${escapeHTML(item.name)}</strong><span>${escapeHTML(SHOP_ITEM_DESCRIPTIONS[item.id] || "An item for your adventure.")}</span><small>${escapeHTML(itemEffectSummary(item))} · Owned: ${profile.inventory[item.id] || 0}</small></div>
      <div class="shop-item-actions"><label>Qty <input class="quantity-input" type="number" min="1" max="99" value="1" data-quantity-for="${item.id}" aria-label="Quantity of ${escapeHTML(item.name)}"></label><span>${item.price.toLocaleString()} coins each</span><button class="secondary-button" data-action="buy-item" data-item="${item.id}" data-offer="${index}"${profile.coins < item.price ? " disabled" : ""}>Buy</button></div>
    </article>`).join("")}</div>
    ${profile.coinTransactions?.length ? `<details class="transaction-history"><summary>Transaction history (${profile.coinTransactions.length})</summary><ol>${profile.coinTransactions.slice(-20).reverse().map((entry) => `<li><span>${escapeHTML(entry.reason)}</span><strong class="${entry.amount < 0 ? "spent" : "earned"}">${entry.amount > 0 ? "+" : ""}${entry.amount.toLocaleString()}</strong><time>${escapeHTML(new Date(entry.timestamp).toLocaleString())}</time></li>`).join("")}</ol></details>` : `<p class="helper-text">Your coin transactions will appear here.</p>`}
  </section>`;
}

function renderBagPanel(profile) {
  const pendingItem = SHOP_ITEMS.find((item) => item.id === pendingHealingItemId && item.category === "healing");
  const healingTargets = pendingItem ? profile.caught.flatMap((pokemon, index) =>
    profile.team.includes(pokemon.name) && canUseHealingItem(pendingItem, pokemon) ? [{ pokemon, index }] : []
  ) : [];
  const renderGroup = (definitions, category) => {
    const items = definitions.map((definition) => {
      const item = SHOP_ITEMS.find((entry) => entry.id === definition.id);
      return item ? { ...item, name: definition.name, description: definition.description } : null;
    }).filter(Boolean);
    return `<section class="bag-category"><h3>${category}</h3><div class="shop-item-list">${items.map((item) => `<article class="shop-item">
      <span class="shop-item-icon">${renderItemIcon(item)}</span>
      <div class="shop-item-copy"><strong>${escapeHTML(item.name)}</strong><span>${escapeHTML(item.description || itemEffectSummary(item))}</span></div>
      <strong class="item-quantity">× ${profile.inventory[item.id] || 0}</strong>${item.category === "healing" ? `<button class="secondary-button" data-action="use-healing-item" data-item="${item.id}"${profile.inventory[item.id] && profile.caught.some((pokemon) => profile.team.includes(pokemon.name) && canUseHealingItem(item, pokemon)) ? "" : " disabled"}>Use</button>` : ""}
    </article>`).join("")}</div></section>`;
  };
  return `<section class="panel shop-panel">
    <div class="shop-heading"><div><span class="eyebrow">Your supplies</span><h2>Bag</h2></div><span class="coin-balance">🪙 ${profile.coins} coins</span></div>
    ${pendingItem ? `<section class="bag-target-picker"><h3>Choose a Pokémon for ${escapeHTML(pendingItem.name)}</h3>${healingTargets.map(({ pokemon, index }) => `<button class="battle-menu-item" data-action="use-bag-healing-target" data-index="${index}" data-item="${pendingItem.id}">${escapeHTML(pokemon.name)} <span>Lv. ${pokemon.level}</span>${renderHealthMeter(pokemon.hp, pokemon.maxHp)}</button>`).join("") || `<p class="helper-text">No Pokémon in your team can use this item right now.</p>`}<button class="secondary-button" data-action="cancel-bag-healing">Cancel</button></section>` : ""}
    ${renderGroup(GameReferenceData.items.healing, "Healing items")}
    ${renderGroup(GameReferenceData.items.pokeballs, "Poké Balls")}
  </section>`;
}

function renderTrainerPanel(profile) {
  const tabs = [
    { id: "mart", label: "Poke Mart" },
    { id: "supermart", label: "Super Pokemart" },
    { id: "profile", label: "My Profile" },
    { id: "statistics", label: "Statistics" }
  ];
  let content;
  if (activeTrainerTab === "profile") {
    const expThreshold = playerExpToNextLevel(getPlayerLevel(profile));
    const expPercent = Math.min(100, Math.round((profile.playerExp / expThreshold) * 100));
    const activeTeam = profile.team.map((name) => profile.caught.find((pokemon) => pokemon.name === name)).filter(Boolean);
    content = `<form class="panel trainer-profile-panel" id="trainer-profile-form">
      <div class="profile-summary"><span class="trainer-avatar">${escapeHTML(profile.avatar || "♙")}</span><div><span class="eyebrow">Trainer profile</span><h2>${escapeHTML(profile.name)}</h2><span>Trainer ID · ${escapeHTML(profile.id.slice(-6).toUpperCase())}</span></div></div>
      <label class="form-label" for="profile-name">Trainer name</label>
      <input class="text-input" id="profile-name" name="name" maxlength="24" value="${escapeHTML(profile.name)}" required>
      <label class="form-label" for="profile-avatar">Avatar</label>
      <select class="language-select" id="profile-avatar" name="avatar">${["♙", "🧢", "🎒", "🧭", "🏅"].map((avatar) => `<option value="${avatar}"${(profile.avatar || "♙") === avatar ? " selected" : ""}>${avatar}</option>`).join("")}</select>
      <div class="profile-level">
        <div><strong>Level ${getPlayerLevel(profile)}</strong><span>${profile.playerExp} / ${expThreshold} EXP</span></div>
        <div class="progress-track"><i style="width:${expPercent}%"></i></div>
      </div>
      <div class="stats-grid">
        <div class="stat-card"><strong>🪙 ${profile.coins.toLocaleString()}</strong><span>Available coins</span></div>
        <div class="stat-card"><strong>${Number(profile.totalCoinsEarned || 0).toLocaleString()}</strong><span>Total earned</span></div>
        <div class="stat-card"><strong>${Number(profile.totalCoinsSpent || 0).toLocaleString()}</strong><span>Total spent</span></div>
      </div>
      <h3>Active Pokémon team</h3><div class="profile-team-preview">${activeTeam.map((pokemon) => `<div><img src="${pokemon.id ? `pokedex-data/images/generation-${generationFor(pokemon.id)}/${String(pokemon.id).padStart(4, "0")}-${slugPokemonName(pokemon.name)}.png` : "icons/pokeball-classic-64.png"}" alt=""><section><span>${escapeHTML(pokemon.name)} · Lv. ${pokemon.level}</span>${renderHealthMeter(pokemon.hp, pokemon.maxHp)}</section></div>`).join("")}</div>
      <p class="helper-text">Badges earned: ${Object.values(profile.gymBadges).reduce((sum, badges) => sum + badges.length, 0)}</p>
      <button class="primary-button" type="submit">Save profile</button>
    </form>`;
  } else if (activeTrainerTab === "statistics") {
    const wins = profile.battlesWon || 0;
    const losses = profile.battlesLost || 0;
    const totalBattles = wins + losses;
    const winRate = totalBattles ? Math.round((wins / totalBattles) * 100) : 0;
    const uniqueCaught = new Set(profile.caught.map((pokemon) => pokemon.id || slugPokemonName(pokemon.name)));
    const highestLevelPokemon = [...profile.caught].sort((a, b) => b.level - a.level)[0];
    content = `<div class="stats-grid">
      <div class="stat-card"><strong>${getPlayerLevel(profile)}</strong><span>Player level</span></div>
      <div class="stat-card"><strong>${profile.playerExp} / ${playerExpToNextLevel(getPlayerLevel(profile))}</strong><span>Player EXP</span></div>
      <div class="stat-card"><strong>${profile.caught.length}</strong><span>Total Pokémon collected</span></div>
      <div class="stat-card"><strong>${uniqueCaught.size}</strong><span>Unique Pokémon collected</span></div>
      <div class="stat-card"><strong>${profile.team.length}/6</strong><span>Team size</span></div>
      <div class="stat-card"><strong>${profile.visitedMaps.length}</strong><span>Maps visited</span></div>
      <div class="stat-card"><strong>${wins}</strong><span>Wins</span></div>
      <div class="stat-card"><strong>${losses}</strong><span>Losses</span></div>
      <div class="stat-card"><strong>${winRate}%</strong><span>Win percentage</span></div>
      <div class="stat-card"><strong>${Object.values(profile.gymBadges).reduce((sum, badges) => sum + badges.length, 0)}</strong><span>Gym wins</span></div>
      <div class="stat-card"><strong>${profile.trainerWins || 0}</strong><span>Trainer wins</span></div>
      <div class="stat-card"><strong>${(profile.wildBattlesWon || 0) + (profile.wildBattlesLost || 0)}</strong><span>Wild Pokémon battles</span></div>
      <div class="stat-card"><strong>${profile.pokemonEvolutions || 0}</strong><span>Pokémon evolutions</span></div>
      <div class="stat-card"><strong>${Number(profile.totalCoinsEarned || 0).toLocaleString()}</strong><span>Total coins earned</span></div>
      <div class="stat-card"><strong>${Number(profile.totalCoinsSpent || 0).toLocaleString()}</strong><span>Total coins spent</span></div>
      <div class="stat-card"><strong>${highestLevelPokemon ? `${escapeHTML(highestLevelPokemon.name)} · Lv. ${highestLevelPokemon.level}` : "—"}</strong><span>Highest-level Pokémon</span></div>
    </div>`;
  } else if (activeTrainerTab === "mart") {
    content = renderShopPanel(profile);
  } else if (activeTrainerTab === "supermart") {
    content = renderShopPanel(profile, true);
  } else if (activeTrainerTab === "bag") {
    content = renderBagPanel(profile);
  } else {
    const title = tabs.find((tab) => tab.id === activeTrainerTab)?.label || "Shop";
    content = `<div class="panel shop-panel"><span class="game-card-icon" aria-hidden="true">🛍️</span><h2>${title}</h2><p>Shop inventory, currency, and trading aren't available yet.</p></div>`;
  }
  return `${activeTrainerTab === "bag" ? `<button class="text-button" data-action="trainer-tab" data-tab="mart">← Back to Poké Mart</button>` : ""}${content}`;
}

function currentMainSection() {
  if (activeView === "maps") return "maps";
  if (activeView === "gyms" || activeView === "battles") return "battle";
  if (activeView === "pokemon" || activeView === "center") return "pokemon";
  if (activeView === "trainer") return "trainer";
  return "";
}

function renderMainNavigation(profile) {
  const section = currentMainSection();
  const navigation = [
    { id: "maps", icon: "🗺️", label: "Maps" },
    { id: "battle", icon: "⚔️", label: "Battle" },
    { id: "pokemon", icon: "🔴", label: "Pokémons" },
    { id: "trainer", icon: "🧢", label: "Trainer" }
  ];
  if (activeView === "gyms") {
    navigation[1] = { ...navigation[1], icon: "🛡️" };
    navigation[2] = { ...navigation[2], icon: '<img class="main-nav-pokeball-icon" src="icons/pokeball-classic-64.png" alt="">' };
    navigation.push({ id: "gym-settings", icon: "⚙️", label: "Settings", action: "settings" });
  }
  let submenu = "";
  if (section === "maps") {
    submenu = LOCATIONS.map((location, index) => `<button class="main-subnav-button${profile.currentMap === location.name ? " active" : ""}" data-action="choose-map" data-map="${escapeHTML(location.name)}" title="Enter ${["Forest", "Fire", "Mansion", "Factory", "Ice", "Cave"][index]}"><span>${location.icon}</span>${["Forest", "Fire", "Mansion", "Factory", "Ice", "Cave"][index]}</button>`).join("");
  } else if (section === "battle") {
    submenu = [
      ["gyms", "🏆", "Gyms"],
      ["trainers", "⚔️", "Trainers"]
    ].map(([id, icon, label]) => `<button class="main-subnav-button${battleTab === id ? " active" : ""}" data-action="battle-tab" data-tab="${id}"><span>${icon}</span>${label}</button>`).join("");
  } else if (section === "pokemon") {
    submenu = [
      ["owned", "📦", "My Pokémon"],
      ["team", "👥", "My Team Pokémon"],
      ["pokedex", "📖", "Pokédex"],
      ["tier", "🏅", "Tier List"],
      ["center", "✚", "Pokémon Center"]
    ].map(([id, icon, label]) => `<button class="main-subnav-button${(id === "center" ? activeView === "center" : activeView === "pokemon" && activePokemonTab === id) ? " active" : ""}" data-action="${id === "center" ? "navigate-view" : "pokemon-tab"}" data-${id === "center" ? "view" : "tab"}="${id === "center" ? "center" : id}"><span>${icon}</span>${label}</button>`).join("");
  } else if (section === "trainer") {
    submenu = [
      ["mart", "🛍️", "Poké Mart"],
      ["supermart", "💰", "Super Poké Mart"],
      ["profile", "🧑", "My Profile"],
      ["statistics", "📊", "Statistics"]
    ].map(([id, icon, label]) => `<button class="main-subnav-button${activeTrainerTab === id ? " active" : ""}" data-action="trainer-tab" data-tab="${id}"><span>${icon}</span>${label}</button>`).join("");
  }
  return `<div class="game-navigation">
    <nav class="main-navigation" aria-label="Main game navigation">
      ${navigation.map(({ id, icon, label, action }) => `<button class="main-nav-button${section === id ? " active" : ""}" data-action="${action || "navigate-section"}"${action ? "" : ` data-section="${id}"`} title="${label}" aria-current="${section === id ? "page" : "false"}"><span class="main-nav-icon" aria-hidden="true">${icon}</span><span>${label}</span></button>`).join("")}
    </nav>
    ${submenu ? `<nav class="main-subnavigation main-subnavigation-${section}" aria-label="${navigation.find((item) => item.id === section)?.label} sections">${submenu}</nav>` : ""}
  </div>`;
}

function renderGameHub(view = activeView, pokemonTab = activePokemonTab, trainerTab = activeTrainerTab) {
  const profile = getActiveProfile();
  if (!profile) {
    activeProfileId = "";
    renderHome();
    return;
  }
  activeView = view;
  activePokemonTab = pokemonTab;
  activeTrainerTab = trainerTab;
  const headings = {
    dashboard: "Adventure",
    maps: "Maps",
    battles: "Battle",
    gyms: "Gyms",
    pokemon: "Pokemon",
    center: "Pokemon Center",
    trainer: "Trainer"
  };
  screen.innerHTML = `<div class="hub-layout view-${activeView}">
    ${renderMainNavigation(profile)}
    <section class="hub-main">
      <header class="hub-heading"><div><span class="eyebrow">Your adventure</span><h1>${headings[activeView]}</h1></div><div class="hub-heading-stats"><span class="stat-chip">📍 ${escapeHTML(profile.currentMap)}</span><span class="stat-chip">🪙 ${profile.coins} coins</span></div></header>
      <div id="hub-content">${renderHubContent(profile)}</div>
    </section>
  </div>`;
  if (activeView === "gyms") {
    screen.querySelector(".gym-generation-button.selected")?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  if (activeView === "gyms") hydrateGymRosters();
  if ((activeView === "pokemon" || activeView === "maps") && !dexEntries && !dexError) loadPokedex();
}

async function hydrateGymRosters() {
  const cards = screen.querySelectorAll("[data-gym-card]");
  await Promise.all([...cards].map(async (card) => {
    const generation = Number(card.dataset.generation);
    const challengeIndex = Number(card.dataset.challengeIndex);
    const rosterElement = card.querySelector(".gym-roster");
    if (!rosterElement) return;
    let roster;
    try {
      roster = await loadGymRoster(generation, challengeIndex);
    } catch (error) {
      console.error("Could not load original trainer team.", error);
      rosterElement.innerHTML = '<span class="gym-stat-unavailable">Trainer team data is unavailable.</span>';
      return;
    }
    rosterElement.innerHTML = roster.map((pokemon) => {
      if (!pokemon.stats) return `<div class="gym-pokemon"><strong>${escapeHTML(pokemon.name)}</strong><span class="gym-stat-unavailable">Stats unavailable</span></div>`;
      const stats = pokemon.stats;
      return `<div class="gym-pokemon">
        <div class="gym-pokemon-heading">${pokemon.image ? `<img src="${escapeHTML(pokemon.image)}" alt="${escapeHTML(pokemon.name)}" loading="lazy">` : ""}<strong>${escapeHTML(pokemon.name)}${pokemon.isAce ? " ★" : ""}</strong><span>${pokemon.types.map((type) => escapeHTML(type)).join(" / ")} · Lv. ${pokemon.level}</span></div>
        ${pokemon.id ? `<button class="secondary-button pokemon-info-button" data-action="pokemon-info" data-id="${pokemon.id}" aria-label="Information about ${escapeHTML(pokemon.name)}">ⓘ Info</button>` : ""}
        <div class="gym-stats"><span>HP ${stats.hp}</span><span>Atk ${stats.attack}</span><span>Def ${stats.defense}</span><span>SpA ${stats.spAtk}</span><span>SpD ${stats.spDef}</span><span>Spe ${stats.speed}</span></div>
      </div>`;
    }).join("");
  }));
}

function openProfile(profile) {
  moveEditor = null;
  activeProfileId = profile.id;
  activeView = "dashboard";
  activePokemonTab = "owned";
  activeTrainerTab = "profile";
  selectedGymGeneration = profile.unlockedGeneration || 1;
  gymPreview = null;
  selectedTrainerTier = null;
  trainerPreview = null;
  trainerBattle = null;
  battleTab = "menu";
  pendingEvolution = null;
  wildEncounter = null;
  wildBattle = null;
  noPokemonFound = false;
  selectedMapDetails = false;
  encounterRequestId += 1;
  encounterLoadingProfileId = "";
  renderGameHub();
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  if (target.dataset.action === "close-pokemon-info") {
    pokemonInfoId = null;
    document.querySelector(".pokemon-info-overlay")?.remove();
  } else if (target.dataset.action === "pokemon-info") {
    openPokemonInfo(target.dataset.id);
  }
});

screen.addEventListener("click", async (event) => {
  const target = event.target.closest("[data-action], [data-starter]");
  if (!target) return;

  if (target.dataset.starter) {
    selectedStarter = target.dataset.starter;
    screen.querySelectorAll(".starter-card").forEach((card) => {
      const selected = card.dataset.starter === selectedStarter;
      card.classList.toggle("selected", selected);
      card.setAttribute("aria-pressed", String(selected));
    });
    const submit = screen.querySelector("#start-game");
    submit.disabled = false;
    submit.textContent = `Start with ${selectedStarter}`;
    return;
  }

  switch (target.dataset.action) {
    case "select-gym-generation": {
      const generation = Number(target.dataset.generation);
      if (Number.isInteger(generation) && generation >= 1 && generation <= 9) {
        selectedGymGeneration = generation;
        gymPreview = null;
        renderGameHub("gyms");
      }
      break;
    }
    case "cancel-gym-preview":
      gymPreview = null;
      renderGameHub("gyms");
      break;
    case "select-battle-category":
      if (target.dataset.category === "gyms") {
        battleTab = "gyms";
        selectedTrainerTier = null;
        trainerPreview = null;
        renderGameHub("gyms");
      } else if (target.dataset.category === "trainers") {
        battleTab = "trainers";
        selectedTrainerTier = null;
        trainerPreview = null;
        renderGameHub("battles");
      }
      break;
    case "select-trainer-tier": {
      const tier = Number(target.dataset.tier);
      if (TRAINER_CATEGORIES.some((category) => category.tier === tier)) {
        selectedTrainerTier = tier;
        trainerPreview = null;
        renderGameHub("battles");
      }
      break;
    }
    case "select-trainer": {
      const profile = getActiveProfile();
      const tier = Number(target.dataset.tier);
      const trainerIndex = Number(target.dataset.trainerIndex);
      const category = TRAINER_CATEGORIES.find((entry) => entry.tier === tier);
      if (!profile || !category || selectedTrainerTier !== tier ||
        !Number.isInteger(trainerIndex) || !category.trainers[trainerIndex]) break;
      try {
        const species = await loadAllPokemonSpecies();
        if (activeProfileId !== profile.id || selectedTrainerTier !== tier) break;
        const roster = createTrainerRoster(species, tier, trainerIndex);
        trainerPreview = {
          profileId: profile.id,
          tier,
          trainerIndex,
          name: category.trainers[trainerIndex],
          roster
        };
        renderGameHub("battles");
      } catch (error) {
        console.error("Could not prepare Trainer Pokémon.", error);
        showNotice("Trainer Pokémon data couldn't be loaded. Please try again.");
      }
      break;
    }
    case "back-to-trainer-categories":
      selectedTrainerTier = null;
      trainerPreview = null;
      renderGameHub("battles");
      break;
    case "back-to-trainer-list":
      trainerPreview = null;
      renderGameHub("battles");
      break;
    case "select-gym-configuration": {
      const profile = getActiveProfile();
      const configurationIndex = Number(target.dataset.configuration);
      if (!profile || !gymPreview || gymPreview.profileId !== profile.id ||
        !Number.isInteger(configurationIndex) || !gymPreview.leader.configurations?.[configurationIndex]) break;
      try {
        const roster = await loadGymRoster(gymPreview.generation, gymPreview.challengeIndex, configurationIndex);
        if (gymPreview?.profileId !== profile.id) break;
        gymPreview = { ...gymPreview, configurationIndex, roster };
        renderGameHub("gyms");
      } catch (error) {
        console.error("Could not load Gym version configuration.", error);
        showNotice("This version-specific Gym team couldn't be loaded.");
      }
      break;
    }
    case "home": renderHome(); break;
    case "new": renderNewGame(); break;
    case "load": renderProfiles("load"); break;
    case "users": renderProfiles("users"); break;
    case "settings": renderSettings(); break;
    case "sync": renderSync(); break;
    case "about": renderAbout(); break;
    case "open-profile": {
      const profile = getProfiles().find((item) => item.id === target.dataset.id);
      if (profile) openProfile(profile);
      break;
    }
    case "navigate-view":
      if (target.dataset.view === "gyms") battleTab = "gyms";
      if (target.dataset.view === "battles") battleTab = "menu";
      renderGameHub(target.dataset.view);
      break;
    case "navigate-section": {
      const section = target.dataset.section;
      if (section === "maps") {
        selectedMapDetails = false;
        renderGameHub("maps");
      } else if (section === "battle") {
        battleTab = "menu";
        renderGameHub("battles");
      } else if (section === "pokemon") {
        activePokemonTab = "owned";
        ownedPokemonDetailsIndex = -1;
        renderGameHub("pokemon", "owned");
      } else if (section === "trainer") {
        renderGameHub("trainer", activePokemonTab, "mart");
      }
      break;
    }
    case "battle-tab":
      battleTab = target.dataset.tab === "trainers" ? "trainers" : "gyms";
      renderGameHub(battleTab === "gyms" ? "gyms" : "battles");
      break;
    case "pokemon-tab":
      ownedPokemonDetailsIndex = -1;
      renderGameHub("pokemon", target.dataset.tab);
      break;
    case "change-pokemon-moves":
    case "retry-pokemon-moves": {
      const profile = getActiveProfile();
      const caughtIndex = Number(target.dataset.index ?? moveEditor?.caughtIndex);
      if (!profile || !Number.isInteger(caughtIndex) || !profile.caught[caughtIndex]) break;
      if (hasBattleInProgress(profile.id)) {
        showNotice("Moves can’t be changed while a battle is in progress.");
        break;
      }
      const request = {
        profileId: profile.id,
        caughtIndex,
        loading: true,
        error: false,
        availableMoves: [],
        currentMoves: [],
        selectedMoves: []
      };
      moveEditor = request;
      activePokemonTab = "team";
      renderGameHub("pokemon", "team");
      try {
        const options = await loadMoveEditorOptions(profile, caughtIndex);
        if (moveEditor !== request || activeProfileId !== profile.id) break;
        moveEditor = { ...request, ...options, loading: false };
      } catch (error) {
        console.error("Could not load Pokémon move options.", error);
        if (moveEditor !== request || activeProfileId !== profile.id) break;
        moveEditor = { ...request, loading: false, error: true };
      }
      renderGameHub("pokemon", "team");
      break;
    }
    case "cancel-move-editor":
      moveEditor = null;
      renderGameHub("pokemon", "team");
      break;
    case "save-pokemon-moves": {
      const profile = getActiveProfile();
      if (!profile || !moveEditor || moveEditor.profileId !== profile.id ||
        activePokemonTab !== "team" || moveEditor.loading || moveEditor.error) break;
      if (hasBattleInProgress(profile.id)) {
        showNotice("Moves can’t be changed while a battle is in progress.");
        break;
      }
      if (profile.coins < 2500) {
        showNotice("You need 2500 coins to save changed moves.");
        break;
      }
      if (!moveEditorHasChanges()) {
        showNotice("Choose a different move set before saving.");
        break;
      }
      try {
        const moves = GameRules.buildMoveSet(
          moveEditor.selectedMoves,
          moveEditor.availableMoves,
          moveEditor.currentMoves
        );
        const caught = profile.caught.map((pokemon, index) =>
          index === moveEditor.caughtIndex ? { ...pokemon, moves } : pokemon
        );
        if (caught[moveEditor.caughtIndex] === profile.caught[moveEditor.caughtIndex]) {
          showNotice("That Pokémon is no longer available.");
          break;
        }
        const coinTransactions = [...(profile.coinTransactions || []), {
          amount: -2500,
          reason: `Changed moves for ${profile.caught[moveEditor.caughtIndex].name}`,
          timestamp: new Date().toISOString()
        }];
        updateActiveProfile({
          caught,
          coins: profile.coins - 2500,
          totalCoinsSpent: (profile.totalCoinsSpent || 0) + 2500,
          coinTransactions
        });
        moveEditor = null;
        renderGameHub("pokemon", "team");
        showNotice("Move set saved for 2500 coins.", true);
      } catch (error) {
        console.error("Could not save the selected Pokémon moves.", error);
        showNotice("The selected move set is invalid and could not be saved.");
      }
      break;
    }
    case "trainer-tab":
      renderGameHub("trainer", activePokemonTab, target.dataset.tab);
      break;
    case "open-mart":
      activeTrainerTab = "mart";
      renderGameHub("trainer", activePokemonTab, "mart");
      break;
    case "buy-item": {
      const profile = getActiveProfile();
      const item = SHOP_ITEMS.find((shopItem) => shopItem.id === target.dataset.item);
      if (!profile || !item) break;
      const quantityInput = screen.querySelector(`[data-quantity-for="${item.id}"]`);
      const quantity = quantityInput ? Number(quantityInput.value) : 1;
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
        showNotice("Choose a quantity between 1 and 99.");
        break;
      }
      const totalPrice = item.price * quantity;
      if (!Number.isSafeInteger(totalPrice) || profile.coins < totalPrice) {
        showNotice("You don't have enough coins for that item.");
        break;
      }
      const coinTransactions = [...(profile.coinTransactions || []), {
        amount: -totalPrice,
        reason: `Purchased ${quantity} × ${item.name}`,
        timestamp: new Date().toISOString()
      }];
      updateActiveProfile({
        coins: profile.coins - totalPrice,
        totalCoinsSpent: (profile.totalCoinsSpent || 0) + totalPrice,
        coinTransactions,
        inventory: { ...profile.inventory, [item.id]: (profile.inventory[item.id] || 0) + quantity }
      });
      renderGameHub("trainer", activePokemonTab, activeTrainerTab);
      showNotice(`Bought ${quantity} × ${item.name} for ${totalPrice.toLocaleString()} coins.`, true);
      break;
    }
    case "use-healing-item": {
      const profile = getActiveProfile();
      const item = SHOP_ITEMS.find((shopItem) => shopItem.id === target.dataset.item && shopItem.category === "healing");
      if (!profile || !item || profile.inventory[item.id] < 1) {
        showNotice("That healing item is not available in your Bag.");
        break;
      }
      if (!profile.caught.some((pokemon) => profile.team.includes(pokemon.name) && canUseHealingItem(item, pokemon))) {
        showNotice("No Pokémon in your team can use that item right now.");
        break;
      }
      pendingHealingItemId = item.id;
      renderGameHub("trainer", activePokemonTab, "bag");
      break;
    }
    case "use-bag-healing-target": {
      const profile = getActiveProfile();
      const item = SHOP_ITEMS.find((shopItem) => shopItem.id === target.dataset.item && shopItem.category === "healing");
      const index = Number(target.dataset.index);
      const member = profile?.caught[index];
      if (!profile || !item || item.id !== pendingHealingItemId || profile.inventory[item.id] < 1 ||
        !Number.isInteger(index) || !member || !profile.team.includes(member.name) ||
        profile.caught.findIndex((pokemon) => pokemon.name === member.name) !== index ||
        !canUseHealingItem(item, member)) break;
      const caught = profile.caught.map((pokemon, pokemonIndex) =>
        pokemonIndex === index ? applyHealingItem(item, pokemon) : pokemon
      );
      pendingHealingItemId = "";
      updateActiveProfile({
        caught,
        inventory: { ...profile.inventory, [item.id]: profile.inventory[item.id] - 1 }
      });
      renderGameHub("trainer", activePokemonTab, "bag");
      showNotice(`${member.name} used ${item.name}.`, true);
      break;
    }
    case "cancel-bag-healing":
      pendingHealingItemId = "";
      renderGameHub("trainer", activePokemonTab, "bag");
      break;
    case "my-pokemon-page": {
      const direction = Number(target.dataset.direction);
      if (Number.isInteger(direction)) {
        myPokemonPage = Math.max(0, Math.min(MY_POKEMON_MAX_PAGES - 1, myPokemonPage + direction));
        renderGameHub("pokemon", "owned");
      }
      break;
    }
    case "owned-detail":
      ownedPokemonDetailsIndex = Number(target.dataset.index);
      renderGameHub("pokemon", activePokemonTab);
      break;
    case "owned-detail-close":
      ownedPokemonDetailsIndex = -1;
      renderGameHub("pokemon", activePokemonTab);
      break;
    case "check-evolution":
      checkPokemonEvolution(Number(target.dataset.index));
      break;
    case "choose-evolution": {
      const caughtIndex = Number(target.dataset.index);
      const option = pendingEvolution?.caughtIndex === caughtIndex
        ? pendingEvolution.options.find((item) =>
          item.id === Number(target.dataset.targetId) &&
          item.name === target.dataset.targetName &&
          item.itemId === (target.dataset.item || null)
        )
        : null;
      if (option) completeEvolution(caughtIndex, option);
      break;
    }
    case "use-rare-candy": {
      const profile = getActiveProfile();
      const index = Number(target.dataset.index);
      const pokemon = profile?.caught[index];
      if (!profile || !pokemon || profile.inventory["rare-candy"] < 1) break;
      if (pokemon.level >= MAX_POKEMON_LEVEL) {
        showNotice(`${pokemon.name} is already at the maximum level.`);
        break;
      }
      const caught = profile.caught.map((member, caughtIndex) => {
        if (caughtIndex !== index) return member;
        const level = member.level + 1;
        const maxHp = getPokemonMaxHp(level);
        return { ...member, level, hp: Math.min(maxHp, member.hp + HP_PER_POKEMON_LEVEL), maxHp };
      });
      updateActiveProfile({
        caught,
        inventory: { ...profile.inventory, "rare-candy": profile.inventory["rare-candy"] - 1 },
      });
      pendingEvolution = null;
      renderGameHub("pokemon", activePokemonTab);
      showNotice(`${pokemon.name} reached level ${pokemon.level + 1}.`, true);
      break;
    }
    case "choose-map": {
      const location = LOCATIONS.find((item) => item.name === target.dataset.map);
      const profile = getActiveProfile();
      if (!location || !profile) break;
      wildEncounter = null;
      wildBattle = null;
      noPokemonFound = false;
      selectedMapDetails = true;
      encounterRequestId += 1;
      encounterLoadingProfileId = "";
      updateActiveProfile({
        currentMap: location.name,
        visitedMaps: profile.visitedMaps.includes(location.name)
          ? profile.visitedMaps
          : [...profile.visitedMaps, location.name]
      });
      renderGameHub("maps");
      showNotice(`${location.name} is now your current map.`, true);
      break;
    }
    case "map-list":
      wildEncounter = null;
      wildBattle = null;
      noPokemonFound = false;
      selectedMapDetails = false;
      renderGameHub("maps");
      break;
    case "explore-map":
      startWildEncounter();
      break;
    case "start-wild-battle":
      startWildBattle();
      break;
    case "open-wild-moves": {
      const profile = getActiveProfile();
      if (!profile || !wildBattle || wildBattle.profileId !== profile.id) break;
      wildBattle = { ...wildBattle, menu: "moves", movesLoading: true, movesError: false };
      await loadMovesIntoBattle(profile, wildBattle, "wild");
      break;
    }
    case "load-wild-moves": {
      const profile = getActiveProfile();
      if (!profile || !wildBattle || wildBattle.profileId !== profile.id) break;
      wildBattle = { ...wildBattle, menu: "moves", movesLoading: true, movesError: false };
      await loadMovesIntoBattle(profile, wildBattle, "wild");
      break;
    }
    case "wild-attack": {
      const profile = getActiveProfile();
      if (profile) performWildAttack(profile, target.dataset.move || "");
      break;
    }
    case "wild-bag":
    case "wild-pokemon-menu": {
      const profile = getActiveProfile();
      if (!profile || wildBattle?.profileId !== profile.id || wildBattle.status !== "active") break;
      wildBattle = {
        ...wildBattle,
        menu: target.dataset.action === "wild-bag" ? "bag" : "pokemon"
      };
      renderGameHub("maps");
      break;
    }
    case "use-battle-healing-item": {
      const profile = getActiveProfile();
      const itemId = target.dataset.item;
      const item = SHOP_ITEMS.find((entry) => entry.id === itemId && entry.category === "healing");
      if (!profile || !item || profile.inventory[itemId] < 1) break;
      if (wildBattle?.profileId === profile.id) {
        wildBattle = { ...wildBattle, menu: `heal:${itemId}` };
        renderGameHub("maps");
      } else if (trainerBattle?.profileId === profile.id) {
        trainerBattle = { ...trainerBattle, menu: `heal:${itemId}` };
        renderGameHub("battles");
      }
      break;
    }
    case "heal-battle-pokemon": {
      const profile = getActiveProfile();
      const item = SHOP_ITEMS.find((entry) => entry.id === target.dataset.item && entry.category === "healing");
      const index = Number(target.dataset.index);
      const pokemon = profile?.caught[index];
      if (!profile || !item || !pokemon || profile.inventory[item.id] < 1 ||
        (!profile.team.includes(pokemon.name) && pokemon.name !== profile.starter)) break;
      if (!canUseHealingItem(item, pokemon)) break;
      const healedPokemon = applyHealingItem(item, pokemon);
      const caught = profile.caught.map((member, memberIndex) => memberIndex === index
        ? healedPokemon
        : member);
      updateActiveProfile({
        caught,
        inventory: { ...profile.inventory, [item.id]: profile.inventory[item.id] - 1 }
      });
      if (wildBattle?.profileId === profile.id) {
        wildBattle = { ...wildBattle, menu: "", player: wildBattle.player.caughtIndex === index
          ? { ...wildBattle.player, hp: healedPokemon.hp }
          : wildBattle.player };
        renderGameHub("maps");
      } else if (trainerBattle?.profileId === profile.id) {
        trainerBattle = { ...trainerBattle, menu: "", player: trainerBattle.player.caughtIndex === index
          ? { ...trainerBattle.player, hp: healedPokemon.hp }
          : trainerBattle.player };
        renderGameHub("battles");
      }
      showNotice(`${pokemon.name} used ${item.name}.`, true);
      break;
    }
    case "close-wild-menu": {
      const profile = getActiveProfile();
      if (!profile || wildBattle?.profileId !== profile.id || wildBattle.status !== "active") break;
      wildBattle = { ...wildBattle, menu: "" };
      renderGameHub("maps");
      break;
    }
    case "switch-wild-pokemon": {
      const profile = getActiveProfile();
      const caughtIndex = Number(target.dataset.index);
      const pokemon = profile?.caught[caughtIndex];
      const voluntarySwitch = wildBattle?.status === "active" && wildBattle.menu === "pokemon";
      const forcedSwitch = wildBattle?.status === "switch";
      const canSwitch = forcedSwitch || voluntarySwitch;
      if (!profile || !wildBattle || !wildEncounter || wildBattle.profileId !== profile.id ||
        wildEncounter.profileId !== profile.id || !canSwitch ||
        !Number.isInteger(caughtIndex) || !pokemon || caughtIndex === wildBattle.player.caughtIndex ||
        !profile.team.includes(pokemon.name) || profile.caught.findIndex((member) => member.name === pokemon.name) !== caughtIndex ||
        pokemon.hp <= 0) break;
      await BattleAnimations.playSwitch("player");
      wildBattle = {
        ...wildBattle,
        status: "active",
        menu: "",
        player: {
          caughtIndex,
          name: pokemon.name,
          level: pokemon.level || 5,
          hp: pokemon.hp,
          maxHp: pokemon.maxHp
        },
        message: `Go, ${pokemon.name}!`
      };
      if (voluntarySwitch) {
        const opponentResult = resolveBattleMove(
          { ...wildBattle.opponent, level: wildEncounter.level, types: wildEncounter.types },
          wildBattle.player,
          { ...GameRules.counterMove, type: wildEncounter.types[0] || "normal" },
          wildEncounter.id,
          pokemon.id
        );
        wildBattle.player.hp = Math.max(0, wildBattle.player.hp - opponentResult.damage);
        const caught = profile.caught.map((member, memberIndex) =>
          memberIndex === caughtIndex ? { ...member, hp: wildBattle.player.hp } : member
        );
        const hasAvailablePokemon = ableTeamMembers(profile, caught, caughtIndex).length > 0;
        if (wildBattle.player.hp <= 0) {
          wildBattle.status = hasAvailablePokemon ? "switch" : "lost";
          wildBattle.message = hasAvailablePokemon
            ? `${pokemon.name} fainted after the wild ${wildBattle.opponent.name}'s attack. Choose another Pokémon.`
            : `The wild ${wildBattle.opponent.name} defeated your team. Heal at the Pokémon Center before trying again.`;
          updateActiveProfile({
            caught,
            ...(!hasAvailablePokemon ? {
              battlesLost: (profile.battlesLost || 0) + 1,
              wildBattlesLost: (profile.wildBattlesLost || 0) + 1
            } : {})
          });
        } else {
          wildBattle.message = `Go, ${pokemon.name}! The wild ${wildBattle.opponent.name} attacked for ${opponentResult.damage} damage.`;
          updateActiveProfile({ caught });
        }
        wildBattle.turn += 1;
      }
      renderGameHub("maps");
      break;
    }
    case "catch-pokemon": {
      const profile = getActiveProfile();
      if (!profile || wildEncounter?.profileId !== profile.id ||
        !["active", "won"].includes(wildBattle?.status)) break;
      if (wildEncounter.legendaryOrMythical &&
        getPlayerLevel(profile) < LEGENDARY_MYTHICAL_MIN_PLAYER_LEVEL) {
        wildEncounter = null;
        wildBattle = null;
        renderGameHub("maps");
        showNotice(`Reach player level ${LEGENDARY_MYTHICAL_MIN_PLAYER_LEVEL} to catch Legendary and Mythical Pokemon.`);
        break;
      }
      if (wildEncounter.generation !== profile.unlockedGeneration || !wildEncounter.baseStage) {
        wildEncounter = null;
        wildBattle = null;
        renderGameHub("maps");
        showNotice("This Pokemon is not available to catch in your current generation.");
        break;
      }
      const ball = SHOP_ITEMS.find((item) => item.id === target.dataset.ball && item.category === "capture");
      if (!ball || profile.inventory[ball.id] < 1) {
        showNotice("You don't have that Poke Ball. Visit the Poke Mart to restock.");
        break;
      }
      const inventory = { ...profile.inventory, [ball.id]: profile.inventory[ball.id] - 1 };
      const remainingHealth = wildBattle.status === "won"
        ? 0
        : wildBattle.opponent.hp / wildBattle.opponent.maxHp;
      const healthMultiplier = 0.25 + 0.75 * (1 - remainingHealth);
      const catchRate = ball.id === "master-ball"
        || ball.id === "master-ball-5000"
        ? 1
        : ball.catchRate * healthMultiplier * (wildEncounter.legendaryOrMythical ? 0.5 : 1);
      if (Math.random() >= catchRate) {
        updateActiveProfile({ inventory });
        const message = `${wildEncounter.name} broke free! Try again or leave it.`;
        wildEncounter = { ...wildEncounter, message };
        wildBattle = { ...wildBattle, menu: "", message };
        await BattleAnimations.playCapture(false);
        renderGameHub("maps");
        break;
      }
      const caughtPokemon = createPokemon(
        wildEncounter.name,
        Math.max(MIN_POKEMON_LEVEL, wildEncounter.level),
        { id: wildEncounter.id, shiny: wildEncounter.shiny }
      );
      const addedToTeam = profile.team.length < 6 && !profile.team.includes(caughtPokemon.name);
      const caught = [...profile.caught, caughtPokemon];
      const seenPokemon = [...new Set([...profile.seenPokemon, caughtPokemon.name.toLowerCase()])];
      const unlockedGeneration = nextGenerationIfReady(profile, { caught, seenPokemon });
      const playerExpUpdate = playerExperienceChange(profile, 5);
      updateActiveProfile({
        caught,
        seenPokemon,
        inventory,
        team: addedToTeam ? [...profile.team, caughtPokemon.name] : profile.team,
        ...playerExpUpdate,
        ...(unlockedGeneration ? { unlockedGeneration } : {})
      });
      await BattleAnimations.playCapture(true);
      wildEncounter = null;
      wildBattle = null;
      noPokemonFound = false;
      renderGameHub("maps");
      if (unlockedGeneration) {
        showNotice(`You caught ${caughtPokemon.shiny ? "a Shiny " : ""}${caughtPokemon.name}. Generation ${unlockedGeneration} is now unlocked!`, true);
      } else {
        showNotice(
          `You caught ${caughtPokemon.shiny ? "a Shiny " : ""}${caughtPokemon.name}${addedToTeam ? " and added it to your team" : " and added it to your collection"}${playerExpUpdate.level > getPlayerLevel(profile) ? ` Player level up: Level ${playerExpUpdate.level}!` : ""}.`,
          true
        );
      }
      break;
    }
    case "run-away": {
      const profile = getActiveProfile();
      if (!profile || wildEncounter?.profileId !== profile.id) break;
      wildEncounter = null;
      wildBattle = null;
      noPokemonFound = false;
      renderGameHub("maps");
      showNotice("You got away safely.");
      break;
    }
    case "challenge-gym": {
      const profile = getActiveProfile();
      const generation = Number(target.dataset.generation);
      const challengeIndex = Number(target.dataset.challengeIndex);
      const region = GENERATION_CHALLENGES[generation - 1];
      if (!profile || !region ||
        !Number.isInteger(challengeIndex) || challengeIndex < 0 || challengeIndex >= region.leaders.length) break;
      const leader = region.leaders[challengeIndex];
      let roster;
      try {
        roster = await loadGymRoster(generation, challengeIndex);
      } catch (error) {
        console.error("Could not prepare original gym team.", error);
        showNotice("This gym team's local data couldn't be loaded.");
        break;
      }
      if (activeProfileId !== profile.id || !roster.length) break;
      gymPreview = { profileId: profile.id, generation, challengeIndex, leader, configurationIndex: 0, roster };
      renderGameHub("gyms");
      break;
    }
    case "confirm-gym-battle": {
      const profile = getActiveProfile();
      const generation = Number(target.dataset.generation);
      const challengeIndex = Number(target.dataset.challengeIndex);
      const region = GENERATION_CHALLENGES[generation - 1];
      if (!profile || !gymPreview || gymPreview.profileId !== profile.id ||
        gymPreview.generation !== generation || gymPreview.challengeIndex !== challengeIndex ||
        !region || generation > profile.unlockedGeneration) break;
      const badges = profile.gymBadges[generation] || [];
      const team = profile.caught.filter((pokemon) => profile.team.includes(pokemon.name) && pokemon.hp > 0);
      const teamPower = team.reduce((total, pokemon) => total + (Number.isFinite(pokemon.level) ? pokemon.level : 1), 0);
      const requiredPower = gymPower(generation, challengeIndex);
      if (teamPower < requiredPower) {
        showNotice(`Your team power is ${teamPower}; this challenge requires ${requiredPower}. Catch and train more Pokemon.`);
        break;
      }
      const playerPokemon = team[0];
      if (!playerPokemon) {
        showNotice("Your active team has no able Pokémon. Heal your team at the Pokémon Center first.");
        break;
      }
      const leader = region.leaders[challengeIndex].name;
      const roster = gymPreview.roster;
      const opponentTeam = roster.map((pokemon) => pokemon.name);
      const opponentName = opponentTeam[0];
      const opponentLevel = roster[0].level;
      const opponentMaxHp = opponentLevel * 4;
      trainerBattle = {
        profileId: profile.id,
        isGym: true,
        leader,
        generation,
        challengeIndex,
        configurationIndex: gymPreview.configurationIndex,
        opponentTeam,
        opponentRoster: roster,
        opponentIndex: 0,
        status: "active",
        turn: 1,
        player: {
          caughtIndex: profile.caught.indexOf(playerPokemon),
          name: playerPokemon.name,
          level: playerPokemon.level,
          hp: playerPokemon.hp,
          maxHp: playerPokemon.maxHp
        },
        opponent: {
          name: opponentName,
          level: opponentLevel,
          id: roster[0].id,
          types: roster[0].types,
          hp: opponentMaxHp,
          maxHp: opponentMaxHp
        },
        message: `${leader} has chosen ${opponentName}! What would you do?`
      };
      battleTab = "gyms";
      renderGameHub("battles");
      break;
    }
    case "battle-mode":
    case "start-trainer-battle": {
      const profile = getActiveProfile();
      if (profile) startTrainerBattle(
        profile,
        Number(target.dataset.tier || 1),
        Number(target.dataset.trainerIndex || 0)
      );
      break;
    }
    case "trainer-battle-attack": {
      const profile = getActiveProfile();
      if (profile) performTrainerAttack(profile, target.dataset.move || "");
      break;
    }
    case "open-trainer-moves":
    case "open-trainer-bag":
    case "open-trainer-pokemon":
    case "close-trainer-menu": {
      const profile = getActiveProfile();
      if (!profile || !trainerBattle || trainerBattle.profileId !== profile.id || trainerBattle.resolvingTurn) break;
      trainerBattle = {
        ...trainerBattle,
        menu: target.dataset.action === "open-trainer-moves" ? "moves"
          : target.dataset.action === "open-trainer-bag" ? "bag"
            : target.dataset.action === "open-trainer-pokemon" ? "pokemon" : ""
      };
      if (target.dataset.action === "open-trainer-moves") {
        trainerBattle.movesLoading = true;
        trainerBattle.movesError = false;
        await loadMovesIntoBattle(profile, trainerBattle, "trainer");
      } else {
        renderGameHub("battles");
      }
      break;
    }
    case "load-trainer-moves": {
      const profile = getActiveProfile();
      if (!profile || !trainerBattle || trainerBattle.profileId !== profile.id ||
        trainerBattle.status !== "active" || trainerBattle.resolvingTurn || trainerBattle.movesLoading) {
        showNotice("Moves are not available for the active battle Pokémon.");
        break;
      }
      trainerBattle = { ...trainerBattle, menu: "moves", movesLoading: true, movesError: false };
      await loadMovesIntoBattle(profile, trainerBattle, "trainer");
      break;
    }
    case "switch-trainer-pokemon": {
      const profile = getActiveProfile();
      const index = Number(target.dataset.index);
      const pokemon = profile?.caught[index];
      const [minimum, maximum] = trainerLevelRange(trainerBattle?.tier || 1);
      const voluntarySwitch = trainerBattle?.status === "active" && trainerBattle.menu === "pokemon";
      const forcedSwitch = trainerBattle?.status === "switch";
      if (!profile || !trainerBattle || trainerBattle.profileId !== profile.id ||
        trainerBattle.resolvingTurn ||
        (!forcedSwitch && !voluntarySwitch) || !Number.isInteger(index) || !pokemon ||
        index === trainerBattle.player.caughtIndex ||
        !profile.team.includes(pokemon.name) || pokemon.hp <= 0 ||
        (!trainerBattle.isGym && (pokemon.level < minimum || pokemon.level > maximum)) ||
        profile.caught.findIndex((member) => member.name === pokemon.name) !== index) break;
      await BattleAnimations.playSwitch("player");
      trainerBattle = {
        ...trainerBattle,
        status: "active",
        menu: "",
        player: {
          caughtIndex: index,
          name: pokemon.name,
          level: pokemon.level,
          hp: pokemon.hp,
          maxHp: pokemon.maxHp
        },
        message: `Go, ${pokemon.name}!`
      };
      if (voluntarySwitch) {
        const opponentMove = {
          ...GameRules.counterMove,
          type: trainerBattle.opponent.types?.[0] ||
            battleStats(trainerBattle.opponent.name, trainerBattle.opponent.level, trainerBattle.opponent.id).types[0] ||
            "normal"
        };
        const opponentResult = resolveBattleMove(
          trainerBattle.opponent,
          trainerBattle.player,
          opponentMove,
          trainerBattle.opponent.id,
          pokemon.id
        );
        trainerBattle.player.hp = Math.max(0, trainerBattle.player.hp - opponentResult.damage);
        const caught = profile.caught.map((member, memberIndex) =>
          memberIndex === index ? { ...member, hp: trainerBattle.player.hp } : member
        );
        const hasAbleTeammate = profile.team.some((name) =>
          profile.caught.some((member, memberIndex) =>
            member.name === name && memberIndex !== index && member.hp > 0 &&
            (trainerBattle.isGym || (member.level >= minimum && member.level <= maximum))
          )
        );
        if (trainerBattle.player.hp <= 0) {
          trainerBattle.status = hasAbleTeammate ? "switch" : "lost";
          trainerBattle.message = hasAbleTeammate
            ? `${pokemon.name} fainted after the opponent's attack. Choose another teammate.`
            : `Your team is unable to battle. Heal at the Pokémon Center before trying again.`;
          updateActiveProfile({
            caught,
            ...(!hasAbleTeammate ? { battlesLost: (profile.battlesLost || 0) + 1 } : {})
          });
        } else {
          trainerBattle.message = `Go, ${pokemon.name}! ${trainerBattle.opponent.name} attacked for ${opponentResult.damage} damage.`;
          updateActiveProfile({ caught });
        }
        trainerBattle.turn += 1;
      }
      renderGameHub("battles");
      break;
    }
    case "exit-trainer-battle":
      trainerBattle = null;
      trainerPreview = null;
      selectedTrainerTier = null;
      renderGameHub("battles");
      break;
    case "continue-gym-victory": {
      const profile = getActiveProfile();
      const battle = trainerBattle;
      if (!profile || !battle || battle.profileId !== profile.id || !battle.isGym ||
        battle.status !== "won" || battle.victoryPhase !== "continue") break;
      selectedGymGeneration = battle.generation;
      gymPreview = null;
      battleTab = "gyms";
      trainerBattle = null;
      renderGameHub("gyms");
      break;
    }
    case "collect-trainer-coins": {
      const profile = getActiveProfile();
      const reward = profile?.pendingTrainerReward;
      if (!profile || !reward || reward.id !== target.dataset.rewardId || reward.claimed ||
        !Number.isSafeInteger(reward.total) || reward.total < 0) break;
      const coinTransactions = [...(profile.coinTransactions || []), {
        amount: reward.total,
        reason: `${reward.trainerName} Trainer Battle victory`,
        timestamp: new Date().toISOString()
      }];
      updateActiveProfile({
        coins: profile.coins + reward.total,
        totalCoinsEarned: (profile.totalCoinsEarned || 0) + reward.total,
        coinTransactions,
        pendingTrainerReward: { ...reward, claimed: true, claimedAt: new Date().toISOString() }
      });
      if (trainerBattle?.reward?.id === reward.id) trainerBattle.rewardClaimed = true;
      renderGameHub("battles");
      showNotice(`${reward.total.toLocaleString()} Trainer Battle coins collected.`, true);
      break;
    }
    case "return-trainer-selection": {
      const profile = getActiveProfile();
      const isFinished = trainerBattle?.profileId === profile?.id &&
        (trainerBattle.status === "lost" || trainerBattle.rewardClaimed);
      const isClaimed = profile?.pendingTrainerReward?.claimed;
      if (!isFinished && !isClaimed) break;
      trainerBattle = null;
      trainerPreview = null;
      selectedTrainerTier = null;
      battleTab = "trainers";
      renderGameHub("battles");
      break;
    }
    case "team-add": {
      const profile = getActiveProfile();
      if (!profile || profile.team.includes(target.dataset.species) || profile.team.length >= 6) break;
      updateActiveProfile({ team: [...profile.team, target.dataset.species] });
      renderGameHub("pokemon", activePokemonTab);
      break;
    }
    case "team-remove": {
      const profile = getActiveProfile();
      if (!profile || profile.team.length <= 1 || !profile.team.includes(target.dataset.species)) break;
      updateActiveProfile({ team: profile.team.filter((name) => name !== target.dataset.species) });
      renderGameHub("pokemon", activePokemonTab);
      break;
    }
    case "team-move": {
      const profile = getActiveProfile();
      const index = Number(target.dataset.index);
      const direction = Number(target.dataset.direction);
      const destination = index + direction;
      if (!profile || !Number.isInteger(index) || !Number.isInteger(direction) ||
        index < 0 || index >= profile.team.length || destination < 0 || destination >= profile.team.length) break;
      const team = [...profile.team];
      [team[index], team[destination]] = [team[destination], team[index]];
      updateActiveProfile({ team });
      renderGameHub("pokemon", "team");
      break;
    }
    case "heal-team": {
      const profile = getActiveProfile();
      if (!profile) break;
      updateActiveProfile({
        caught: profile.caught.map((pokemon) => profile.team.includes(pokemon.name)
          ? {
            ...pokemon,
            hp: pokemon.maxHp,
            status: null,
            moves: Array.isArray(pokemon.moves)
              ? pokemon.moves.map((move) => typeof move === "object" && move
                ? { ...move, pp: Number.isFinite(move.maxPp) ? move.maxPp : move.pp }
                : move)
              : pokemon.moves
          }
          : pokemon)
      });
      renderGameHub("center");
      showNotice("Your Pokemon team is fully healed. There is no charge.", true);
      break;
    }
    case "dex-detail":
      dexSelected = Number(target.dataset.id);
      dexDetails = null;
      loadPokemonDetails(dexSelected);
      break;
    case "dex-back":
      dexSelected = null;
      dexDetails = null;
      dexError = "";
      renderDexContent();
      break;
    case "dex-page":
      dexPage += Number(target.dataset.direction);
      renderDexContent();
      break;
    case "dex-retry":
      dexError = "";
      loadPokedex();
      break;
    case "delete-profile": {
      const profiles = getProfiles();
      const profile = profiles.find((item) => item.id === target.dataset.id);
      if (!profile || !window.confirm(`Delete ${profile.name}'s profile? This cannot be undone.`)) break;
      const remaining = profiles.filter((item) => item.id !== target.dataset.id);
      if (remaining.length !== profiles.length) {
        saveProfiles(remaining);
        renderProfiles(screen.querySelector(".eyebrow")?.textContent === "Trainer list" ? "users" : "load");
      }
      break;
    }
  }
});

screen.addEventListener("submit", (event) => {
  if (event.target.id === "trainer-profile-form") {
    event.preventDefault();
    const input = event.target.elements.name;
    const name = input.value.trim();
    if (!name) {
      input.setCustomValidity("Please enter your name.");
      input.reportValidity();
      return;
    }
    input.setCustomValidity("");
    updateActiveProfile({ name, avatar: event.target.elements.avatar.value });
    renderGameHub("trainer", activePokemonTab, "profile");
    showNotice("Your trainer profile has been updated.", true);
    return;
  }
  if (event.target.id !== "new-game-form") return;
  event.preventDefault();
  const name = new FormData(event.target).get("name").trim();
  const nameInput = event.target.elements.name;
  if (!name) {
    nameInput.setCustomValidity("Please enter your name.");
    nameInput.reportValidity();
    return;
  }
  nameInput.setCustomValidity("");
  if (!selectedStarter) return;
  const profiles = getProfiles();
  const profile = {
    id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    name,
    level: 1,
    starter: selectedStarter,
    createdAt: new Date().toISOString(),
    caught: [createPokemon(selectedStarter, MIN_POKEMON_LEVEL, { id: STARTERS.find((starter) => starter.name === selectedStarter).id })],
    seenPokemon: [selectedStarter.toLowerCase()],
    team: [selectedStarter],
    coins: 1000,
    totalCoinsEarned: 0,
    totalCoinsSpent: 0,
    coinTransactions: [],
    playerExp: 0,
    totalPlayerExp: 0,
    battlesWon: 0,
    battlesLost: 0,
    trainerWins: 0,
    wildBattlesWon: 0,
    wildBattlesLost: 0,
    pokemonEvolutions: 0,
    avatar: "♙",
    inventory: { ...DEFAULT_INVENTORY },
    unlockedGeneration: 1,
    gymBadges: {},
    currentMap: "Forest Map",
    visitedMaps: [],
    mapExplorations: {}
  };
  try {
    saveProfiles([...profiles, profile]);
    openProfile(profile);
  } catch {
    // The save error is already shown to the player.
  }
});

screen.addEventListener("input", (event) => {
  if (event.target.id === "trainer-name") event.target.setCustomValidity("");
  if (event.target.id === "profile-name") event.target.setCustomValidity("");
  if (event.target.id === "dex-search") {
    dexSearch = event.target.value;
    dexPage = 0;
    renderDexContent();
  }
  if (event.target.id === "tier-search") {
    tierSearch = event.target.value;
    const cursor = event.target.selectionStart;
    renderGameHub("pokemon", "tier");
    const input = screen.querySelector("#tier-search");
    input?.focus();
    input?.setSelectionRange(cursor, cursor);
  }
  if (event.target.id === "my-pokemon-search") {
    myPokemonSearch = event.target.value;
    myPokemonPage = 0;
    const cursor = event.target.selectionStart;
    renderGameHub("pokemon", "owned");
    const input = screen.querySelector("#my-pokemon-search");
    input?.focus();
    input?.setSelectionRange(cursor, cursor);
  }
});

screen.addEventListener("change", (event) => {
  const moveSlot = event.target.closest?.("[data-move-editor-slot]");
  if (moveSlot) {
    const index = Number(moveSlot.dataset.moveEditorSlot);
    if (moveEditor && Number.isInteger(index) && index >= 0 && index < 4) {
      moveEditor.selectedMoves[index] = moveSlot.value;
      renderGameHub("pokemon", "team");
    }
    return;
  }
  if (event.target.id === "language-select") {
    try {
      localStorage.setItem(LANGUAGE_KEY, event.target.value);
      showNotice(`${event.target.value} saved as your preferred language. Game text is currently available in English.`, true);
    } catch (error) {
      console.error("Could not save language preference.", error);
      showNotice("Your language preference could not be saved in this browser.");
    }
  } else if (event.target.id === "animation-speed" || event.target.id === "reduced-motion") {
    const speed = screen.querySelector("#animation-speed")?.value ||
      BattleAnimations.getSettings().speed;
    const reduced = screen.querySelector("#reduced-motion")?.value === "true";
    BattleAnimations.setSettings(speed, reduced);
    showNotice("Battle animation preferences saved.", true);
  }
});

screen.addEventListener("change", (event) => {
  const { id, value } = event.target;
  if (id === "dex-generation") dexGeneration = value;
  else if (id === "dex-type") dexType = value;
  else if (id === "dex-caught") dexCaughtFilter = value;
  else if (id === "my-pokemon-generation") myPokemonGeneration = value;
  else if (id === "my-pokemon-type") myPokemonType = value;
  else if (id === "my-pokemon-sort") myPokemonSort = value;
  else if (id === "tier-filter") tierFilter = value;
  else if (id === "tier-generation") tierGeneration = value;
  else if (id === "tier-sort") tierSort = value;
  else return;
  dexPage = 0;
  myPokemonPage = 0;
  if (id.startsWith("dex-")) renderDexContent();
  else if (id.startsWith("tier-")) renderGameHub("pokemon", "tier");
  else renderGameHub("pokemon", "owned");
});

renderHome();
