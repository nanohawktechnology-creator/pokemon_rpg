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
const GENERATION_CHALLENGES = [
  { generation: 1, region: "Kanto", challengeLabel: "Gyms", leaders: [["Brock", "Rock"], ["Misty", "Water"], ["Lt. Surge", "Electric"], ["Erika", "Grass"], ["Koga", "Poison"], ["Sabrina", "Psychic"], ["Blaine", "Fire"], ["Giovanni", "Ground"]] },
  { generation: 2, region: "Johto", challengeLabel: "Gyms", leaders: [["Falkner", "Flying"], ["Bugsy", "Bug"], ["Whitney", "Normal"], ["Morty", "Ghost"], ["Chuck", "Fighting"], ["Jasmine", "Steel"], ["Pryce", "Ice"], ["Clair", "Dragon"]] },
  { generation: 3, region: "Hoenn", challengeLabel: "Gyms", leaders: [["Roxanne", "Rock"], ["Brawly", "Fighting"], ["Wattson", "Electric"], ["Flannery", "Fire"], ["Norman", "Normal"], ["Winona", "Flying"], ["Tate & Liza", "Psychic"], ["Juan", "Water"]] },
  { generation: 4, region: "Sinnoh", challengeLabel: "Gyms", leaders: [["Roark", "Rock"], ["Gardenia", "Grass"], ["Maylene", "Fighting"], ["Crasher Wake", "Water"], ["Fantina", "Ghost"], ["Byron", "Steel"], ["Candice", "Ice"], ["Volkner", "Electric"]] },
  { generation: 5, region: "Unova", challengeLabel: "Gyms", leaders: [["Cilan", "Grass"], ["Lenora", "Normal"], ["Burgh", "Bug"], ["Elesa", "Electric"], ["Clay", "Ground"], ["Skyla", "Flying"], ["Brycen", "Ice"], ["Drayden", "Dragon"]] },
  { generation: 6, region: "Kalos", challengeLabel: "Gyms", leaders: [["Viola", "Bug"], ["Grant", "Rock"], ["Korrina", "Fighting"], ["Ramos", "Grass"], ["Clemont", "Electric"], ["Valerie", "Fairy"], ["Olympia", "Psychic"], ["Wulfric", "Ice"]] },
  { generation: 7, region: "Alola", challengeLabel: "Island Trials", leaders: [["Ilima", "Normal"], ["Lana", "Water"], ["Kiawe", "Fire"], ["Mallow", "Grass"], ["Sophocles", "Electric"], ["Acerola", "Ghost"], ["Mina", "Fairy"], ["Hapu", "Ground"]] },
  { generation: 8, region: "Galar", challengeLabel: "Gyms", leaders: [["Milo", "Grass"], ["Nessa", "Water"], ["Kabu", "Fire"], ["Bea", "Fighting"], ["Opal", "Fairy"], ["Gordie", "Rock"], ["Piers", "Dark"], ["Raihan", "Dragon"]] },
  { generation: 9, region: "Paldea", challengeLabel: "Gyms", leaders: [["Katy", "Bug"], ["Brassius", "Grass"], ["Iono", "Electric"], ["Kofu", "Water"], ["Larry", "Normal"], ["Ryme", "Ghost"], ["Tulip", "Psychic"], ["Grusha", "Ice"]] }
];
const GYM_ROSTERS = {
  1: [["Geodude", "Onix"], ["Staryu", "Starmie"], ["Voltorb", "Pikachu", "Raichu"], ["Victreebel", "Tangela", "Vileplume"], ["Koffing", "Weezing", "Muk"], ["Kadabra", "Mr. Mime", "Alakazam"], ["Growlithe", "Ponyta", "Rapidash"], ["Rhyhorn", "Dugtrio", "Nidoking"]],
  2: [["Pidgey", "Pidgeotto"], ["Metapod", "Kakuna", "Scyther"], ["Clefairy", "Miltank"], ["Gastly", "Haunter", "Gengar"], ["Primeape", "Poliwrath"], ["Magnemite", "Magneton", "Steelix"], ["Seel", "Delibird", "Piloswine"], ["Dragonair", "Kingdra"]],
  3: [["Geodude", "Nosepass"], ["Machop", "Makuhita", "Hariyama"], ["Magnemite", "Voltorb", "Magneton"], ["Slugma", "Numel", "Torkoal"], ["Slaking", "Vigoroth"], ["Swablu", "Altaria"], ["Claydol", "Xatu", "Solrock", "Lunatone"], ["Luvdisc", "Whiscash", "Milotic"]],
  4: [["Geodude", "Onix", "Cranidos"], ["Cherrim", "Roserade", "Torterra"], ["Meditite", "Machoke", "Lucario"], ["Gyarados", "Quagsire", "Floatzel"], ["Duskull", "Haunter", "Mismagius"], ["Bronzor", "Steelix", "Bastiodon"], ["Sneasel", "Piloswine", "Abomasnow", "Froslass"], ["Luxray", "Jolteon", "Electivire"]],
  5: [["Pansage", "Lilligant"], ["Herdier", "Watchog", "Stoutland"], ["Dwebble", "Leavanny"], ["Emolga", "Zebstrika"], ["Drilbur", "Sandile", "Excadrill"], ["Swoobat", "Swanna", "Unfezant"], ["Vanillish", "Cryogonal", "Beartic"], ["Druddigon", "Flygon", "Haxorus"]],
  6: [["Surskit", "Vivillon"], ["Amaura", "Tyrunt"], ["Mienfoo", "Machoke", "Lucario"], ["Weepinbell", "Gogoat", "Jumpluff"], ["Emolga", "Magneton", "Heliolisk"], ["Mr. Mime", "Sylveon"], ["Sigilyph", "Solrock", "Meowstic"], ["Abomasnow", "Cryogonal", "Avalugg"]],
  7: [["Smeargle", "Yungoos", "Komala"], ["Araquanid", "Lanturn", "Wishiwashi"], ["Alolan Marowak", "Salazzle", "Turtonator"], ["Trevenant", "Shiinotic", "Tsareena"], ["Togedemaru", "Charjabug", "Vikavolt"], ["Palossand", "Shiinotic", "Banette"], ["Ribombee", "Comfey"], ["Mudsdale", "Golurk", "Gigalith"]],
  8: [["Gossifleur", "Eldegoss"], ["Goldeen", "Arrokuda", "Drednaw"], ["Ninetales", "Arcanine", "Centiskorch"], ["Machop", "Gurdurr", "Falinks"], ["Galarian Weezing", "Mawile", "Togekiss"], ["Carkol", "Barbaracle", "Stonjourner"], ["Scrafty", "Malamar", "Obstagoon"], ["Gigalith", "Sandaconda", "Duraludon"]],
  9: [["Nymble", "Lokix", "Tarountula"], ["Smoliv", "Arboliva", "Sudowoodo"], ["Wattrel", "Luxio", "Bellibolt"], ["Veluza", "Wugtrio", "Crabominable"], ["Komala", "Dudunsparce", "Staraptor"], ["Mimikyu", "Banette", "Houndstone"], ["Farigiraf", "Gardevoir", "Espathra"], ["Cetitan", "Frosmoth", "Beartic"]]
};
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
const TRAINER_COIN_REWARD = 250;
const GYM_COIN_REWARD = 500;
const SHOP_ITEMS = [
  { id: "poke-ball", name: "Poke Ball", price: 100, tier: 1, category: "capture", catchRate: 0.65 },
  { id: "great-ball", name: "Great Ball", price: 300, tier: 1, category: "capture", catchRate: 0.8 },
  { id: "ultra-ball", name: "Ultra Ball", price: 600, tier: 2, category: "capture", catchRate: 0.95 },
  { id: "master-ball", name: "Master Ball", price: 5000, tier: 2, category: "capture", catchRate: 1 },
  { id: "rare-candy", name: "Rare Candy", price: 1000, tier: 1, category: "training" },
  { id: "fire-stone", name: "Fire Stone", price: 1200, tier: 1, category: "evolution" },
  { id: "water-stone", name: "Water Stone", price: 1200, tier: 1, category: "evolution" },
  { id: "thunder-stone", name: "Thunder Stone", price: 1200, tier: 1, category: "evolution" },
  { id: "leaf-stone", name: "Leaf Stone", price: 1200, tier: 1, category: "evolution" },
  { id: "moon-stone", name: "Moon Stone", price: 1200, tier: 1, category: "evolution" },
  { id: "sun-stone", name: "Sun Stone", price: 1500, tier: 2, category: "evolution" },
  { id: "shiny-stone", name: "Shiny Stone", price: 1500, tier: 2, category: "evolution" },
  { id: "dusk-stone", name: "Dusk Stone", price: 1500, tier: 2, category: "evolution" },
  { id: "dawn-stone", name: "Dawn Stone", price: 1500, tier: 2, category: "evolution" },
  { id: "ice-stone", name: "Ice Stone", price: 1500, tier: 2, category: "evolution" },
  { id: "kings-rock", name: "Kings Rock", price: 1500, tier: 2, category: "evolution" },
  { id: "metal-coat", name: "Metal Coat", price: 1500, tier: 2, category: "evolution" },
  { id: "dragon-scale", name: "Dragon Scale", price: 1500, tier: 2, category: "evolution" },
  { id: "upgrade", name: "Upgrade", price: 1500, tier: 2, category: "evolution" },
  { id: "dubious-disc", name: "Dubious Disc", price: 1500, tier: 2, category: "evolution" },
  { id: "protector", name: "Protector", price: 1500, tier: 2, category: "evolution" },
  { id: "electirizer", name: "Electirizer", price: 1500, tier: 2, category: "evolution" },
  { id: "magmarizer", name: "Magmarizer", price: 1500, tier: 2, category: "evolution" },
  { id: "reaper-cloth", name: "Reaper Cloth", price: 1500, tier: 2, category: "evolution" },
  { id: "prism-scale", name: "Prism Scale", price: 1500, tier: 2, category: "evolution" },
  { id: "sachet", name: "Sachet", price: 1500, tier: 2, category: "evolution" },
  { id: "whipped-dream", name: "Whipped Dream", price: 1500, tier: 2, category: "evolution" },
  { id: "razor-claw", name: "Razor Claw", price: 1500, tier: 2, category: "evolution" },
  { id: "razor-fang", name: "Razor Fang", price: 1500, tier: 2, category: "evolution" },
  { id: "deep-sea-tooth", name: "Deep Sea Tooth", price: 1500, tier: 2, category: "evolution" },
  { id: "deep-sea-scale", name: "Deep Sea Scale", price: 1500, tier: 2, category: "evolution" },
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
  { id: "link-cable", name: "Link Cable", price: 1500, tier: 2, category: "evolution" }
];
const DEFAULT_INVENTORY = { "poke-ball": 5 };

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
let dexSelected = null;
let dexDetails = null;
let dexDetailRequestId = 0;
const gymRosterCache = new Map();
const speciesDetailsCache = new Map();
const evolutionChainCache = new Map();
let trainerBattle = null;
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
          Number.isInteger(index) && index >= 0 && index < 8
        ))]];
      }));
      return {
        ...profile,
        caught,
        seenPokemon,
        level: Number.isInteger(profile.level)
          ? Math.max(1, Math.min(9999, profile.level))
          : derivePlayerLevel(profile),
        coins: Number.isInteger(profile.coins) ? Math.max(0, profile.coins) : 1000,
        inventory,
        team,
        unlockedGeneration: Number.isInteger(profile.unlockedGeneration)
          ? Math.max(1, Math.min(9, profile.unlockedGeneration))
          : 1,
        gymBadges,
        visitedMaps: Array.isArray(profile.visitedMaps)
          ? [...new Set(profile.visitedMaps.map((name) => LEGACY_MAP_NAMES[name] || name))]
          : [],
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
    level,
    hp: Math.round((oldHp / oldMaxHp) * maxHp),
    maxHp
  };
}

function createPokemon(name, level = MIN_POKEMON_LEVEL, details = {}) {
  const normalizedLevel = Math.min(MAX_POKEMON_LEVEL, Math.max(MIN_POKEMON_LEVEL, level));
  const maxHp = getPokemonMaxHp(normalizedLevel);
  return { ...details, name, level: normalizedLevel, hp: maxHp, maxHp };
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
  screen.innerHTML = `
    <div class="page-layout">
      <div class="page-heading">
        <div><span class="eyebrow">Preferences</span><h1>Options</h1><p>Choose your language and manage your local game data.</p></div>
        <button class="back-button" data-action="home">← Main menu</button>
      </div>
      <div class="panel">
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

async function loadGymRoster(generation, challengeIndex) {
  const cacheKey = `${generation}-${challengeIndex}`;
  if (gymRosterCache.has(cacheKey)) return gymRosterCache.get(cacheKey);
  const names = GYM_ROSTERS[generation]?.[challengeIndex] || [];
  const request = Promise.all(names.map(async (name) => {
    try {
      const response = await fetch(`${POKEMON_API}/pokemon/${encodeURIComponent(slugPokemonName(name))}`);
      if (!response.ok) throw new Error(`Could not load ${name}`);
      const pokemon = await response.json();
      const baseStats = Object.fromEntries(pokemon.stats.map((stat) => [stat.stat.name, stat.base_stat]));
      return {
        name,
        types: pokemon.types.map((entry) => entry.type.name),
        stats: {
          hp: baseStats.hp,
          attack: baseStats.attack,
          defense: baseStats.defense,
          spAtk: baseStats["special-attack"],
          spDef: baseStats["special-defense"],
          speed: baseStats.speed
        }
      };
    } catch (error) {
      return { name, types: [], stats: null };
    }
  }));
  gymRosterCache.set(cacheKey, request);
  return request;
}

function renderGymPanel(profile) {
  const region = GENERATION_CHALLENGES[profile.unlockedGeneration - 1];
  const badges = profile.gymBadges[region.generation] || [];
  const pokemonCount = uniquePokemonCount(profile);
  const collectionGoal = generationCollectionGoal(region.generation);
  const isTrialRegion = region.challengeLabel === "Island Trials";
  const progressName = isTrialRegion ? "trials cleared" : "badges earned";
  const challenges = region.leaders.map(([leader, type], index) => {
    const earned = badges.includes(index);
    const available = !earned && index === badges.length;
    const status = earned ? "Complete" : available ? "Challenge" : "Locked";
    return `<article class="game-card gym-card" data-gym-card data-generation="${region.generation}" data-challenge-index="${index}">
      <span class="game-card-icon" aria-hidden="true">${earned ? "🏅" : "🏟️"}</span>
      <h3>${index + 1}. ${escapeHTML(leader)}</h3>
      <p>${isTrialRegion ? "Island trial" : "Gym"} · ${escapeHTML(type)} type</p>
      <p>Recommended team power: ${gymPower(region.generation, index)}</p>
      <div class="gym-roster" aria-live="polite"><span class="gym-roster-loading">Loading Pokemon and base stats...</span></div>
      <button class="secondary-button" data-action="challenge-gym" data-generation="${region.generation}" data-challenge-index="${index}"${available ? "" : " disabled"}>${status}</button>
    </article>`;
  }).join("");
  const nextRequirement = region.generation < 9
    ? `Win all 8 challenges and collect at least ${collectionGoal} unique Pokemon to unlock Generation ${region.generation + 1}. Both are required.`
    : "You have reached the final generation.";
  return `<section class="panel generation-progress">
    <span class="eyebrow">Generation ${region.generation} · ${escapeHTML(region.region)}</span>
    <h2>${escapeHTML(region.challengeLabel)}</h2>
    <div class="progress-stats"><span class="stat-chip">${badges.length}/8 ${progressName}</span><span class="stat-chip">${pokemonCount}/${collectionGoal} unique Pokemon</span></div>
    <p class="helper-text">${nextRequirement}</p>
  </section>
  <div class="game-cards gym-grid">${challenges}</div>
  <p class="source-reference">Leader and Pokemon reference: <a href="https://bulbapedia.bulbagarden.net/wiki/Pokemon_Gyms" target="_blank" rel="noopener noreferrer">Bulbapedia · Pokémon Gyms</a>. Live base stats are supplied by PokeAPI.</p>`;
}

function renderTrainerBattle(profile) {
  if (!trainerBattle || trainerBattle.profileId !== profile.id) {
    return `<div class="battle-menu">
      <article class="battle-arena-preview"><span class="eyebrow">Trainer battle</span><h2>Take the next challenge</h2><p>Battle a rival team using your active Pokemon. Win battles to improve your trainer record.</p></article>
      <article class="game-card"><span class="game-card-icon" aria-hidden="true">⚔️</span><h3>Rival Trainer</h3><p>A randomized opponent with a balanced team.</p><button class="secondary-button" data-action="start-trainer-battle">Find a trainer</button></article>
      <article class="game-card"><span class="game-card-icon" aria-hidden="true">🏆</span><h3>Gym Challenges</h3><p>Earn regional badges and unlock new generations.</p><button class="secondary-button" data-action="navigate-view" data-view="gyms">View challenges</button></article>
    </div>`;
  }
  const battle = trainerBattle;
  const playerPercent = Math.max(0, Math.round((battle.player.hp / battle.player.maxHp) * 100));
  const opponentPercent = Math.max(0, Math.round((battle.opponent.hp / battle.opponent.maxHp) * 100));
  const finished = battle.status !== "active";
  return `<section class="battle-arena ${battle.status}">
    <div class="battle-topline"><span class="eyebrow">Rival trainer</span><span class="stat-chip">Turn ${battle.turn}</span></div>
    <div class="battle-combatants">
      <article class="battle-combatant player">
        <span class="battle-avatar">${STARTERS.find((starter) => starter.name === profile.starter)?.icon || "◉"}</span>
        <div><span>${escapeHTML(profile.name)}'s Pokemon</span><strong>${escapeHTML(battle.player.name)}</strong></div>
        <div class="battle-health"><span><b>HP ${battle.player.hp}/${battle.player.maxHp}</b></span><div><i style="width:${playerPercent}%"></i></div></div>
      </article>
      <article class="battle-combatant opponent">
        <span class="battle-avatar rival">⚔</span>
        <div><span>Rival team</span><strong>${escapeHTML(battle.opponent.name)}</strong></div>
        <div class="battle-health"><span><b>HP ${battle.opponent.hp}/${battle.opponent.maxHp}</b></span><div><i style="width:${opponentPercent}%"></i></div></div>
      </article>
    </div>
    <div class="battle-message" aria-live="polite">${escapeHTML(battle.message)}</div>
    ${finished
      ? `<div class="battle-actions"><button class="primary-button" data-action="start-trainer-battle">Battle again</button><button class="secondary-button" data-action="exit-trainer-battle">Exit battle</button></div>`
      : `<div class="battle-actions"><button class="primary-button" data-action="trainer-battle-attack">Attack</button><button class="secondary-button" data-action="exit-trainer-battle">Run away</button></div>`}
  </section>`;
}

function startTrainerBattle(profile) {
  const playerPokemon = profile.caught.find((pokemon) => profile.team.includes(pokemon.name)) || profile.caught[0];
  const opponents = ["Pidgey", "Rattata", "Machop", "Zubat", "Magnemite", "Eevee", "Growlithe", "Oddish"];
  const opponentName = opponents[(profile.unlockedGeneration + profile.caught.length) % opponents.length];
  const level = Math.max(5, profile.unlockedGeneration * 5);
  trainerBattle = {
    profileId: profile.id,
    status: "active",
    turn: 1,
    player: {
      name: playerPokemon?.name || profile.starter,
      hp: playerPokemon?.hp ?? getPokemonMaxHp(playerPokemon?.level ?? MIN_POKEMON_LEVEL),
      maxHp: playerPokemon?.maxHp ?? getPokemonMaxHp(playerPokemon?.level ?? MIN_POKEMON_LEVEL)
    },
    opponent: { name: opponentName, hp: level * 3, maxHp: level * 3 },
    message: `${opponentName} is ready. Choose your move!`
  };
  renderGameHub("battles");
}

function performTrainerAttack(profile) {
  if (!trainerBattle || trainerBattle.profileId !== profile.id || trainerBattle.status !== "active") return;
  const battle = trainerBattle;
  const playerDamage = 5 + Math.floor(Math.random() * 9) + Math.floor(profile.unlockedGeneration * 1.5);
  battle.opponent.hp = Math.max(0, battle.opponent.hp - playerDamage);
  if (battle.opponent.hp === 0) {
    battle.status = "won";
    battle.message = `Your ${battle.player.name} defeated ${battle.opponent.name}!`;
    updateActiveProfile({
      battlesWon: (profile.battlesWon || 0) + 1,
      coins: profile.coins + TRAINER_COIN_REWARD,
      level: getPlayerLevel(profile) + 25
    });
    renderGameHub("battles");
    showNotice(`Trainer battle won! You earned ${TRAINER_COIN_REWARD} coins.`, true);
    return;
  }
  const opponentDamage = 4 + Math.floor(Math.random() * 7) + Math.floor(profile.unlockedGeneration);
  battle.player.hp = Math.max(0, battle.player.hp - opponentDamage);
  if (battle.player.hp === 0) {
    battle.status = "lost";
    battle.message = `Your ${battle.player.name} is unable to battle.`;
  } else {
    battle.message = `You dealt ${playerDamage} damage. ${battle.opponent.name} countered with ${opponentDamage} damage!`;
  }
  battle.turn += 1;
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
    <div class="wild-encounter-info"><strong>${encounter.shiny ? "✨ " : ""}Pokemon ${escapeHTML(encounter.name)} found!</strong><span>◉ Level ${encounter.level}${specialLabel}${encounter.shiny ? " · Shiny" : ""}</span>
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
  const playerPercent = Math.max(0, Math.round((battle.player.hp / battle.player.maxHp) * 100));
  const opponentPercent = Math.max(0, Math.round((battle.opponent.hp / battle.opponent.maxHp) * 100));
  const isActive = battle.status === "active";
  const currentPokemon = profile.caught[battle.player.caughtIndex];
  const switchOptions = ableTeamMembers(profile, profile.caught, battle.player.caughtIndex);
  const hasAbleTeamPokemon = ableTeamMembers(profile).length > 0;
  const availableBalls = SHOP_ITEMS.filter((item) =>
    item.category === "capture" && profile.inventory[item.id] > 0
  );
  const menu = battle.menu || "";
  const activeMenu = isActive && menu === "bag"
    ? `${availableBalls.map((ball) => `<button class="battle-menu-item" data-action="catch-pokemon" data-ball="${ball.id}">${escapeHTML(ball.name)} <span>× ${profile.inventory[ball.id]}</span></button>`).join("") || `<p class="battle-menu-empty">Your Bag has no Poke Balls.</p><button class="battle-menu-item" data-action="open-mart">Buy Poke Balls</button>`}<button class="battle-menu-back" data-action="close-wild-menu">Back</button>`
    : isActive && menu === "pokemon"
      ? `${switchOptions.map(({ pokemon, index }) => `<button class="battle-menu-item" data-action="switch-wild-pokemon" data-index="${index}">${pokemon.shiny ? "✨ " : ""}${escapeHTML(pokemon.name)} <span>Lv. ${pokemon.level} · HP ${pokemon.hp}/${pokemon.maxHp}</span></button>`).join("") || `<p class="battle-menu-empty">No other able Pokemon in your team.</p>`}<button class="battle-menu-back" data-action="close-wild-menu">Back</button>`
      : "";
  const mainActions = isActive && !menu
    ? `<button class="battle-action-button" data-action="wild-attack">Fight</button><button class="battle-action-button" data-action="wild-bag">Bag</button><button class="battle-action-button battle-pokemon-action" data-action="wild-pokemon-menu">Pokemon</button><button class="battle-run-action" data-action="run-away">Run away</button>`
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
        <div class="battle-status-heading"><strong>${escapeHTML(encounter.name)}</strong><span>Lv. ${encounter.level}</span></div>
        <div class="battle-hp-row"><span>HP</span><div class="battle-hp-track"><i style="width:${opponentPercent}%"></i></div></div>
        <small>${battle.opponent.hp}/${battle.opponent.maxHp} HP</small>
      </article>
      <img class="battle-field-pokemon wild-field-pokemon${encounter.shiny ? " shiny" : ""}" src="${encounterArtwork(encounter)}" alt="${encounter.shiny ? "Shiny " : ""}${escapeHTML(encounter.name)}">
      <img class="battle-field-pokemon player-field-pokemon" src="${battlePokemonArtwork(currentPokemon)}" alt="${escapeHTML(battle.player.name)}">
      <article class="battle-status-card player-status">
        <span class="battle-kind">${escapeHTML(profile.name)}'s Pokemon</span>
        <div class="battle-status-heading"><strong>${escapeHTML(battle.player.name)}</strong><span>Lv. ${battle.player.level}</span></div>
        <div class="battle-hp-row"><span>HP</span><div class="battle-hp-track"><i style="width:${playerPercent}%"></i></div></div>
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
          <strong>${pokemon.shiny ? "✨ " : ""}${escapeHTML(pokemon.name)}</strong><span>Level ${pokemon.level} · HP ${pokemon.hp}/${pokemon.maxHp}</span>
        </button>`).join("")}</div>
        <button class="secondary-button switch-cancel" data-action="run-away">Run away</button>
      </section>
    </div>` : ""}
  </section>`;
}

function renderHubContent(profile) {
  if (activeView === "maps") {
    const location = LOCATIONS.find((item) => item.name === profile.currentMap) || LOCATIONS[0];
    const encounter = wildEncounter?.profileId === profile.id ? wildEncounter : null;
    const battle = wildBattle?.profileId === profile.id ? wildBattle : null;
    if (!selectedMapDetails) {
      return `<section class="panel map-picker" aria-labelledby="map-picker-title">
        <div class="map-picker-heading">
          <div><span class="eyebrow">Choose an area</span><h2 id="map-picker-title">Maps</h2></div>
          <span class="stat-chip">6 maps</span>
        </div>
        <div class="map-option-list">
          ${LOCATIONS.map((option, index) => `<button class="map-option${profile.currentMap === option.name ? " active" : ""}" data-action="choose-map" data-map="${escapeHTML(option.name)}" aria-pressed="${profile.currentMap === option.name}">
            <span class="map-option-art map-option-art-${index + 1}" aria-hidden="true">${option.icon}</span>
            <strong>${escapeHTML(option.name)}</strong>
            ${profile.currentMap === option.name ? '<span class="map-option-current">Current</span>' : ""}
          </button>`).join("")}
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
        <p class="encounter-pool-note">Generation ${profile.unlockedGeneration} base-stage Pokemon can appear here. Wild Pokemon are level 8–15; Legendary and Mythical Pokemon are level 70–100 and require player level ${LEGENDARY_MYTHICAL_MIN_PLAYER_LEVEL}. Shiny odds: 1 in ${SHINY_RATE.toLocaleString()}.</p>
        ${encounter && battle ? renderWildBattle(profile, encounter, battle) : ""}
        ${noPokemonFound && !encounter ? '<p class="empty-encounter-result" aria-live="polite">No Pokemon found.</p>' : ""}
        ${encounter && !battle ? renderWildEncounterCard(encounter) : ""}
        ${!battle ? `<button class="primary-button explore-button" data-action="explore-map"${encounterLoadingProfileId === profile.id ? " disabled" : ""}>${encounterLoadingProfileId === profile.id ? "Searching..." : "Explore Map"}</button>` : ""}
      </section>
    </div>`;
  }
  if (activeView === "gyms") return renderGymPanel(profile);
  if (activeView === "battles") return renderTrainerBattle(profile);
  if (activeView === "pokemon") return renderPokemonPanel(profile);
  if (activeView === "center") {
    const team = profile.caught.filter((pokemon) => profile.team.includes(pokemon.name));
    const needsHealing = team.some((pokemon) => pokemon.hp < pokemon.maxHp);
    return `<div class="panel center-panel">
      <span class="game-card-icon" aria-hidden="true">✚</span>
      <h2>Pokemon Center</h2>
      <p>Your current team: ${team.length} Pokemon. Healing is always free.</p>
      <button class="primary-button" data-action="heal-team">${needsHealing ? "Heal my team" : "Restore my team to full health"}</button>
      <div class="team-preview">${team.map((pokemon) => `<span class="stat-chip">${escapeHTML(pokemon.name)} · HP ${pokemon.hp}/${pokemon.maxHp}</span>`).join("")}</div>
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
    level: getPlayerLevel(profile) + 10,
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
    completeEvolution(caughtIndex, availableOptions[0]);
    return;
  }
  pendingEvolution = { caughtIndex, options: availableOptions };
  renderGameHub("pokemon", activePokemonTab);
}

function renderPokemonPanel(profile) {
  const tabs = [
    { id: "owned", label: "My Pokemon" },
    { id: "team", label: "My Team" },
    { id: "pokedex", label: "Pokedex" }
  ];
  let content = "";
  if (activePokemonTab === "pokedex") {
    content = `<div class="dex-panel">
      ${dexSelected ? "" : `<label class="sr-only" for="dex-search">Search the Pokedex</label>
      <input class="text-input" id="dex-search" type="search" placeholder="Search Pokemon by name or number" value="${escapeHTML(dexSearch)}">`}
      <div id="dex-results">${renderDexResults()}</div>
    </div>`;
  } else {
    const team = profile.team;
    const pokemon = activePokemonTab === "team"
      ? profile.caught.filter((item) => team.includes(item.name))
      : profile.caught;
    content = pokemon.length ? `<div class="pokemon-list">${pokemon.map((member) => {
      const onTeam = team.includes(member.name);
      const caughtIndex = profile.caught.indexOf(member);
      const showEvolutionChoices = pendingEvolution?.caughtIndex === caughtIndex;
      return `<div class="pokemon-item"><article class="pokemon-row">
        <img class="pokemon-ball" src="icons/pokeball-classic-64.png" alt="" aria-hidden="true">
        <div class="profile-info"><strong>${member.shiny ? "✨ " : ""}${escapeHTML(member.name)}</strong><span>Level ${member.level} · HP ${member.hp}/${member.maxHp}${member.shiny ? " · Shiny" : ""}${onTeam ? " · On your team" : ""}</span></div>
        <div class="pokemon-row-actions">
          ${activePokemonTab === "owned" ? `<button class="secondary-button" data-action="${onTeam ? "team-remove" : "team-add"}" data-species="${escapeHTML(member.name)}"${((onTeam && team.length <= 1) || (!onTeam && team.length >= 6)) ? " disabled" : ""}>${onTeam ? "Remove from team" : "Add to team"}</button>` : ""}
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
    }).join("")}</div>` : `<div class="empty-state">Your team is empty. Catch Pokemon and add them from My Pokemon.</div>`;
    if (activePokemonTab === "owned") {
      content += `<p class="helper-text">${team.length}/6 Pokemon on your team. Keep at least one Pokemon and no more than six on your team.</p>`;
    }
  }
  return `<div class="subnav">${tabs.map((tab) => `<button class="subnav-button${activePokemonTab === tab.id ? " active" : ""}" data-action="pokemon-tab" data-tab="${tab.id}">${tab.label}</button>`).join("")}</div>${content}`;
}

function dexResultMarkup() {
  if (dexError) return `<div class="notice">The Pokedex couldn't load. Check your internet connection and <button class="inline-button" data-action="dex-retry">try again</button>.</div>`;
  if (!dexEntries) return `<div class="empty-state">Loading Pokemon entries…</div>`;
  const query = dexSearch.trim().toLowerCase();
  const filtered = dexEntries.filter((entry) => !query ||
    entry.name.includes(query) || String(entry.id).includes(query));
  const pageCount = Math.max(1, Math.ceil(filtered.length / POKEDEX_PAGE_SIZE));
  dexPage = Math.min(dexPage, pageCount - 1);
  const page = filtered.slice(dexPage * POKEDEX_PAGE_SIZE, (dexPage + 1) * POKEDEX_PAGE_SIZE);
  if (!page.length) return `<div class="empty-state">No Pokemon match that search.</div>`;
  return `<div class="dex-grid">${page.map((entry) => `
    <button class="dex-entry" data-action="dex-detail" data-id="${entry.id}">
      <span class="dex-number">#${String(entry.id).padStart(3, "0")}</span>
      <img class="dex-thumb" src="pokedex-data/images/generation-${generationFor(entry.id)}/${String(entry.id).padStart(4, "0")}-${entry.name}.png" alt="${escapeHTML(formatPokemonName(entry.name))}" loading="lazy" onerror="this.remove()">
      <strong>${escapeHTML(formatPokemonName(entry.name))}</strong>
      <span class="dex-generation">Gen ${generationFor(entry.id)}</span>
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
    return `<button class="text-button" data-action="dex-back">← Back to Pokedex</button>
      <article class="dex-detail">
        ${image ? `<img src="${escapeHTML(image)}" alt="${escapeHTML(formatPokemonName(pokemon.name))}">` : ""}
        <div><span class="dex-number">#${String(pokemon.id).padStart(3, "0")} · Generation ${generationFor(pokemon.id)}</span>
        <h2>${escapeHTML(formatPokemonName(pokemon.name))}</h2>
        <p>${escapeHTML(description)}</p>
        <p><strong>Types:</strong> ${pokemon.types.map((entry) => escapeHTML(formatPokemonName(entry.type.name))).join(", ")}</p>
        <p><strong>Height:</strong> ${pokemon.height / 10} m · <strong>Weight:</strong> ${pokemon.weight / 10} kg</p>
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
        types: Array.isArray(entry.types)
          ? entry.types.filter((type) => typeof type === "string").map((type) => type.toLowerCase())
          : []
      })).filter((entry) => Number.isInteger(entry.id) && entry.id >= 1 &&
        entry.id <= MAX_POKEMON_ID && typeof entry.name === "string");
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
  if (activeView === "pokemon" && activePokemonTab === "pokedex") renderDexContent();
}

async function startWildEncounter() {
  const profile = getActiveProfile();
  const location = profile && LOCATIONS.find((item) => item.name === profile.currentMap);
  if (!profile || !location || encounterLoadingProfileId) return;
  const requestId = ++encounterRequestId;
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
    const candidates = species.filter((pokemon) => generationFor(pokemon.id) === generation);
    let pokemon = null;
    let pokemonSpecies = null;
    while (candidates.length && !pokemon) {
      const candidateIndex = Math.floor(Math.random() * candidates.length);
      const [candidate] = candidates.splice(candidateIndex, 1);
      const details = await loadPokemonSpeciesDetails(candidate.id);
      if (requestId !== encounterRequestId || activeProfileId !== profile.id) return;
      const legendaryOrMythical = details.is_legendary || details.is_mythical;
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

function performWildAttack(profile) {
  if (!wildBattle || wildBattle.profileId !== profile.id || wildBattle.status !== "active" ||
    wildEncounter?.profileId !== profile.id) return;
  const battle = wildBattle;
  const playerDamage = 5 + Math.floor(Math.random() * 9) + Math.floor(battle.player.level / 2);
  battle.opponent.hp = Math.max(0, battle.opponent.hp - playerDamage);
  if (battle.opponent.hp === 0) {
    battle.status = "won";
    battle.message = `${battle.player.name} defeated wild ${battle.opponent.name}! You can try to catch it now.`;
    renderGameHub("maps");
    return;
  }
  const opponentDamage = 3 + Math.floor(Math.random() * 7) + Math.floor(wildEncounter.level / 5);
  battle.player.hp = Math.max(0, battle.player.hp - opponentDamage);
  const caught = profile.caught.map((pokemon, index) =>
    index === battle.player.caughtIndex ? { ...pokemon, hp: battle.player.hp } : pokemon
  );
  updateActiveProfile({ caught });
  if (battle.player.hp === 0) {
    const hasAvailablePokemon = ableTeamMembers(profile, caught, battle.player.caughtIndex).length > 0;
    if (hasAvailablePokemon) {
      battle.status = "switch";
      battle.message = `${battle.player.name} fainted! Choose another Pokemon from your team.`;
    } else {
      battle.status = "lost";
      battle.message = `All of your team Pokemon have fainted. Heal at the Pokemon Center before trying again.`;
    }
  } else {
    battle.message = `${battle.player.name} dealt ${playerDamage} damage. Wild ${battle.opponent.name} countered with ${opponentDamage} damage!`;
  }
  battle.turn += 1;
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

function renderDexContent() {
  const results = screen.querySelector("#dex-results");
  if (results) results.innerHTML = renderDexResults();
}

function renderShopPanel(profile, premium = false) {
  const items = SHOP_ITEMS.filter((item) => premium || item.tier === 1);
  return `<section class="panel shop-panel">
    <div class="shop-heading"><div><span class="eyebrow">${premium ? "Advanced supplies" : "Everyday supplies"}</span><h2>${premium ? "Super Pokemart" : "Poke Mart"}</h2></div><span class="coin-balance">🪙 ${profile.coins} coins</span></div>
    <div class="shop-item-list">${items.map((item) => `<article class="shop-item">
      <div><strong>${escapeHTML(item.name)}</strong><span>${item.category === "capture" ? "Capture item" : item.category === "training" ? "Training item" : "Evolution item"} · Owned: ${profile.inventory[item.id] || 0}</span></div>
      <div class="shop-item-actions"><span>${item.price} coins</span><button class="secondary-button" data-action="buy-item" data-item="${item.id}"${profile.coins < item.price ? " disabled" : ""}>Buy</button></div>
    </article>`).join("")}</div>
  </section>`;
}

function renderBagPanel(profile) {
  const items = SHOP_ITEMS.filter((item) => profile.inventory[item.id] > 0);
  return `<section class="panel shop-panel">
    <div class="shop-heading"><div><span class="eyebrow">Your supplies</span><h2>Bag</h2></div><span class="coin-balance">🪙 ${profile.coins} coins</span></div>
    ${items.length ? `<div class="shop-item-list">${items.map((item) => `<article class="shop-item"><div><strong>${escapeHTML(item.name)}</strong><span>${item.category === "evolution" ? "Evolution item" : item.category === "training" ? "Training item" : "Capture item"}</span></div><strong class="item-quantity">× ${profile.inventory[item.id]}</strong></article>`).join("")}</div>` : `<div class="empty-state">Your bag is empty. Visit the Poke Mart to stock up.</div>`}
  </section>`;
}

function renderTrainerPanel(profile) {
  const tabs = [
    { id: "mart", label: "Poke Mart" },
    { id: "supermart", label: "Super Pokemart" },
    { id: "market", label: "Pokemons Market" },
    { id: "bag", label: "Bag" },
    { id: "profile", label: "My Profile" },
    { id: "statistics", label: "Statistics" },
    { id: "ranking", label: "Ranking" }
  ];
  let content;
  if (activeTrainerTab === "profile") {
    content = `<form class="panel" id="trainer-profile-form">
      <label class="form-label" for="profile-name">Trainer name</label>
      <input class="text-input" id="profile-name" name="name" maxlength="24" value="${escapeHTML(profile.name)}" required>
      <button class="primary-button" type="submit">Save profile</button>
    </form>`;
  } else if (activeTrainerTab === "statistics") {
    content = `<div class="stats-grid">
      <div class="stat-card"><strong>${uniquePokemonCount(profile)}</strong><span>Unique Pokemon caught</span></div>
      <div class="stat-card"><strong>${profile.team.length}/6</strong><span>Team size</span></div>
      <div class="stat-card"><strong>${profile.visitedMaps.length}</strong><span>Maps visited</span></div>
      <div class="stat-card"><strong>${profile.battlesWon || 0}</strong><span>Battles won</span></div>
    </div>`;
  } else if (activeTrainerTab === "ranking") {
    content = `<div class="panel"><h2>Ranking</h2><p class="helper-text">Online rankings aren't connected yet. Your profile stays saved on this device.</p></div>`;
  } else if (activeTrainerTab === "mart") {
    content = renderShopPanel(profile);
  } else if (activeTrainerTab === "supermart") {
    content = renderShopPanel(profile, true);
  } else if (activeTrainerTab === "bag") {
    content = renderBagPanel(profile);
  } else if (activeTrainerTab === "market") {
    content = `<div class="panel"><h2>Pokemons Market</h2><p>Pokemon trading isn't available yet.</p></div>`;
  } else {
    const title = tabs.find((tab) => tab.id === activeTrainerTab)?.label || "Shop";
    content = `<div class="panel shop-panel"><span class="game-card-icon" aria-hidden="true">🛍️</span><h2>${title}</h2><p>Shop inventory, currency, and trading aren't available yet.</p></div>`;
  }
  return `<div class="subnav trainer-subnav">${tabs.map((tab) => `<button class="subnav-button${activeTrainerTab === tab.id ? " active" : ""}" data-action="trainer-tab" data-tab="${tab.id}">${tab.label}</button>`).join("")}</div>${content}`;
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
    battles: "Battles",
    gyms: "Gym Challenges",
    pokemon: "Pokemon",
    center: "Pokemon Center",
    trainer: "Trainer"
  };
  screen.innerHTML = `<div class="hub-layout view-${activeView}">
    <aside class="hub-sidebar">
      <div class="hub-trainer"><span class="trainer-avatar">♙</span><div><strong>${escapeHTML(profile.name)}</strong><span>Pokemon Trainer</span></div></div>
      <nav class="hub-navigation" aria-label="Game menu">
        ${[
          ["dashboard", "⌂", "Overview"],
          ["maps", "▧", "Maps"],
          ["battles", "⚔", "Battles"],
          ["gyms", "🏆", "Gyms"],
          ["pokemon", "◉", "Pokemon"],
          ["center", "✚", "Pokemon Center"],
          ["trainer", "♙", "Trainer"]
        ].map(([id, icon, label]) => `<button class="hub-nav-button${activeView === id ? " active" : ""}" data-action="navigate-view" data-view="${id}"><span>${icon}</span>${label}</button>`).join("")}
      </nav>
      <button class="back-button hub-exit" data-action="home">← Main menu</button>
    </aside>
    <section class="hub-main">
      <header class="hub-heading"><div><span class="eyebrow">Your adventure</span><h1>${headings[activeView]}</h1></div><div class="hub-heading-stats"><span class="stat-chip">📍 ${escapeHTML(profile.currentMap)}</span><span class="stat-chip">🪙 ${profile.coins} coins</span></div></header>
      <div id="hub-content">${renderHubContent(profile)}</div>
    </section>
  </div>`;
  if (activeView === "gyms") hydrateGymRosters(profile.unlockedGeneration);
  if (activeView === "pokemon" && activePokemonTab === "pokedex" && !dexEntries) loadPokedex();
}

async function hydrateGymRosters(generation) {
  const cards = screen.querySelectorAll("[data-gym-card]");
  await Promise.all([...cards].map(async (card) => {
    const challengeIndex = Number(card.dataset.challengeIndex);
    const roster = await loadGymRoster(generation, challengeIndex);
    const rosterElement = card.querySelector(".gym-roster");
    if (!rosterElement) return;
    rosterElement.innerHTML = roster.map((pokemon) => {
      if (!pokemon.stats) return `<div class="gym-pokemon"><strong>${escapeHTML(pokemon.name)}</strong><span class="gym-stat-unavailable">Stats unavailable</span></div>`;
      const stats = pokemon.stats;
      return `<div class="gym-pokemon">
        <div class="gym-pokemon-heading"><strong>${escapeHTML(pokemon.name)}</strong><span>${pokemon.types.map((type) => escapeHTML(type)).join(" / ")}</span></div>
        <div class="gym-stats"><span>HP ${stats.hp}</span><span>Atk ${stats.attack}</span><span>Def ${stats.defense}</span><span>SpA ${stats.spAtk}</span><span>SpD ${stats.spDef}</span><span>Spe ${stats.speed}</span></div>
      </div>`;
    }).join("");
  }));
}

function openProfile(profile) {
  activeProfileId = profile.id;
  activeView = "dashboard";
  activePokemonTab = "owned";
  activeTrainerTab = "profile";
  pendingEvolution = null;
  wildEncounter = null;
  wildBattle = null;
  noPokemonFound = false;
  selectedMapDetails = false;
  encounterRequestId += 1;
  encounterLoadingProfileId = "";
  renderGameHub();
}

screen.addEventListener("click", (event) => {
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
      renderGameHub(target.dataset.view);
      break;
    case "pokemon-tab":
      renderGameHub("pokemon", target.dataset.tab);
      break;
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
      if (profile.coins < item.price) {
        showNotice("You don't have enough coins for that item.");
        break;
      }
      updateActiveProfile({
        coins: profile.coins - item.price,
        inventory: { ...profile.inventory, [item.id]: (profile.inventory[item.id] || 0) + 1 }
      });
      renderGameHub("trainer", activePokemonTab, activeTrainerTab);
      showNotice(`Bought ${item.name}.`, true);
      break;
    }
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
        level: getPlayerLevel(profile) + 1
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
    case "wild-attack": {
      const profile = getActiveProfile();
      if (profile) performWildAttack(profile);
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
      const canSwitch = wildBattle?.status === "switch" ||
        (wildBattle?.status === "active" && wildBattle.menu === "pokemon");
      if (!profile || !wildBattle || wildBattle.profileId !== profile.id || !canSwitch ||
        !Number.isInteger(caughtIndex) || !pokemon || caughtIndex === wildBattle.player.caughtIndex ||
        !profile.team.includes(pokemon.name) || profile.caught.findIndex((member) => member.name === pokemon.name) !== caughtIndex ||
        pokemon.hp <= 0) break;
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
        message: `${pokemon.name}, you're up!`
      };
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
        ? 1
        : ball.catchRate * healthMultiplier * (wildEncounter.legendaryOrMythical ? 0.5 : 1);
      if (Math.random() >= catchRate) {
        updateActiveProfile({ inventory });
        const message = `${wildEncounter.name} broke free! Try again or leave it.`;
        wildEncounter = { ...wildEncounter, message };
        wildBattle = { ...wildBattle, menu: "", message };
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
      updateActiveProfile({
        caught,
        seenPokemon,
        inventory,
        team: addedToTeam ? [...profile.team, caughtPokemon.name] : profile.team,
        level: getPlayerLevel(profile) + 5,
        ...(unlockedGeneration ? { unlockedGeneration } : {})
      });
      wildEncounter = null;
      wildBattle = null;
      noPokemonFound = false;
      renderGameHub("maps");
      if (unlockedGeneration) {
        showNotice(`You caught ${caughtPokemon.shiny ? "a Shiny " : ""}${caughtPokemon.name}. Generation ${unlockedGeneration} is now unlocked!`, true);
      } else {
        showNotice(
          `You caught ${caughtPokemon.shiny ? "a Shiny " : ""}${caughtPokemon.name}${addedToTeam ? " and added it to your team" : " and added it to your collection"}.`,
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
      if (!profile || !region || generation !== profile.unlockedGeneration ||
        !Number.isInteger(challengeIndex) || challengeIndex < 0 || challengeIndex >= 8) break;
      const badges = profile.gymBadges[generation] || [];
      if (badges.includes(challengeIndex) || challengeIndex !== badges.length) break;
      const team = profile.caught.filter((pokemon) => profile.team.includes(pokemon.name));
      const teamPower = team.reduce((total, pokemon) => total + (Number.isFinite(pokemon.level) ? pokemon.level : 1), 0);
      const requiredPower = gymPower(generation, challengeIndex);
      if (teamPower < requiredPower) {
        showNotice(`Your team power is ${teamPower}; this challenge requires ${requiredPower}. Catch and train more Pokemon.`);
        break;
      }
      const gymBadges = { ...profile.gymBadges, [generation]: [...badges, challengeIndex] };
      const unlockedGeneration = nextGenerationIfReady(profile, { gymBadges });
      updateActiveProfile({
        gymBadges,
        coins: profile.coins + GYM_COIN_REWARD,
        level: getPlayerLevel(profile) + 50,
        ...(unlockedGeneration ? { unlockedGeneration } : {})
      });
      renderGameHub("gyms");
      if (unlockedGeneration) {
        showNotice(`You earned the final ${region.region} badge and ${GYM_COIN_REWARD} coins. Generation ${unlockedGeneration} is now unlocked!`, true);
      } else if (challengeIndex === 7 && generation < 9) {
        showNotice(`Final ${region.region} challenge complete. You earned ${GYM_COIN_REWARD} coins and still need ${generationCollectionGoal(generation)} unique Pokemon to unlock the next generation.`, true);
      } else {
        showNotice(`You defeated ${region.leaders[challengeIndex][0]}, earned a badge, and received ${GYM_COIN_REWARD} coins!`, true);
      }
      break;
    }
    case "battle-mode":
    case "start-trainer-battle": {
      const profile = getActiveProfile();
      if (profile) startTrainerBattle(profile);
      break;
    }
    case "trainer-battle-attack": {
      const profile = getActiveProfile();
      if (profile) performTrainerAttack(profile);
      break;
    }
    case "exit-trainer-battle":
      trainerBattle = null;
      renderGameHub("battles");
      break;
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
    case "heal-team": {
      const profile = getActiveProfile();
      if (!profile) break;
      updateActiveProfile({
        caught: profile.caught.map((pokemon) => profile.team.includes(pokemon.name)
          ? { ...pokemon, hp: pokemon.maxHp }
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
    updateActiveProfile({ name });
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
    caught: [createPokemon(selectedStarter)],
    seenPokemon: [selectedStarter.toLowerCase()],
    team: [selectedStarter],
    coins: 1000,
    inventory: { ...DEFAULT_INVENTORY },
    unlockedGeneration: 1,
    gymBadges: {},
    currentMap: "Forest Map",
    visitedMaps: []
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
});

screen.addEventListener("change", (event) => {
  if (event.target.id !== "language-select") return;
  try {
    localStorage.setItem(LANGUAGE_KEY, event.target.value);
    showNotice(`${event.target.value} saved as your preferred language. Game text is currently available in English.`, true);
  } catch (error) {
    console.error("Could not save language preference.", error);
    showNotice("Your language preference could not be saved in this browser.");
  }
});

renderHome();
