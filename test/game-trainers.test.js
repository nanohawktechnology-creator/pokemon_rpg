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
  assert.deepEqual(generations.generations.map((entry) => entry.roman), [
    "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"
  ]);
  for (const [index, trainers] of generations.generations.entries()) {
    assert.equal(trainers.generation, index + 1);
    assert.ok(trainers.leaders.length >= 8, `generation ${index + 1}`);
    assert.equal(new Set(trainers.leaders.map((trainer) => trainer.name)).size, trainers.leaders.length);
    for (const trainer of trainers.leaders) {
      assert.equal(trainer.generation, index + 1);
      assert.ok(trainer.name.length > 0);
      assert.ok(trainer.type.length > 0);
    }
  }
});

test("Pokédex records map to one of the nine correct generations", () => {
  const generationForId = (id) => {
    if (id <= 151) return 1;
    if (id <= 251) return 2;
    if (id <= 386) return 3;
    if (id <= 493) return 4;
    if (id <= 649) return 5;
    if (id <= 721) return 6;
    if (id <= 809) return 7;
    if (id <= 905) return 8;
    return 9;
  };
  assert.equal(pokedex.length, 1025);
  for (const entry of pokedex) {
    const id = Number(entry.serial);
    assert.ok(Number.isInteger(entry.generation) && entry.generation >= 1 && entry.generation <= 9);
    assert.equal(entry.generation, generationForId(id), `${entry.name} (#${id})`);
  }
});

test("all configured Gym teams use existing Pokédex entries, configured aces, and required team sizes", () => {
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
      const leader = generations.generations[generation - 1].leaders[index];
      for (let configIndex = 0; configIndex < (leader.configurations?.length || 1); configIndex += 1) {
        const { team, aceName } = generations.createTeam(species, generation, index, configIndex);
        assert.equal(team.length, generation === 1 ? 5 : 4, `generation ${generation}, trainer ${leader.name}`);
        assert.equal(new Set(team.map((entry) => entry.id)).size, team.length);
        assert.ok(team.every((entry) => entry.level >= 8));
        assert.equal(team.filter((entry) => entry.isAce).length, 1);
        assert.ok(team.some((entry) => entry.battleName === aceName));
        teamCount += 1;
      }
    }
  }

  assert.ok(teamCount >= 75);
  assert.throws(() => generations.createTeam([], 1, 0), /Pokédex entry is missing/);
  assert.throws(() => generations.createTeam(species, 8, 3, 99), /Unknown Gym battle configuration/);
});
