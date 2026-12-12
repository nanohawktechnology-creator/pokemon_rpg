const test = require("node:test");
const assert = require("node:assert/strict");
const BattleAnimations = require("../battle-animations.js");

test("representative move names receive move-specific animation categories", () => {
  assert.equal(BattleAnimations.mappingFor({ name: "Ember" }), "small-fire");
  assert.equal(BattleAnimations.mappingFor({ name: "Water Gun" }), "water-shot");
  assert.equal(BattleAnimations.mappingFor({ name: "Thunderbolt" }), "lightning-arcs");
  assert.equal(BattleAnimations.mappingFor({ name: "Solar Beam" }), "solar-beam");
  assert.equal(BattleAnimations.mappingFor({ name: "Earthquake" }), "groundquake");
  assert.equal(BattleAnimations.mappingFor({ name: "Dragon Pulse" }), "dragon-beam");
  assert.equal(BattleAnimations.mappingFor({ name: "Dazzling Gleam" }), "sparkle-explosion");
});

test("every unknown attacking move receives a visible fallback category", () => {
  for (const name of ["Unknown Beam", "Unknown Punch", "Unknown Slash", "New Move"]) {
    const category = BattleAnimations.mappingFor({ name });
    assert.equal(typeof category, "string");
    assert.ok(category.length > 0);
  }
});

test("effectiveness labels cover immunity, resistance, weakness, and neutral hits", () => {
  assert.equal(BattleAnimations.effectivenessLabel({ effectiveness: 0 }), "Immune");
  assert.equal(BattleAnimations.effectivenessLabel({ effectiveness: 0.5 }), "Not Very Effective");
  assert.equal(BattleAnimations.effectivenessLabel({ effectiveness: 2 }), "Super Effective");
  assert.equal(BattleAnimations.effectivenessLabel({ effectiveness: 1 }), "");
});
