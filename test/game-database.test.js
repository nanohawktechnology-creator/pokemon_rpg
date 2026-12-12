const test = require("node:test");
const assert = require("node:assert/strict");
const GameDatabase = require("../game-database.js");

test("defensive effectiveness handles dual types and immunities", () => {
  assert.equal(GameDatabase.defensiveMultiplier("fire", ["grass", "steel"]), 4);
  assert.equal(GameDatabase.defensiveMultiplier("electric", ["ground"]), 0);
  assert.equal(GameDatabase.defensiveMultiplier("water", ["fire", "ground"]), 4);
  assert.equal(GameDatabase.defensiveMultiplier("normal", ["ghost"]), 0);
});

test("all 18 types are represented in defensive calculations", () => {
  assert.equal(GameDatabase.types.length, 18);
  for (const type of GameDatabase.types) {
    const multiplier = GameDatabase.defensiveMultiplier(type, ["normal"]);
    assert.equal(typeof multiplier, "number");
    assert.ok([0, 0.25, 0.5, 1, 2, 4].includes(multiplier));
  }
});

test("attacking move validation requires power and excludes status moves", () => {
  assert.equal(GameDatabase.isAttackingMove({ power: 15, category: "physical" }), true);
  assert.equal(GameDatabase.isAttackingMove({ power: 14, category: "special" }), false);
  assert.equal(GameDatabase.isAttackingMove({ power: 80, category: "status" }), false);
});

test("evolution chain flattening preserves branches and conditions", () => {
  const chain = {
    species: { name: "eevee", url: "https://pokeapi.co/api/v2/pokemon-species/133/" },
    evolves_to: [{
      species: { name: "vaporeon", url: "https://pokeapi.co/api/v2/pokemon-species/134/" },
      evolution_details: [{ trigger: { name: "use-item" }, item: { name: "water-stone" }, min_level: null }]
    }]
  };
  const records = GameDatabase.flattenEvolutionChain(chain);
  assert.equal(records.length, 2);
  assert.equal(records[1].parent, "eevee");
  assert.equal(records[0].branches[0].conditions[0].item, "water-stone");
});
