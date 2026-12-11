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
