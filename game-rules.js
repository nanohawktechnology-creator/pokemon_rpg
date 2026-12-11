(function (root) {
  const EXPERIENCE_MULTIPLIERS = Object.freeze({
    wild: 1,
    trainer: 1.35,
    gym: 1.75
  });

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

  function hitChance(accuracy, accuracyStage = 0, evasionStage = 0) {
    if (accuracy === null || accuracy === undefined) return 100;
    const baseAccuracy = Math.max(0, Math.min(100, Number(accuracy) || 0));
    const stage = Math.max(-6, Math.min(6, Math.floor(accuracyStage) - Math.floor(evasionStage)));
    const stageMultiplier = stage >= 0
      ? (3 + stage) / 3
      : 3 / (3 - stage);
    return Math.max(0, Math.min(100, Math.floor(baseAccuracy * stageMultiplier)));
  }

  function resolveMove(move, attacker, defender, random = Math.random) {
    if (typeof random !== "function") throw new TypeError("random must be a function");

    const accuracy = hitChance(move.accuracy);
    if (random() * 100 >= accuracy) {
      return { hit: false, hitChance: accuracy, damage: 0, critical: false, stab: false };
    }

    const power = Math.max(0, Number(move.power) || 0);
    if (power === 0) {
      return { hit: true, hitChance: accuracy, damage: 0, critical: false, stab: false };
    }

    const level = Math.max(1, Number(attacker.level) || 1);
    const attack = Math.max(1, Number(attacker.attack) || 1);
    const defense = Math.max(1, Number(defender.defense) || 1);
    const moveType = String(move.type || "").toLowerCase();
    const attackerTypes = Array.isArray(attacker.types)
      ? attacker.types.map((type) => String(type).toLowerCase())
      : [];
    const stab = Boolean(moveType && attackerTypes.includes(moveType));
    const critical = random() < 0.05;
    const randomFactor = 0.85 + random() * 0.15;
    const baseDamage = Math.floor(
      (((2 * level / 5 + 2) * power * attack / defense) / 50) + 2
    );
    const damage = Math.max(1, Math.floor(
      baseDamage * (stab ? 1.25 : 1) * (critical ? 1.5 : 1) * randomFactor
    ));

    return { hit: true, hitChance: accuracy, damage, critical, stab };
  }

  const rules = Object.freeze({
    experienceToNextLevel,
    battleExperience,
    hitChance,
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
