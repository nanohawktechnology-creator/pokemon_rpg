(function (root) {
  "use strict";

  const TYPES = Object.freeze([
    "normal", "fire", "water", "electric", "grass", "ice", "fighting",
    "poison", "ground", "flying", "psychic", "bug", "rock", "ghost",
    "dragon", "dark", "steel", "fairy"
  ]);

  const OFFENSE = Object.freeze({
    normal: { strong: [], resist: ["rock", "steel"], immune: ["ghost"] },
    fire: { strong: ["grass", "ice", "bug", "steel"], resist: ["fire", "water", "rock", "dragon"], immune: [] },
    water: { strong: ["fire", "ground", "rock"], resist: ["water", "grass", "dragon"], immune: [] },
    electric: { strong: ["water", "flying"], resist: ["electric", "grass", "dragon"], immune: ["ground"] },
    grass: { strong: ["water", "ground", "rock"], resist: ["fire", "grass", "poison", "flying", "bug", "dragon", "steel"], immune: [] },
    ice: { strong: ["grass", "ground", "flying", "dragon"], resist: ["fire", "water", "ice", "steel"], immune: [] },
    fighting: { strong: ["normal", "ice", "rock", "dark", "steel"], resist: ["poison", "flying", "psychic", "bug", "fairy"], immune: ["ghost"] },
    poison: { strong: ["grass", "fairy"], resist: ["poison", "ground", "rock", "ghost"], immune: ["steel"] },
    ground: { strong: ["fire", "electric", "poison", "rock", "steel"], resist: ["grass", "bug"], immune: ["flying"] },
    flying: { strong: ["grass", "fighting", "bug"], resist: ["electric", "rock", "steel"], immune: [] },
    psychic: { strong: ["fighting", "poison"], resist: ["psychic", "steel"], immune: ["dark"] },
    bug: { strong: ["grass", "psychic", "dark"], resist: ["fire", "fighting", "poison", "flying", "ghost", "steel", "fairy"], immune: [] },
    rock: { strong: ["fire", "ice", "flying", "bug"], resist: ["fighting", "ground", "steel"], immune: [] },
    ghost: { strong: ["psychic", "ghost"], resist: ["dark"], immune: ["normal"] },
    dragon: { strong: ["dragon"], resist: ["steel"], immune: ["fairy"] },
    dark: { strong: ["psychic", "ghost"], resist: ["fighting", "dark", "fairy"], immune: [] },
    steel: { strong: ["ice", "rock", "fairy"], resist: ["fire", "water", "electric", "steel"], immune: [] },
    fairy: { strong: ["fighting", "dragon", "dark"], resist: ["fire", "poison", "steel"], immune: [] }
  });

  function normalizeType(type) {
    return String(type || "").trim().toLowerCase();
  }

  function defensiveMultiplier(attackingType, defenderTypes) {
    const attack = normalizeType(attackingType);
    const matchup = OFFENSE[attack];
    if (!matchup) return 1;
    return (defenderTypes || []).reduce((total, defenderType) => {
      const defended = normalizeType(defenderType);
      if (matchup.strong.includes(defended)) return total * 2;
      if (matchup.resist.includes(defended)) return total * 0.5;
      if (matchup.immune.includes(defended)) return 0;
      return total;
    }, 1);
  }

  function effectivenessCategory(multiplier) {
    if (multiplier === 0) return "Immunity";
    if (multiplier === 0.25) return "Double Resistance";
    if (multiplier === 0.5) return "Resistance";
    if (multiplier === 1) return "Neutral";
    if (multiplier === 2) return "Weakness";
    if (multiplier === 4) return "Double Weakness";
    return "Neutral";
  }

  function offensiveMultiplier(ownType, defenderType) {
    const attack = OFFENSE[normalizeType(ownType)];
    const defender = normalizeType(defenderType);
    if (!attack) return 1;
    if (attack.strong.includes(defender)) return 2;
    if (attack.resist.includes(defender)) return 0.5;
    if (attack.immune.includes(defender)) return 0;
    return 1;
  }

  function combinedOffensiveMultipliers(ownTypes, defenderTypes = TYPES) {
    return defenderTypes.map((defenderType) => ({
      type: defenderType,
      multiplier: (ownTypes || []).reduce((best, ownType) => best * offensiveMultiplier(ownType, defenderType), 1)
    }));
  }

  function getTier() {
    // The local database intentionally does not invent rankings. Ranked records
    // can be added here without changing Pokedex or competitive-stat behavior.
    return "Unranked";
  }

  function isAttackingMove(move) {
    if (!move || typeof move !== "object") return false;
    if (move.power === null || move.power === undefined) return false;
    const power = Number(move.power);
    const category = String(move.category || move.damage_class || "").toLowerCase();
    return power >= 15 && category !== "status";
  }

  function validateMove(move) {
    return Boolean(move &&
      typeof move.name === "string" &&
      TYPES.includes(normalizeType(move.type)) &&
      isAttackingMove(move));
  }

  function flattenEvolutionChain(node, parent = null, result = []) {
    if (!node || !node.species) return result;
    const idMatch = String(node.species.url || "").match(/\/(\d+)\/?$/);
    const id = idMatch ? Number(idMatch[1]) : null;
    const branches = (node.evolves_to || []).map((next) => ({
      id: next.species?.url ? Number(String(next.species.url).match(/\/(\d+)\/?$/)?.[1]) : null,
      name: next.species?.name || "",
      conditions: (next.evolution_details || []).map((detail) => ({
        trigger: detail.trigger?.name || "",
        item: detail.item?.name || null,
        heldItem: detail.held_item?.name || null,
        minLevel: detail.min_level || null,
        minHappiness: detail.min_happiness || null,
        timeOfDay: detail.time_of_day || "",
        knownMove: detail.known_move?.name || null,
        knownMoveType: detail.known_move_type?.name || null,
        location: detail.location?.name || null,
        tradeSpecies: detail.trade_species?.name || null,
        gender: detail.gender === null ? null : detail.gender,
        needsOverworldRain: Boolean(detail.needs_overworld_rain),
        turnUpsideDown: Boolean(detail.turn_upside_down),
        relativePhysicalStats: detail.relative_physical_stats
      }))
    }));
    result.push({ id, name: node.species.name, parent, branches });
    (node.evolves_to || []).forEach((next) => flattenEvolutionChain(next, node.species.name, result));
    return result;
  }

  const legendaryLocations = Object.freeze({
    144: "Seafoam Islands",
    145: "Power Plant",
    146: "Mt. Ember",
    150: "Cerulean Cave",
    243: "Burned Tower",
    244: "Burned Tower",
    245: "Burned Tower",
    249: "Whirl Islands",
    250: "Mt. Silver",
    380: "Southern Island",
    381: "Southern Island",
    382: "Marine Cave",
    383: "Terra Cave",
    384: "Sky Pillar",
    483: "Spear Pillar",
    484: "Spear Pillar",
    485: "Stark Mountain",
    486: "Sinnoh Region",
    487: "Turnback Cave",
    488: "Fullmoon Island",
    638: "Mistralton Cave",
    639: "Mistralton Cave",
    640: "Mistralton Cave",
    641: "Abundant Shrine",
    642: "Abundant Shrine",
    643: "Dragonspiral Tower",
    644: "N's Castle",
    645: "Nacrene City",
    646: "Giant Chasm"
  });

  const database = Object.freeze({
    types: TYPES,
    defensiveMultiplier,
    effectivenessCategory,
    offensiveMultiplier,
    combinedOffensiveMultipliers,
    getTier,
    isAttackingMove,
    validateMove,
    flattenEvolutionChain,
    legendaryLocations
  });

  root.GameDatabase = database;
  if (typeof module !== "undefined" && module.exports) module.exports = database;
})(globalThis);
