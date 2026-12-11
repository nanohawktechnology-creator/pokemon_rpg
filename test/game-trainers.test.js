const test = require("node:test");
const assert = require("node:assert/strict");
const generations = require("../game-trainers.js");
const pokedex = require("../pokedex-data/pokedex.json");

test("original trainer data provides eight distinct typed trainers per generation", () => {
  assert.equal(generations.generations.length, 9);
  for (const [index, trainers] of generations.generations.entries()) {
    assert.equal(trainers.length, 8, `generation ${index + 1}`);
    assert.equal(new Set(trainers.map((trainer) => trainer.name)).size, 8);
    for (const trainer of trainers) {
      assert.ok(trainer.name.length > 0);
      assert.ok(trainer.type.length > 0);
    }
  }
});

test("gym teams are deterministic, type-focused, and have a battle level", () => {
  const species = Array.from({ length: 12 }, (_, index) => ({
    id: index + 1,
    generation: index < 8 ? 1 : 2,
    name: `creature-${index + 1}`,
    types: [index % 2 ? "water" : "rock"]
  }));
  const first = generations.createTeam(species, 1, 0);
  const second = generations.createTeam(species, 1, 0);

  assert.deepEqual(first, second);
  assert.equal(first.team.length, 2);
  assert.ok(first.team.every((entry) => entry.types.includes("rock") && entry.level === 8));
  assert.equal(new Set(first.team.map((entry) => entry.id)).size, first.team.length);
});

test("all 72 original gym teams can be generated from the local species data", () => {
  const species = pokedex.map((entry) => ({
    id: Number(entry.serial),
    name: entry.slug,
    generation: Number(entry.generation),
    types: entry.types.map((type) => type.toLowerCase()),
    base_stats: entry.base_stats,
    image_file: entry.image_file
  }));
  let teamCount = 0;

  for (let generation = 1; generation <= 9; generation += 1) {
    for (let index = 0; index < 8; index += 1) {
      const { team } = generations.createTeam(species, generation, index);
      assert.ok(team.length >= 2, `generation ${generation}, trainer ${index + 1}`);
      assert.equal(new Set(team.map((entry) => entry.id)).size, team.length);
      assert.ok(team.every((entry) => entry.generation === generation && entry.level >= 8));
      teamCount += 1;
    }
  }

  assert.equal(teamCount, 72);
});
