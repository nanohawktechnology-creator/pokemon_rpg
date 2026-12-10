const STORAGE_KEY = "pokemon-rpg-profiles";
const LANGUAGE_KEY = "pokemon-rpg-language";
const STARTERS = [
  { name: "Bulbasaur", type: "Grass / Poison", icon: "🌱" },
  { name: "Charmander", type: "Fire", icon: "🔥" },
  { name: "Squirtle", type: "Water", icon: "💧" }
];
const LANGUAGES = ["English", "Spanish", "French", "Japanese", "Chinese", "Portuguese", "German"];
const LOCATIONS = [
  { name: "Forests & Jungles", icon: "🌳", description: "Wind through dense forests like Viridian Forest or Eterna Forest, where Bug-, Grass-, and Poison-type Pokemon hide in tall grass.", types: ["bug", "grass", "poison"] },
  { name: "Caves & Tunnels", icon: "🪨", description: "Explore Mt. Moon, Rock Tunnel, and other underground routes with Rock-, Ground-, and Zubat-line Pokemon.", types: ["rock", "ground", "poison", "flying"] },
  { name: "Volcanoes & Fiery Areas", icon: "🌋", description: "Visit volcanic places like Mt. Ember and Stark Mountain, home to Fire-, Rock-, and Ground-type Pokemon.", types: ["fire", "rock", "ground"] },
  { name: "Ice Caves & Snowfields", icon: "❄️", description: "Search frozen places like Seafoam Islands and Frost Cavern for Ice- and Water-type Pokemon.", types: ["ice", "water"] },
  { name: "Mountains & Canyons", icon: "⛰️", description: "Climb rocky highlands like Mt. Coronet, where rare Dragon-type Pokemon may be found.", types: ["rock", "ground", "dragon", "flying"] },
  { name: "Water Bodies & Underwater", icon: "🌊", description: "Explore oceans, lakes, rivers, and underwater routes for Water-type Pokemon.", types: ["water"] },
  { name: "Deserts & Wastelands", icon: "🏜️", description: "Cross arid routes like Hoenn's Route 111 to find Ground-, Rock-, and Steel-type Pokemon.", types: ["ground", "rock", "steel"] },
  { name: "Swamps & Marshes", icon: "🐸", description: "Wade through wetlands like the Great Marsh, where Water-, Poison-, and Grass-type Pokemon gather.", types: ["water", "poison", "grass", "ground"] },
  { name: "Meadows, Plains & Beaches", icon: "🌼", description: "Roam open grasslands, flower fields, and sandy shores with Pokemon suited to each habitat.", types: ["normal", "bug", "grass", "fairy", "flying"] },
  { name: "Mansions & Abandoned Buildings", icon: "🏚️", description: "Explore places like the Pokemon Mansion and Old Chateau for Ghost-, Poison-, and Psychic-type Pokemon.", types: ["ghost", "poison", "psychic"] },
  { name: "Towers & Burial Grounds", icon: "🗼", description: "Climb memorial sites like Pokemon Tower and Lost Tower, known for Ghost- and Psychic-type Pokemon.", types: ["ghost", "psychic", "dark"] },
  { name: "Ruins & Temples", icon: "🏛️", description: "Uncover ancient sites like the Ruins of Alph, where mysterious and rare Pokemon await.", types: ["psychic", "rock", "steel", "ghost"] },
  { name: "Power Plants & Factories", icon: "⚡", description: "Search industrial sites like the Kanto Power Plant and Fuego Ironworks for Electric- and Steel-type Pokemon.", types: ["electric", "steel", "poison"] },
  { name: "Villainous Team Bases", icon: "🕵️", description: "Navigate secret hideouts and labs filled with locked doors, puzzles, and trainer battles.", types: ["poison", "dark", "fighting"] },
  { name: "Victory Roads", icon: "🏆", description: "Take on the final dungeon before the Pokemon League, with challenging terrain and rare encounters.", types: ["rock", "ground", "water", "dragon"] },
  { name: "Safari Zones & Parks", icon: "🦌", description: "Explore special preserves like the Kanto Safari Zone and Great Marsh for unusual Pokemon.", types: ["normal", "grass", "bug", "water"] },
  { name: "Dimensions & Special Realms", icon: "🌀", description: "Visit otherworldly places like the Distortion World and Ultra Space with unique encounters.", types: ["psychic", "dragon", "ghost", "fairy"] }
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
  Forest: "Forests & Jungles",
  Fire: "Volcanoes & Fiery Areas",
  Mansion: "Mansions & Abandoned Buildings",
  Factory: "Power Plants & Factories",
  Ice: "Ice Caves & Snowfields",
  Cave: "Caves & Tunnels"
};
const POKEMON_API = "https://pokeapi.co/api/v2";
const MAX_POKEMON_ID = 1025;
const POKEDEX_PAGE_SIZE = 30;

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
let encounterLoadingProfileId = "";
let encounterRequestId = 0;
const typePokemonCache = new Map();
let dexEntries = null;
let dexError = "";
let dexPage = 0;
let dexSearch = "";
let dexSelected = null;
let dexDetails = null;
let dexDetailRequestId = 0;
const gymRosterCache = new Map();
let trainerBattle = null;

function getProfiles() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter((profile) =>
      profile && typeof profile.id === "string" && typeof profile.name === "string" &&
      STARTERS.some((starter) => starter.name === profile.starter)
    ).map((profile) => {
      const caught = Array.isArray(profile.caught)
        ? profile.caught.filter((pokemon) => pokemon && typeof pokemon.name === "string")
        : [{ name: profile.starter, level: 5, hp: 20, maxHp: 20 }];
      const team = Array.isArray(profile.team)
        ? [...new Set(profile.team.filter((name) => typeof name === "string"))].filter((name) =>
          caught.some((pokemon) => pokemon.name === name)
        ).slice(0, 6)
        : [profile.starter];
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
          : "Forests & Jungles"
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

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function renderHome() {
  encounterRequestId += 1;
  encounterLoadingProfileId = "";
  wildEncounter = null;
  screen.innerHTML = `
    <div class="home-layout">
      <div class="hero">
        <span class="eyebrow">A brand new journey</span>
        <h1>Every great story starts with <span>you.</span></h1>
        <p class="hero-copy">Choose your path, meet your first partner, and set off on an adventure that's yours to make.</p>
        <div class="adventure-card">
          <span class="orbit-star one">✦</span><span class="orbit-star two">✧</span>
          <span class="adventure-emblem" aria-hidden="true">✦</span>
          <h2>Your next adventure awaits</h2>
          <p>One trainer. One partner. A whole world ahead.</p>
        </div>
      </div>
      <nav class="menu-card" aria-label="Main menu">
        <button class="menu-button" data-action="load"><span class="menu-label"><span class="menu-icon">▣</span><strong>Load Game</strong></span><span class="arrow">›</span></button>
        <button class="menu-button" data-action="new"><span class="menu-label"><span class="menu-icon">✚</span><strong>New Game</strong></span><span class="arrow">›</span></button>
        <button class="menu-button subtle" data-action="users"><span class="menu-label"><span class="menu-icon">♙</span><strong>Users</strong></span><span class="arrow">›</span></button>
        <button class="menu-button subtle" data-action="sync"><span class="menu-label"><span class="menu-icon">⟳</span><strong>Sync</strong></span><span class="arrow">›</span></button>
        <button class="menu-button subtle" data-action="settings"><span class="menu-label"><span class="menu-icon">⚙</span><strong>Language</strong></span><span class="arrow">›</span></button>
      </nav>
    </div>`;
}

function renderNewGame() {
  selectedStarter = "";
  screen.innerHTML = `
    <div class="page-layout">
      <div class="page-heading">
        <div><span class="eyebrow">A new beginning</span><h1>Create your profile</h1><p>First, tell us what to call you.</p></div>
        <button class="back-button" data-action="home">← Menu</button>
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
                <span class="starter-emoji" aria-hidden="true">${starter.icon}</span>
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
        <button class="back-button" data-action="home">← Menu</button>
      </div>
      <div class="panel">
        ${profiles.length ? `<div class="profile-list">${profiles.map((profile) => {
          const starter = STARTERS.find((item) => item.name === profile.starter);
          const created = new Date(profile.createdAt);
          const date = Number.isNaN(created.getTime()) ? "" : created.toLocaleDateString();
          return `<div class="profile-row">
            <div class="profile-info"><strong>${escapeHTML(profile.name)}</strong><span>${starter.icon} ${starter.name}${date ? ` · Started ${date}` : ""}</span></div>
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
        <div><span class="eyebrow">Preferences</span><h1>Language</h1><p>Choose your preferred language.</p></div>
        <button class="back-button" data-action="home">← Menu</button>
      </div>
      <div class="panel">
        <label class="setting-row" for="language-select">
          <span class="setting-copy"><strong>Display language</strong><span>English is selected by default.</span></span>
          <select class="language-select" id="language-select" aria-label="Display language">
            ${LANGUAGES.map((language) => `<option${language === currentLanguage ? " selected" : ""}>${language}</option>`).join("")}
          </select>
        </label>
      </div>
      <div class="notice">Your language preference is saved on this device. Game text is currently available in English.</div>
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
        <button class="back-button" data-action="home">← Menu</button>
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
  return new Set(profile.caught.map((pokemon) => pokemon.name.toLowerCase())).size;
}

function generationCollectionGoal(generation) {
  return generation * 75;
}

function nextGenerationIfReady(profile, progress = {}) {
  const generation = profile.unlockedGeneration;
  const gymBadges = progress.gymBadges || profile.gymBadges;
  const caught = progress.caught || profile.caught;
  const badges = gymBadges[generation] || [];
  if (generation >= 9 || badges.length < 8 ||
    uniquePokemonCount({ caught }) < generationCollectionGoal(generation)) {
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
    player: { name: playerPokemon?.name || profile.starter, hp: playerPokemon?.hp || 20, maxHp: playerPokemon?.maxHp || 20 },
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
    updateActiveProfile({ battlesWon: (profile.battlesWon || 0) + 1 });
    renderGameHub("battles");
    showNotice("Trainer battle won!", true);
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

function renderHubContent(profile) {
  if (activeView === "maps") {
    const location = LOCATIONS.find((item) => item.name === profile.currentMap) || LOCATIONS[0];
    const encounter = wildEncounter?.profileId === profile.id ? wildEncounter : null;
    const region = REGION_MAPS.find((item) => item.generation === profile.unlockedGeneration) || REGION_MAPS[0];
    return `<div>
      <section class="region-map-panel panel">
        <div class="region-map-heading">
          <div><span class="eyebrow">Regional map</span><h2>Generation ${region.generation} · ${escapeHTML(region.region)}</h2><p>${escapeHTML(region.subtitle)} · ${escapeHTML(region.group)} collection</p></div>
          <span class="region-generation">G${region.generation}</span>
        </div>
        <div class="region-map-art" role="img" aria-label="Stylized map of ${escapeHTML(region.region)}">
          <span class="map-route route-one"></span><span class="map-route route-two"></span>
          ${region.locations.slice(0, 5).map((place, index) => `<span class="map-location map-location-${index + 1}"><i></i>${escapeHTML(place)}</span>`).join("")}
        </div>
      </section>
      <div class="region-map-grid" aria-label="Pokemon region maps">
        ${REGION_MAPS.map((item) => `<article class="region-map-card${item.generation === region.generation ? " active" : ""}">
          <div class="region-card-heading"><span class="region-number">G${item.generation}</span><span>${escapeHTML(item.group)}</span></div>
          <h3>${escapeHTML(item.region)}</h3>
          <p>${escapeHTML(item.subtitle)}</p>
          <div class="region-place-list">${item.locations.slice(0, 3).map((place) => `<span>${escapeHTML(place)}</span>`).join("")}</div>
        </article>`).join("")}
      </div>
      <section class="panel exploration-panel" aria-live="polite">
        <div class="exploration-intro"><span class="game-card-icon" aria-hidden="true">${location.icon}</span><div><span class="eyebrow">Current habitat · Generation ${profile.unlockedGeneration}</span><h2>${escapeHTML(location.name)}</h2><p>${location.description}</p></div></div>
        ${encounter ? `<div class="wild-encounter">
          <span class="pokemon-ball" aria-hidden="true">◉</span>
          <div class="wild-encounter-info"><strong>A wild ${escapeHTML(encounter.name)} appeared!</strong><span>Generation ${encounter.generation} · Level ${encounter.level}</span>${encounter.message ? `<p class="helper-text">${escapeHTML(encounter.message)}</p>` : ""}</div>
          <div class="encounter-actions"><button class="secondary-button" data-action="catch-pokemon">Try to catch</button><button class="secondary-button" data-action="run-away">Run away</button></div>
        </div>` : `<button class="secondary-button explore-button" data-action="explore-map"${encounterLoadingProfileId === profile.id ? " disabled" : ""}>${encounterLoadingProfileId === profile.id ? "Searching..." : "Explore this area"}</button>`}
      </section>
      <div class="game-cards">${LOCATIONS.map((location) => `
      <article class="game-card">
        <span class="game-card-icon" aria-hidden="true">${location.icon}</span>
        <h3>${escapeHTML(location.name)}</h3>
        <p>${location.description}</p>
        <button class="secondary-button" data-action="choose-map" data-map="${escapeHTML(location.name)}">${profile.currentMap === location.name ? "Current map" : "Choose map"}</button>
      </article>`).join("")}</div></div>`;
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
  return `<div class="dashboard-grid">
    <article class="game-card welcome-card"><span class="eyebrow">Welcome back</span><h2>${escapeHTML(profile.name)}'s adventure</h2><p>Your partner ${starter.icon} ${starter.name} is ready to go.</p><span class="stat-chip">Current map · ${escapeHTML(profile.currentMap)}</span></article>
    <button class="game-card dashboard-link" data-action="navigate-view" data-view="maps"><span class="game-card-icon">🗺️</span><h3>Explore Maps</h3><p>Choose from ${LOCATIONS.length} habitats.</p></button>
    <button class="game-card dashboard-link" data-action="navigate-view" data-view="pokemon"><span class="game-card-icon">🔴</span><h3>Pokemon</h3><p>View your Pokemon, team, and Pokedex.</p></button>
    <button class="game-card dashboard-link" data-action="navigate-view" data-view="battles"><span class="game-card-icon">⚔️</span><h3>Battles</h3><p>Gym and trainer battles.</p></button>
    <button class="game-card dashboard-link" data-action="navigate-view" data-view="center"><span class="game-card-icon">✚</span><h3>Pokemon Center</h3><p>Heal your team for free.</p></button>
    <button class="game-card dashboard-link" data-action="navigate-view" data-view="trainer"><span class="game-card-icon">♙</span><h3>Trainer</h3><p>Shops, profile, stats, and ranking.</p></button>
  </div>`;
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
      return `<article class="pokemon-row">
        <span class="pokemon-ball" aria-hidden="true">◉</span>
        <div class="profile-info"><strong>${escapeHTML(member.name)}</strong><span>Level ${member.level} · HP ${member.hp}/${member.maxHp}${onTeam ? " · On your team" : ""}</span></div>
        ${activePokemonTab === "owned" ? `<button class="secondary-button" data-action="${onTeam ? "team-remove" : "team-add"}" data-species="${escapeHTML(member.name)}">${onTeam ? "Remove from team" : "Add to team"}</button>` : ""}
      </article>`;
    }).join("")}</div>` : `<div class="empty-state">Your team is empty. Catch Pokemon and add them from My Pokemon.</div>`;
    if (activePokemonTab === "owned") {
      content += `<p class="helper-text">${team.length}/6 Pokemon on your team. Your starter is your first caught Pokemon.</p>`;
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

async function loadPokedex() {
  if (dexEntries || !navigator.onLine) {
    if (!dexEntries && !navigator.onLine) dexError = "You're offline. Connect to the internet to load the Pokedex.";
    if (activeView === "pokemon" && activePokemonTab === "pokedex") renderDexContent();
    return;
  }
  dexError = "";
  try {
    const response = await fetch(`${POKEMON_API}/pokemon?limit=${MAX_POKEMON_ID}`);
    if (!response.ok) throw new Error(`Pokedex request failed with status ${response.status}`);
    const result = await response.json();
    dexEntries = result.results.map((entry) => {
      const id = Number(entry.url.match(/\/pokemon\/(\d+)\/?$/)?.[1]);
      return { id, name: entry.name };
    }).filter((entry) => entry.id >= 1 && entry.id <= MAX_POKEMON_ID);
  } catch (error) {
    console.error("Could not load the Pokedex.", error);
    dexError = "The Pokedex service couldn't be reached.";
  }
  if (activeView === "pokemon" && activePokemonTab === "pokedex") renderDexContent();
}

async function loadPokemonByType(type) {
  if (typePokemonCache.has(type)) return typePokemonCache.get(type);
  const request = (async () => {
    const response = await fetch(`${POKEMON_API}/type/${encodeURIComponent(type)}`);
    if (!response.ok) throw new Error(`Could not load ${type}-type Pokemon: ${response.status}`);
    const result = await response.json();
    if (!Array.isArray(result.pokemon)) throw new Error(`Invalid ${type}-type Pokemon response.`);
    return result.pokemon.map((entry) => {
      const id = Number(entry.pokemon.url.match(/\/pokemon\/(\d+)\/?$/)?.[1]);
      return { id, name: entry.pokemon.name };
    }).filter((entry) => entry.id >= 1 && entry.id <= MAX_POKEMON_ID);
  })();
  typePokemonCache.set(type, request);
  try {
    return await request;
  } catch (error) {
    typePokemonCache.delete(type);
    throw error;
  }
}

async function startWildEncounter() {
  const profile = getActiveProfile();
  const location = profile && LOCATIONS.find((item) => item.name === profile.currentMap);
  if (!profile || !location || encounterLoadingProfileId) return;
  const requestId = ++encounterRequestId;
  encounterLoadingProfileId = profile.id;
  renderGameHub("maps");
  let notice = "";
  try {
    const typedPokemon = await Promise.all(location.types.map(loadPokemonByType));
    if (requestId !== encounterRequestId || activeProfileId !== profile.id) return;
    const pokemonById = new Map(typedPokemon.flat().map((pokemon) => [pokemon.id, pokemon]));
    const caughtNames = new Set(profile.caught.map((pokemon) => pokemon.name.toLowerCase()));
    const candidates = [...pokemonById.values()].filter((pokemon) =>
      generationFor(pokemon.id) <= profile.unlockedGeneration &&
      !caughtNames.has(formatPokemonName(pokemon.name).toLowerCase())
    );
    if (!candidates.length) {
      notice = "No uncaught Pokemon from your unlocked generations were found in this habitat. Try another map.";
    } else {
      const pokemon = candidates[Math.floor(Math.random() * candidates.length)];
      const generation = generationFor(pokemon.id);
      const level = Math.floor(Math.random() * 7) + 2 + (generation - 1) * 3;
      wildEncounter = {
        profileId: profile.id,
        name: formatPokemonName(pokemon.name),
        generation,
        level,
        message: ""
      };
    }
  } catch (error) {
    console.error("Could not load wild Pokemon for this habitat.", error);
    notice = "Wild Pokemon couldn't be loaded. Check your internet connection and try again.";
  } finally {
    if (requestId === encounterRequestId) {
      encounterLoadingProfileId = "";
      if (activeProfileId === profile.id && activeView === "maps") renderGameHub("maps");
      if (notice) showNotice(notice);
    }
  }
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

function renderTrainerPanel(profile) {
  const tabs = [
    { id: "mart", label: "Poke Mart" },
    { id: "supermart", label: "Super Pokemart" },
    { id: "market", label: "Pokemons Market" },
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
  screen.innerHTML = `<div class="hub-layout">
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
      <header class="hub-heading"><div><span class="eyebrow">Your adventure</span><h1>${headings[activeView]}</h1></div><span class="stat-chip">📍 ${escapeHTML(profile.currentMap)}</span></header>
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
  wildEncounter = null;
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
    case "choose-map": {
      const location = LOCATIONS.find((item) => item.name === target.dataset.map);
      const profile = getActiveProfile();
      if (!location || !profile) break;
      wildEncounter = null;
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
    case "explore-map":
      startWildEncounter();
      break;
    case "catch-pokemon": {
      const profile = getActiveProfile();
      if (!profile || wildEncounter?.profileId !== profile.id) break;
      if (Math.random() >= 0.65) {
        wildEncounter = { ...wildEncounter, message: `${wildEncounter.name} broke free! Try again or let it go.` };
        renderGameHub("maps");
        break;
      }
      const caughtPokemon = {
        name: wildEncounter.name,
        level: wildEncounter.level,
        hp: 15 + wildEncounter.level * 2,
        maxHp: 15 + wildEncounter.level * 2
      };
      const addedToTeam = profile.team.length < 6;
      const caught = [...profile.caught, caughtPokemon];
      const unlockedGeneration = nextGenerationIfReady(profile, { caught });
      updateActiveProfile({
        caught,
        team: addedToTeam ? [...profile.team, caughtPokemon.name] : profile.team,
        ...(unlockedGeneration ? { unlockedGeneration } : {})
      });
      wildEncounter = null;
      renderGameHub("maps");
      if (unlockedGeneration) {
        showNotice(`You caught ${caughtPokemon.name}. Generation ${unlockedGeneration} is now unlocked!`, true);
      } else {
        showNotice(
          `You caught ${caughtPokemon.name}${addedToTeam ? " and added it to your team" : " and added it to your collection"}.`,
          true
        );
      }
      break;
    }
    case "run-away": {
      const profile = getActiveProfile();
      if (!profile || wildEncounter?.profileId !== profile.id) break;
      wildEncounter = null;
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
        ...(unlockedGeneration ? { unlockedGeneration } : {})
      });
      renderGameHub("gyms");
      if (unlockedGeneration) {
        showNotice(`You earned the final ${region.region} badge. Generation ${unlockedGeneration} is now unlocked!`, true);
      } else if (challengeIndex === 7 && generation < 9) {
        showNotice(`Final ${region.region} challenge complete. You still need ${generationCollectionGoal(generation)} unique Pokemon to unlock the next generation.`, true);
      } else {
        showNotice(`You defeated ${region.leaders[challengeIndex][0]} and earned a badge!`, true);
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
      if (!profile) break;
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
    starter: selectedStarter,
    createdAt: new Date().toISOString(),
    caught: [{ name: selectedStarter, level: 5, hp: 20, maxHp: 20 }],
    team: [selectedStarter],
    unlockedGeneration: 1,
    gymBadges: {},
    currentMap: "Forests & Jungles",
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
