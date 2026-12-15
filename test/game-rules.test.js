const test = require("node:test");
const assert = require("node:assert/strict");
const GameRules = require("../game-rules.js");

test("player and creature experience curves grow independently", () => {
  assert.equal(GameRules.experienceToNextLevel("player", 1), 120);
  assert.equal(GameRules.experienceToNextLevel("pokemon", 1), 105);
  assert.ok(GameRules.experienceToNextLevel("player", 20) > GameRules.experienceToNextLevel("player", 10));
  assert.ok(GameRules.experienceToNextLevel("pokemon", 20) > GameRules.experienceToNextLevel("pokemon", 10));
});

test("battle experience scales with opponent level and encounter type", () => {
  const wild = GameRules.battleExperience(10, "wild");
  assert.deepEqual(wild, { pokemon: 112, player: 62 });
  assert.ok(GameRules.battleExperience(10, "trainer").pokemon > wild.pokemon);
  assert.ok(GameRules.battleExperience(10, "gym").player > GameRules.battleExperience(10, "trainer").player);
});

test("advancing to the next trainer Pokémon resets the action menu", () => {
  const battle = {
    opponentIndex: 0,
    opponentRoster: [
      { name: "Geodude", level: 10, id: 74, types: ["rock", "ground"] },
      { name: "Onix", level: 12, id: 95, types: ["rock", "ground"] }
    ],
    menu: "moves",
    turn: 3,
    resolvingTurn: true
  };

  assert.deepEqual(GameRules.nextTrainerBattleState(battle, (level) => level * 4), {
    opponentIndex: 1,
    opponent: {
      name: "Onix",
      level: 12,
      id: 95,
      types: ["rock", "ground"],
      hp: 48,
      maxHp: 48
    },
    menu: "",
    turn: 4,
    opponentSwitching: false,
    resolvingTurn: false
  });
  assert.equal(GameRules.nextTrainerBattleState({
    ...battle,
    opponentIndex: 1
  }, (level) => level * 4), null);
});

test("advancing to the next Gym Pokémon locks actions during the send-out", () => {
  const nextBattleState = GameRules.nextTrainerBattleState({
    isGym: true,
    opponentIndex: 0,
    opponentRoster: [
      { name: "Geodude", level: 10, id: 74, types: ["rock", "ground"] },
      { name: "Onix", level: 12, id: 95, types: ["rock", "ground"] }
    ],
    menu: "moves",
    turn: 3,
    resolvingTurn: true
  }, (level) => level * 4);

  assert.equal(nextBattleState.opponentIndex, 1);
  assert.equal(nextBattleState.opponent.name, "Onix");
  assert.equal(nextBattleState.menu, "");
  assert.equal(nextBattleState.opponentSwitching, true);
  assert.equal(nextBattleState.resolvingTurn, true);
});

test("Gym opponent progression follows roster order for teams of five and six", () => {
  for (const teamSize of [5, 6]) {
    const battle = {
      opponentIndex: 0,
      opponentRoster: Array.from({ length: teamSize }, (_, index) => ({
        name: `Pokemon ${index + 1}`,
        level: 10 + index,
        id: index + 1,
        types: ["normal"]
      })),
      turn: 1
    };

    for (let index = 1; index < teamSize; index += 1) {
      const nextState = GameRules.nextTrainerBattleState(battle, (level) => level * 4);
      assert.equal(nextState.opponentIndex, index);
      assert.equal(nextState.opponent.name, `Pokemon ${index + 1}`);
      Object.assign(battle, nextState);
    }
    assert.equal(GameRules.nextTrainerBattleState(battle, (level) => level * 4), null);
  }
});

test("Gym coins and badges are awarded only on the first clear", () => {
  const firstClear = GameRules.gymVictoryReward({ gymBadges: { 1: [] } }, 1, 0, 500);
  assert.deepEqual(firstClear, { firstClear: true, coinAmount: 500, badges: [0] });

  const replay = GameRules.gymVictoryReward({ gymBadges: { 1: firstClear.badges } }, 1, 0, 500);
  assert.deepEqual(replay, { firstClear: false, coinAmount: 0, badges: [0] });
});

test("trainer coin rewards only define the requested level differences", () => {
  const rewards = [
    GameRules.trainerCoinReward(15, 20),
    GameRules.trainerCoinReward(20, 20),
    GameRules.trainerCoinReward(25, 20)
  ];
  assert.deepEqual(rewards, [375, 250, 125]);
  assert.equal(rewards.reduce((total, reward) => total + reward, 0), 750);
  assert.equal(GameRules.trainerCoinReward(19, 20), null);
  assert.equal(GameRules.trainerCoinReward(19, 20, { withinFourLevels: 80 }), 80);
});

test("move-set changes retain remaining PP and enforce four unique available moves", () => {
  const availableMoves = [
    { name: "tackle", pp: 35, maxPp: 35 },
    { name: "quick-attack", pp: 30, maxPp: 30 },
    { name: "thunder-shock", pp: 30, maxPp: 30 },
    { name: "tail-whip", pp: 30, maxPp: 30 },
    { name: "swift", pp: 20, maxPp: 20 }
  ];
  const currentMoves = [
    { name: "tackle", pp: 4, maxPp: 35 },
    { name: "quick-attack", pp: 17, maxPp: 30 }
  ];

  const changed = GameRules.buildMoveSet(
    ["tackle", "quick-attack", "thunder-shock", "swift"],
    availableMoves,
    currentMoves
  );
  assert.deepEqual(changed.map(({ name, pp }) => [name, pp]), [
    ["tackle", 4], ["quick-attack", 17], ["thunder-shock", 30], ["swift", 20]
  ]);
  assert.throws(() => GameRules.buildMoveSet(
    ["tackle", "tackle"], availableMoves, currentMoves
  ), /more than once/);
  assert.throws(() => GameRules.buildMoveSet(
    ["unknown"], availableMoves, currentMoves
  ), /not available/);
  assert.throws(() => GameRules.buildMoveSet(
    ["tackle", "quick-attack", "thunder-shock", "tail-whip", "swift"],
    availableMoves,
    currentMoves
  ), /at most four/);
});

test("move accuracy is a bounded percentage and respects stages", () => {
  assert.equal(GameRules.hitChance(75), 75);
  assert.equal(GameRules.hitChance(75, 1, 0), 100);
  assert.equal(GameRules.hitChance(75, 0, 1), 56);
  assert.equal(GameRules.hitChance(null), 100);
});

test("move resolution handles misses, power, and same-type bonus", () => {
  const attacker = { level: 20, attack: 60, types: ["fire"] };
  const defender = { defense: 40 };
  const move = { power: 50, accuracy: 80, type: "fire" };
  const missed = GameRules.resolveMove(move, attacker, defender, () => 0.9);
  assert.equal(missed.hit, false);
  assert.equal(missed.damage, 0);

  const hit = GameRules.resolveMove(move, attacker, defender, () => 0);
  assert.equal(hit.hit, true);
  assert.equal(hit.hitChance, 80);
  assert.equal(hit.stab, true);
  assert.ok(hit.damage > 1);
});

test("move resolution applies weakness, resistance, and immunity matchups", () => {
  const attacker = { level: 20, attack: 60, types: ["fire"] };
  const neutral = GameRules.resolveMove(
    { power: 50, accuracy: 100, type: "fire" },
    attacker,
    { defense: 40, types: ["normal"] },
    () => 0
  );
  const superEffective = GameRules.resolveMove(
    { power: 50, accuracy: 100, type: "fire" },
    attacker,
    { defense: 40, types: ["grass", "steel"] },
    () => 0
  );
  const immune = GameRules.resolveMove(
    { power: 50, accuracy: 100, type: "electric" },
    { ...attacker, types: ["electric"] },
    { defense: 40, types: ["ground"] },
    () => 0
  );

  assert.equal(neutral.effectiveness, 1);
  assert.equal(superEffective.effectiveness, 4);
  assert.ok(superEffective.damage > neutral.damage);
  assert.equal(immune.effectiveness, 0);
  assert.equal(immune.damage, 0);
});

test("healing items target valid HP or status conditions and never exceed maximum HP", () => {
  const injured = { hp: 30, maxHp: 40, status: null };
  const full = { hp: 40, maxHp: 40, status: null };
  const poisoned = { hp: 40, maxHp: 40, status: "poisoned" };
  const fainted = { hp: 0, maxHp: 40, status: null };
  const potion = { heal: 20 };
  const antidote = { status: "poisoned" };
  const revive = { revive: 0.5 };

  assert.equal(GameRules.canUseHealingItem(potion, injured), true);
  assert.equal(GameRules.canUseHealingItem(potion, full), false);
  assert.equal(GameRules.canUseHealingItem(antidote, full), false);
  assert.equal(GameRules.canUseHealingItem(antidote, poisoned), true);
  assert.equal(GameRules.canUseHealingItem(revive, fainted), true);
  assert.equal(GameRules.canUseHealingItem(revive, injured), false);
  assert.equal(GameRules.applyHealingItem(potion, injured).hp, 40);
  assert.equal(GameRules.applyHealingItem(antidote, poisoned).status, null);
  assert.equal(GameRules.applyHealingItem(revive, fainted).hp, 20);
  assert.throws(() => GameRules.applyHealingItem(potion, full), /cannot be used/);
});
