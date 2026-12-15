(function (root) {
  const EXPERIENCE_MULTIPLIERS = Object.freeze({
    wild: 1,
    trainer: 1.35,
    gym: 1.75
  });
  const TYPE_MATCHUPS = Object.freeze({
    normal: { weak: ["rock", "steel"], immune: ["ghost"] },
    fire: { weak: ["grass", "ice", "bug", "steel"], resist: ["fire", "water", "rock", "dragon"] },
    water: { weak: ["fire", "ground", "rock"], resist: ["water", "grass", "dragon"] },
    electric: { weak: ["water", "flying"], resist: ["electric", "grass", "dragon"], immune: ["ground"] },
    grass: { weak: ["water", "ground", "rock"], resist: ["fire", "grass", "poison", "flying", "bug", "dragon", "steel"] },
    ice: { weak: ["grass", "ground", "flying", "dragon"], resist: ["fire", "water", "ice", "steel"] },
    fighting: { weak: ["normal", "ice", "rock", "dark", "steel"], resist: ["poison", "flying", "psychic", "bug", "fairy"], immune: ["ghost"] },
    poison: { weak: ["grass", "fairy"], resist: ["poison", "ground", "rock", "ghost"], immune: ["steel"] },
    ground: { weak: ["fire", "electric", "poison", "rock", "steel"], resist: ["grass", "bug"], immune: ["flying"] },
    flying: { weak: ["grass", "fighting", "bug"], resist: ["electric", "rock", "steel"] },
    psychic: { weak: ["fighting", "poison"], resist: ["psychic", "steel"], immune: ["dark"] },
    bug: { weak: ["grass", "psychic", "dark"], resist: ["fire", "fighting", "poison", "flying", "ghost", "steel", "fairy"] },
    rock: { weak: ["fire", "ice", "flying", "bug"], resist: ["fighting", "ground", "steel"] },
    ghost: { weak: ["psychic", "ghost"], resist: ["dark"], immune: ["normal"] },
    dragon: { weak: ["dragon"], resist: ["steel"], immune: ["fairy"] },
    dark: { weak: ["psychic", "ghost"], resist: ["fighting", "dark", "fairy"] },
    steel: { weak: ["ice", "rock", "fairy"], resist: ["fire", "water", "electric", "steel"] },
    fairy: { weak: ["fighting", "dragon", "dark"], resist: ["fire", "poison", "steel"] }
  });

  function typeEffectiveness(moveType, defenderTypes = []) {
    const matchup = TYPE_MATCHUPS[String(moveType || "").toLowerCase()];
    if (!matchup) return 1;
    return defenderTypes.reduce((multiplier, type) => {
      const defendingType = String(type).toLowerCase();
      if (matchup.immune?.includes(defendingType)) return 0;
      if (matchup.weak?.includes(defendingType)) return multiplier * 2;
      if (matchup.resist?.includes(defendingType)) return multiplier * 0.5;
      return multiplier;
    }, 1);
  }

  function experienceToNextLevel(kind, level) {
    const safeLevel = Math.max(1, Math.floor(Number(level) || 1));
    if (kind === "player") return 100 + safeLevel * 20;
    if (kind === "pokemon") return 80 + safeLevel * 25;
    throw new RangeError(`Unknown experience curve: ${kind}`);
  }

  function battleExperience(opponentLevel, encounterType = "wild") {
    const safeLevel = Math.max(1, Math.floor(Number(opponentLevel) || 1));
    const multiplier = EXPERIENCE_MULTIPLIERS[encounterType];
    if (!multiplier) throw new RangeError(`Unknown encounter type: ${encounterType}`);

    const base = (32 + safeLevel * 8) * multiplier;
    const pokemon = Math.max(1, Math.round(base));
    return {
      pokemon,
      player: Math.max(1, Math.round(pokemon * 0.55))
    };
  }

  function nextTrainerBattleState(battle, maxHpForLevel) {
    if (typeof maxHpForLevel !== "function") {
      throw new TypeError("maxHpForLevel must be a function");
    }
    const nextIndex = battle.opponentIndex + 1;
    if (nextIndex >= battle.opponentRoster.length) return null;

    const nextOpponent = battle.opponentRoster[nextIndex];
    const maxHp = maxHpForLevel(nextOpponent.level);
    return {
      opponentIndex: nextIndex,
      opponent: {
        name: nextOpponent.name,
        level: nextOpponent.level,
        id: nextOpponent.id,
        types: nextOpponent.types,
        hp: maxHp,
        maxHp
      },
      menu: "",
      turn: battle.turn + 1,
      opponentSwitching: Boolean(battle.isGym),
      resolvingTurn: Boolean(battle.isGym)
    };
  }

  function gymVictoryReward(profile, generation, challengeIndex, rewardAmount) {
    if (!profile || typeof profile !== "object") {
      throw new TypeError("profile must be an object");
    }
    if (!Number.isInteger(generation) || generation < 1 ||
      !Number.isInteger(challengeIndex) || challengeIndex < 0) {
      throw new RangeError("Gym generation and challenge index must be valid integers");
    }
    if (!Number.isSafeInteger(rewardAmount) || rewardAmount < 0) {
      throw new RangeError("Gym reward must be a non-negative safe integer");
    }
    const badges = Array.isArray(profile.gymBadges?.[generation])
      ? profile.gymBadges[generation]
      : [];
    const firstClear = !badges.includes(challengeIndex);
    return {
      firstClear,
      coinAmount: firstClear ? rewardAmount : 0,
      badges: firstClear ? [...badges, challengeIndex] : [...badges]
    };
  }

  function trainerCoinReward(playerLevel, opponentLevel, rewards = {}) {
    const player = Number(playerLevel);
    const opponent = Number(opponentLevel);
    if (!Number.isFinite(player) || !Number.isFinite(opponent)) {
      throw new TypeError("Trainer battle levels must be finite numbers");
    }

    const difference = player - opponent;
    if (difference <= -5) return Number.isFinite(rewards.atLeastFiveLower) ? rewards.atLeastFiveLower : 375;
    if (difference === 0) return Number.isFinite(rewards.equalLevel) ? rewards.equalLevel : 250;
    if (difference >= 5) return Number.isFinite(rewards.atLeastFiveHigher) ? rewards.atLeastFiveHigher : 125;
    return Number.isFinite(rewards.withinFourLevels) ? rewards.withinFourLevels : null;
  }

  function buildMoveSet(selectedNames, availableMoves, currentMoves) {
    if (!Array.isArray(selectedNames) || !Array.isArray(availableMoves) || !Array.isArray(currentMoves)) {
      throw new TypeError("Move selections and move lists must be arrays");
    }
    const names = selectedNames.filter(Boolean);
    if (names.length > 4) throw new RangeError("A Pokémon can have at most four moves");
    if (new Set(names).size !== names.length) throw new RangeError("A move cannot be selected more than once");

    return names.map((name) => {
      const selected = availableMoves.find((move) => move.name === name);
      if (!selected) throw new RangeError(`Move ${name} is not available`);
      const current = currentMoves.find((move) => move.name === name);
      const maxPp = Number.isFinite(selected.maxPp)
        ? selected.maxPp
        : Number.isFinite(selected.pp) ? selected.pp : 0;
      return {
        ...selected,
        maxPp,
        pp: Number.isFinite(current?.pp) ? current.pp : maxPp
      };
    });
  }

  function hitChance(accuracy, accuracyStage = 0, evasionStage = 0) {
    if (accuracy === null || accuracy === undefined) return 100;
    const baseAccuracy = Math.max(0, Math.min(100, Number(accuracy) || 0));
    const stage = Math.max(-6, Math.min(6, Math.floor(accuracyStage) - Math.floor(evasionStage)));
    const stageMultiplier = stage >= 0
      ? (3 + stage) / 3
      : 3 / (3 - stage);
    return Math.max(0, Math.min(100, Math.floor(baseAccuracy * stageMultiplier)));
  }

  function canUseHealingItem(item, pokemon) {
    if (!item || !pokemon) return false;
    if (item.revive) return pokemon.hp <= 0;
    if (pokemon.hp <= 0) return false;
    const canHeal = item.heal && pokemon.hp < pokemon.maxHp;
    const canCure = item.status === "all" ? Boolean(pokemon.status) : item.status === pokemon.status;
    return Boolean(canHeal || canCure);
  }

  function applyHealingItem(item, pokemon) {
    if (!canUseHealingItem(item, pokemon)) {
      throw new RangeError("Healing item cannot be used on this Pokémon");
    }
    const hp = item.revive
      ? Math.ceil(pokemon.maxHp * item.revive)
      : item.heal === "max" ? pokemon.maxHp
        : Math.min(pokemon.maxHp, pokemon.hp + (item.heal || 0));
    const status = item.status === "all" || item.status === pokemon.status ? null : pokemon.status;
    return { ...pokemon, hp, status };
  }

  function resolveMove(move, attacker, defender, random = Math.random) {
    if (typeof random !== "function") throw new TypeError("random must be a function");

    const moveType = String(move.type || "").toLowerCase();
    const defenderTypes = Array.isArray(defender.types) ? defender.types : [];
    const effectiveness = typeEffectiveness(moveType, defenderTypes);
    const accuracy = hitChance(move.accuracy);
    if (random() * 100 >= accuracy) {
      return { hit: false, hitChance: accuracy, damage: 0, critical: false, stab: false, effectiveness };
    }

    const power = Math.max(0, Number(move.power) || 0);
    if (power === 0) {
      return { hit: true, hitChance: accuracy, damage: 0, critical: false, stab: false, effectiveness };
    }

    const level = Math.max(1, Number(attacker.level) || 1);
    const attack = Math.max(1, Number(attacker.attack) || 1);
    const defense = Math.max(1, Number(defender.defense) || 1);
    const attackerTypes = Array.isArray(attacker.types)
      ? attacker.types.map((type) => String(type).toLowerCase())
      : [];
    const stab = Boolean(moveType && attackerTypes.includes(moveType));
    const critical = random() < 0.05;
    const randomFactor = 0.85 + random() * 0.15;
    const baseDamage = Math.floor(
      (((2 * level / 5 + 2) * power * attack / defense) / 50) + 2
    );
    const damage = effectiveness === 0 ? 0 : Math.max(1, Math.floor(
      baseDamage * (stab ? 1.25 : 1) * effectiveness * (critical ? 1.5 : 1) * randomFactor
    ));

    return { hit: true, hitChance: accuracy, damage, critical, stab, effectiveness };
  }

  const rules = Object.freeze({
    experienceToNextLevel,
    battleExperience,
    nextTrainerBattleState,
    gymVictoryReward,
    trainerCoinReward,
    buildMoveSet,
    hitChance,
    typeEffectiveness,
    canUseHealingItem,
    applyHealingItem,
    resolveMove,
    basicMove: Object.freeze({
      name: "Basic Strike",
      power: 40,
      accuracy: 100,
      type: "normal"
    }),
    counterMove: Object.freeze({
      name: "Counter",
      power: 35,
      accuracy: 90
    })
  });

  root.GameRules = rules;
  if (typeof module !== "undefined" && module.exports) module.exports = rules;
})(globalThis);
