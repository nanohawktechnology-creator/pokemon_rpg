(function (root) {
  "use strict";

  const TYPE_COLORS = Object.freeze({
    normal: "#d8d4c8", fire: "#ff7043", water: "#58a9ff", electric: "#ffe05a",
    grass: "#74c76b", ice: "#72d9e6", fighting: "#d78a73", poison: "#b86bd7",
    ground: "#c7a86b", flying: "#9eb7da", psychic: "#ff7faa", bug: "#acc95a",
    rock: "#bba66d", ghost: "#8d84c7", dragon: "#7970d8", dark: "#746f78",
    steel: "#aebbc5", fairy: "#ef9ac3"
  });

  const MOVE_ANIMATIONS = Object.freeze({
    ember: "small-fire", flamethrower: "fire-stream", "fire-blast": "fire-explosion", "heat-wave": "flame-wave",
    "water-gun": "water-shot", "hydro-pump": "water-stream", surf: "water-wave", waterfall: "waterfall",
    "thunder-shock": "electric-spark", thunderbolt: "lightning-arcs", thunder: "lightning-strike", "volt-tackle": "electric-dash",
    "vine-whip": "vines", "razor-leaf": "leaf-projectiles", "solar-beam": "solar-beam", "leaf-storm": "leaf-vortex",
    "ice-beam": "ice-beam", blizzard: "snowstorm", "ice-punch": "ice-impact",
    earthquake: "groundquake", dig: "dig", "earth-power": "ground-explosion",
    "rock-slide": "falling-rocks", "stone-edge": "stone-edge", "rock-throw": "rock-projectile",
    psychic: "psychic-vortex", psybeam: "psybeam", "future-sight": "delayed-impact",
    "shadow-ball": "shadow-projectile", "shadow-claw": "shadow-claws", hex: "ghost-explosion",
    "dragon-claw": "dragon-slash", "dragon-pulse": "dragon-beam", "draco-meteor": "meteor-fall",
    "sludge-bomb": "poison-projectile", "poison-sting": "poison-needles", "sludge-wave": "poison-wave",
    "air-slash": "wind-cut", hurricane: "wind-vortex", "brave-bird": "bird-dash",
    "iron-head": "metal-dash", "flash-cannon": "metal-beam", "meteor-mash": "meteor-punch",
    moonblast: "moonblast", "dazzling-gleam": "sparkle-explosion", "play-rough": "playful-impact",
    "bug-buzz": "sound-waves", "x-scissor": "cross-slash", "leech-life": "drain",
    "close-combat": "combo-strike", "aura-sphere": "aura-projectile", "dynamic-punch": "power-punch",
    "dark-pulse": "dark-waves", "night-slash": "shadow-slash", crunch: "bite",
    "quick-attack": "quick-dash", "hyper-beam": "hyper-beam", "body-slam": "body-slam", swift: "star-projectiles"
  });

  function getSettings() {
    let speed = "normal";
    let reduced = false;
    try {
      speed = localStorage.getItem("pokemon-rpg-animation-speed") || "normal";
      reduced = localStorage.getItem("pokemon-rpg-reduced-motion") === "true";
    } catch {}
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) reduced = true;
    const multiplier = speed === "fast" ? 0.6 : speed === "slow" ? 1.45 : 1;
    return { speed, reduced, multiplier };
  }

  function setSettings(speed, reduced) {
    try {
      localStorage.setItem("pokemon-rpg-animation-speed", speed);
      localStorage.setItem("pokemon-rpg-reduced-motion", reduced ? "true" : "false");
    } catch {}
  }

  function normalizeMoveName(name) {
    return String(name || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-");
  }

  function mappingFor(move) {
    const name = normalizeMoveName(move?.name);
    if (MOVE_ANIMATIONS[name]) return MOVE_ANIMATIONS[name];
    if (["drain", "absorb", "giga-drain"].some((part) => name.includes(part))) return "drain";
    if (name.includes("beam") || name.includes("pulse")) return "energy-beam";
    if (name.includes("slam") || name.includes("punch") || name.includes("head")) return "physical-impact";
    if (name.includes("slash") || name.includes("cut")) return "slash";
    if (name.includes("quake") || name.includes("earth")) return "groundquake";
    if (name.includes("meteor") || name.includes("comet")) return "meteor-fall";
    if (name.includes("burst") || name.includes("explosion")) return "energy-explosion";
    return "elemental-impact";
  }

  function spriteFor(side) {
    if (side === "player") {
      return document.querySelector(".wild-battle .battle-status-card:not(.wild-status)")
        ?.closest(".wild-battle")?.querySelector(".battle-field-pokemon:not(.wild-field-pokemon)")
        || document.querySelector(".battle-combatant.player .trainer-battle-art");
    }
    return document.querySelector(".wild-battle .wild-field-pokemon")
      || document.querySelector(".battle-combatant.opponent .trainer-battle-art");
  }

  function arenaFor() {
    return document.querySelector(".wild-battle")
      || document.querySelector(".battle-arena");
  }

  function wait(duration) {
    return new Promise((resolve) => setTimeout(resolve, duration));
  }

  function effectivenessLabel(result) {
    if (!result) return "";
    if (result.effectiveness === 0) return "Immune";
    if (result.effectiveness >= 2) return "Super Effective";
    if (result.effectiveness > 0 && result.effectiveness < 1) return "Not Very Effective";
    return "";
  }

  function updateHP(side, damage, result, nextHP, maxHP) {
    const arena = arenaFor();
    if (!arena) return;
    const percentage = maxHP > 0 ? Math.max(0, Math.min(100, (nextHP / maxHP) * 100)) : 0;
    const cards = side === "opponent"
      ? arena.querySelectorAll(".battle-status-card.wild-status, .battle-combatant.opponent")
      : arena.querySelectorAll(".battle-status-card:not(.wild-status), .battle-combatant.player");
    cards.forEach((card) => {
      const bar = card.querySelector(".battle-hp-track i, .battle-health div i");
      if (bar) bar.style.width = `${percentage}%`;
      const hpText = card.querySelector(".battle-status-card small");
      if (hpText) hpText.textContent = `${nextHP}/${maxHP} HP`;
    });
  }

  async function playAttack(options) {
    const move = options.move || {};
    const type = String(move.type || "normal").toLowerCase();
    const settings = getSettings();
    const arena = arenaFor();
    if (!arena) return;
    const duration = Math.round((options.duration || 850) * settings.multiplier);
    arena.classList.add("battle-animation-active");

    const attacker = spriteFor(options.attackerSide);
    const target = spriteFor(options.targetSide);
    if (settings.reduced) {
      if (target) target.classList.add("pokemon-hit-reduced");
      await wait(Math.max(80, duration * 0.25));
      target?.classList.remove("pokemon-hit-reduced");
      arena.classList.remove("battle-animation-active");
      return;
    }

    if (attacker) attacker.classList.add("pokemon-prepare");
    const layer = document.createElement("div");
    layer.className = "battle-fx-layer";
    layer.dataset.move = normalizeMoveName(move.name);
    layer.style.setProperty("--effect-color", TYPE_COLORS[type] || TYPE_COLORS.normal);
    arena.append(layer);

    const category = mappingFor(move);
    layer.classList.add(`fx-category-${category}`, `fx-type-${type}`);
    const charge = document.createElement("i");
    charge.className = "battle-charge";
    charge.style.left = options.attackerSide === "opponent" ? "78%" : "22%";
    const targetCenter = options.targetSide === "opponent" ? "78%" : "22%";
    layer.append(charge);

    await wait(Math.round(duration * 0.18));
    charge.remove();
    if (attacker) attacker.classList.remove("pokemon-prepare");

    const projectile = document.createElement("i");
    projectile.className = "battle-projectile";
    projectile.style.setProperty("--projectile-start", options.attackerSide === "opponent" ? "78%" : "22%");
    projectile.style.setProperty("--projectile-end", targetCenter);
    projectile.dataset.category = category;
    layer.append(projectile);
    await wait(Math.round(duration * 0.28));
    projectile.remove();

    if (target) target.classList.add("pokemon-hit");
    const impact = document.createElement("i");
    impact.className = "battle-impact";
    impact.style.left = targetCenter;
    layer.append(impact);

    if (options.result?.damage >= 50 || ["earthquake", "groundquake", "hyper-beam", "meteor-fall", "fire-explosion"].includes(category)) {
      arena.classList.add("battle-screen-shake");
    }
    if (options.result?.critical) arena.classList.add("battle-critical-flash");

    if (options.result) {
      const damage = document.createElement("b");
      damage.className = "battle-damage-number";
      damage.textContent = options.result.hit === false ? "MISS" : `-${options.result.damage}`;
      damage.style.left = targetCenter;
      layer.append(damage);
      const effectiveness = effectivenessLabel(options.result);
      if (effectiveness) {
        const badge = document.createElement("b");
        badge.className = `battle-effectiveness-badge${options.result.effectiveness >= 2 ? " super" : options.result.effectiveness < 1 ? " resisted" : ""}`;
        badge.textContent = effectiveness;
        badge.style.left = targetCenter;
        layer.append(badge);
      }
      if (options.result.critical) {
        const critical = document.createElement("b");
        critical.className = "battle-critical-label";
        critical.textContent = "CRITICAL HIT!";
        critical.style.left = targetCenter;
        layer.append(critical);
      }
    }

    updateHP(options.targetSide, options.result?.damage || 0, options.result, options.nextHP, options.maxHP);
    await wait(Math.round(duration * 0.54));
    target?.classList.remove("pokemon-hit");
    impact.remove();
    arena.classList.remove("battle-screen-shake", "battle-critical-flash");
    layer.remove();
    arena.classList.remove("battle-animation-active");
  }

  async function playCapture(success) {
    const arena = arenaFor();
    if (!arena) return;
    const settings = getSettings();
    arena.classList.add(success ? "capture-success" : "capture-miss");
    await wait(settings.reduced ? 100 : 700 * settings.multiplier);
    arena.classList.remove("capture-success", "capture-miss");
  }

  async function playSwitch(side) {
    const sprite = spriteFor(side);
    if (!sprite) return;
    const settings = getSettings();
    if (settings.reduced) return;
    sprite.classList.add("pokemon-switch");
    await wait(480 * settings.multiplier);
    sprite.classList.remove("pokemon-switch");
  }

  async function playFaint(side) {
    const sprite = spriteFor(side);
    if (!sprite) return;
    const settings = getSettings();
    sprite.classList.add("pokemon-faint");
    await wait(settings.reduced ? 100 : 700 * settings.multiplier);
  }

  async function pause(duration) {
    const settings = getSettings();
    if (!settings.reduced) await wait(Math.round(duration * settings.multiplier));
  }

  async function playGymOpponentSendOut() {
    const arena = document.querySelector(".battle-arena.gym-opponent-switching");
    const ball = arena?.querySelector(".gym-sendout-pokeball");
    const pokemon = arena?.querySelector(".opponent-battle-art");
    if (!arena || !ball || !pokemon) return;

    const settings = getSettings();
    if (settings.reduced) return;

    const arenaRect = arena.getBoundingClientRect();
    const trainerRect = arena.querySelector(".trainer-portrait-art")?.getBoundingClientRect();
    const targetRect = arena.querySelector(".battle-avatar.rival")?.getBoundingClientRect();
    const startX = trainerRect?.width ? trainerRect.left + trainerRect.width / 2 - arenaRect.left : arenaRect.width * 0.18;
    const startY = trainerRect?.height ? trainerRect.top + trainerRect.height / 2 - arenaRect.top : arenaRect.height * 0.17;
    const endX = targetRect?.width ? targetRect.left + targetRect.width / 2 - arenaRect.left : arenaRect.width * 0.78;
    const endY = targetRect?.height ? targetRect.top + targetRect.height / 2 - arenaRect.top : arenaRect.height * 0.58;
    const throwDuration = Math.round(650 * settings.multiplier);
    const openDuration = Math.round(420 * settings.multiplier);
    const releaseDuration = Math.round(620 * settings.multiplier);

    ball.style.left = `${startX}px`;
    ball.style.top = `${startY}px`;
    ball.style.setProperty("--gym-ball-start-x", `${startX}px`);
    ball.style.setProperty("--gym-ball-start-y", `${startY}px`);
    ball.style.setProperty("--gym-ball-end-x", `${endX}px`);
    ball.style.setProperty("--gym-ball-end-y", `${endY}px`);
    ball.style.setProperty("--gym-sendout-throw-duration", `${throwDuration}ms`);
    ball.style.setProperty("--gym-sendout-open-duration", `${openDuration}ms`);
    pokemon.style.setProperty("--gym-sendout-release-duration", `${releaseDuration}ms`);

    ball.classList.add("gym-sendout-throw");
    await wait(throwDuration);
    ball.classList.add("gym-sendout-open");
    await wait(openDuration);
    ball.classList.add("gym-sendout-release");
    pokemon.classList.add("gym-opponent-enter");
    await wait(releaseDuration);
  }

  async function playGymCoinReward() {
    const reward = document.querySelector(".gym-coin-award");
    if (!reward) return;
    const settings = getSettings();
    const duration = settings.reduced ? 0 : Math.round(1250 * settings.multiplier);
    reward.style.setProperty("--gym-reward-duration", `${duration}ms`);
    await wait(duration);
  }

  async function playGymBadgeAward() {
    const badge = document.querySelector(".gym-victory-badge.is-entering");
    if (!badge) return;
    const settings = getSettings();
    const duration = settings.reduced ? 0 : Math.round(1450 * settings.multiplier);
    badge.style.setProperty("--gym-badge-duration", `${duration}ms`);
    await wait(duration);
  }

  const engine = Object.freeze({
    mappingFor,
    effectivenessLabel,
    playAttack,
    playCapture,
    playSwitch,
    playFaint,
    pause,
    playGymOpponentSendOut,
    playGymCoinReward,
    playGymBadgeAward,
    getSettings,
    setSettings
  });

  root.BattleAnimations = engine;
  if (typeof module !== "undefined" && module.exports) module.exports = engine;
})(globalThis);
