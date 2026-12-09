const STORAGE_KEY = "pokemon-rpg-profiles";
const LANGUAGE_KEY = "pokemon-rpg-language";
const STARTERS = [
  { name: "Bulbasaur", type: "Grass / Poison", icon: "🌱" },
  { name: "Charmander", type: "Fire", icon: "🔥" },
  { name: "Squirtle", type: "Water", icon: "💧" }
];
const LANGUAGES = ["English", "Spanish", "French", "Japanese", "Chinese", "Portuguese", "German"];
const LOCATIONS = [
  { name: "Forest", icon: "🌲", description: "Follow woodland trails and discover the Pokemon living among the trees." },
  { name: "Fire", icon: "🔥", description: "Explore a warm volcanic region where fire-type Pokemon thrive." },
  { name: "Mansion", icon: "🏚️", description: "Uncover the secrets hidden inside an old, quiet mansion." },
  { name: "Factory", icon: "🏭", description: "Search the halls of an industrial complex for Pokemon and supplies." },
  { name: "Ice", icon: "❄️", description: "Venture across a frozen landscape and meet its hardy residents." },
  { name: "Cave", icon: "🪨", description: "Explore underground passages and see what waits in the dark." }
];
const POKEMON_API = "https://pokeapi.co/api/v2";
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
let dexEntries = null;
let dexError = "";
let dexPage = 0;
let dexSearch = "";
let dexSelected = null;
let dexDetails = null;
let dexDetailRequestId = 0;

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
      return {
        ...profile,
        caught,
        team,
        visitedMaps: Array.isArray(profile.visitedMaps) ? profile.visitedMaps : [],
        currentMap: typeof profile.currentMap === "string" ? profile.currentMap : "Forest"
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

function renderHubContent(profile) {
  if (activeView === "maps") {
    return `<div class="game-cards">${LOCATIONS.map((location) => `
      <article class="game-card">
        <span class="game-card-icon" aria-hidden="true">${location.icon}</span>
        <h3>${location.name}</h3>
        <p>${location.description}</p>
        <button class="secondary-button" data-action="choose-map" data-map="${location.name}">${profile.currentMap === location.name ? "Current map" : "Choose map"}</button>
      </article>`).join("")}</div>`;
  }
  if (activeView === "battles") {
    return `<div class="game-cards two-columns">
      <article class="game-card"><span class="game-card-icon" aria-hidden="true">🏆</span><h3>Gym</h3><p>Challenge a Gym and test your team.</p><button class="secondary-button" data-action="battle-mode" data-mode="Gym">View Gyms</button></article>
      <article class="game-card"><span class="game-card-icon" aria-hidden="true">⚔️</span><h3>Trainer</h3><p>Battle another Pokemon trainer.</p><button class="secondary-button" data-action="battle-mode" data-mode="Trainer">Find a trainer</button></article>
    </div><div class="notice">Battle gameplay isn't available yet.</div>`;
  }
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
    <button class="game-card dashboard-link" data-action="navigate-view" data-view="maps"><span class="game-card-icon">🗺️</span><h3>Explore Maps</h3><p>Choose from six destinations.</p></button>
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
    const image = pokemon.sprites.front_default;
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
  return 8;
}

async function loadPokedex() {
  if (dexEntries || !navigator.onLine) {
    if (!dexEntries && !navigator.onLine) dexError = "You're offline. Connect to the internet to load the Pokedex.";
    if (activeView === "pokemon" && activePokemonTab === "pokedex") renderDexContent();
    return;
  }
  dexError = "";
  try {
    const response = await fetch(`${POKEMON_API}/pokemon?limit=898`);
    if (!response.ok) throw new Error(`Pokedex request failed with status ${response.status}`);
    const result = await response.json();
    dexEntries = result.results.map((entry) => {
      const id = Number(entry.url.match(/\/pokemon\/(\d+)\/?$/)?.[1]);
      return { id, name: entry.name };
    }).filter((entry) => entry.id >= 1 && entry.id <= 898);
  } catch (error) {
    console.error("Could not load the Pokedex.", error);
    dexError = "The Pokedex service couldn't be reached.";
  }
  if (activeView === "pokemon" && activePokemonTab === "pokedex") renderDexContent();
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
      <div class="stat-card"><strong>${profile.caught.length}</strong><span>Pokemon caught</span></div>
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
  if (activeView === "pokemon" && activePokemonTab === "pokedex" && !dexEntries) loadPokedex();
}

function openProfile(profile) {
  activeProfileId = profile.id;
  activeView = "dashboard";
  activePokemonTab = "owned";
  activeTrainerTab = "profile";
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
    case "battle-mode":
      showNotice(`${target.dataset.mode} battles aren't available yet.`);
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
    currentMap: "Forest",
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
