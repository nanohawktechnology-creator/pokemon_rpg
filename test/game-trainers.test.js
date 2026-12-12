const test = require("node:test");
const assert = require("node:assert/strict");
const generations = require("../game-trainers.js");
const pokedex = require("../pokedex-data/pokedex.json");
const generationData = require("../data/gym-generations.json");
const badgeData = require("../data/gym-badges.json");
const itemData = require("../data/items.json");

test("generation, badge, and item data cover every region and required inventory category", () => {
  assert.equal(Object.keys(generationData).length, 9);
  assert.equal(Object.keys(badgeData).length, 9);
  assert.equal(itemData.healing.length, 13);
  assert.equal(itemData.pokeballs.length, 14);
});

test("gym data provides distinct typed challenge leaders for every generation", () => {
  assert.equal(generations.generations.length, 9);
  for (const [index, trainers] of generations.generations.entries()) {
    assert.ok(trainers.leaders.length >= 8, `generation ${index + 1}`);
    assert.equal(new Set(trainers.leaders.map((trainer) => trainer.name)).size, trainers.leaders.length);
    for (const trainer of trainers.leaders) {
      assert.ok(trainer.name.length > 0);
      assert.ok(trainer.type.length > 0);
    }
  }
});

test("gym teams are deterministic, complete, and have a battle level", () => {
  const species = Array.from({ length: 12 }, (_, index) => ({
    id: index + 1,
    generation: index < 8 ? 1 : 2,
    name: `creature-${index + 1}`,
    types: [index % 2 ? "water" : "rock"]
  }));
  const first = generations.createTeam(species, 1, 0);
  const second = generations.createTeam(species, 1, 0);

  assert.deepEqual(first, second);
  assert.equal(first.team.length, 5);
  assert.ok(first.team.every((entry) => entry.level === 8));
  assert.ok(first.team.some((entry) => entry.types.includes("rock")));
  assert.equal(new Set(first.team.map((entry) => entry.id)).size, first.team.length);
});

test("all configured gym and equivalent teams can be generated from the local species data", () => {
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
    for (let index = 0; index < generations.generations[generation - 1].leaders.length; index += 1) {
      const { team } = generations.createTeam(species, generation, index);
      assert.equal(team.length, generation === 1 ? 5 : 4, `generation ${generation}, trainer ${index + 1}`);
      assert.equal(new Set(team.map((entry) => entry.id)).size, team.length);
      assert.ok(team.every((entry) => entry.level >= 8));
      teamCount += 1;
    }
  }

  assert.equal(teamCount, 75);
});
