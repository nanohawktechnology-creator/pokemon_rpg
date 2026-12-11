(function (root) {
  const trainers = [
    [
      ["Aven Vale", "Rock"], ["Brynn Moss", "Water"], ["Cora Flint", "Electric"], ["Darel Tide", "Grass"],
      ["Eira Thorn", "Poison"], ["Fenn Quill", "Psychic"], ["Galen Ember", "Fire"], ["Hollis Stone", "Ground"]
    ],
    [
      ["Ivara Reed", "Flying"], ["Jory Ash", "Bug"], ["Kessa Brook", "Normal"], ["Lio Frost", "Ghost"],
      ["Maren Bramble", "Fighting"], ["Noll Slate", "Steel"], ["Orin Drift", "Ice"], ["Pella Wren", "Dragon"]
    ],
    [
      ["Quin Rowan", "Rock"], ["Rhea Dusk", "Fighting"], ["Soren Vale", "Electric"], ["Tavi Cinder", "Fire"],
      ["Uma Brook", "Normal"], ["Vero Gale", "Flying"], ["Willa Star", "Psychic"], ["Xavi Tide", "Water"]
    ],
    [
      ["Yara Flint", "Rock"], ["Zevra Moss", "Grass"], ["Alera Fenn", "Fighting"], ["Bram Alder", "Water"],
      ["Cai Drift", "Ghost"], ["Demi Shard", "Steel"], ["Eamon Slate", "Ice"], ["Fia Snow", "Electric"]
    ],
    [
      ["Garrick Loom", "Grass"], ["Halia Knot", "Normal"], ["Ione Lark", "Bug"], ["Jalen Volt", "Electric"],
      ["Kori Dune", "Ground"], ["Lessa Wing", "Flying"], ["Maven Frost", "Ice"], ["Nira Scale", "Dragon"]
    ],
    [
      ["Orren Spindle", "Bug"], ["Piri Flint", "Rock"], ["Quilla Vale", "Fighting"], ["Riven Grove", "Grass"],
      ["Sola Watt", "Electric"], ["Tarin Prism", "Fairy"], ["Uli Wisp", "Psychic"], ["Vexa Snow", "Ice"]
    ],
    [
      ["Wren Hollow", "Normal"], ["Xanthe Tide", "Water"], ["Yestin Coal", "Fire"], ["Zuri Moss", "Grass"],
      ["Aster Coil", "Electric"], ["Bela Night", "Ghost"], ["Cato Bloom", "Fairy"], ["Daro Soil", "Ground"]
    ],
    [
      ["Etta Green", "Grass"], ["Faris Deep", "Water"], ["Gwen Ash", "Fire"], ["Hux Iron", "Fighting"],
      ["Irie Prism", "Fairy"], ["Joss Crag", "Rock"], ["Kade Shade", "Dark"], ["Luma Sky", "Dragon"]
    ],
    [
      ["Mira Thread", "Bug"], ["Nolan Root", "Grass"], ["Oona Spark", "Electric"], ["Pavel Tide", "Water"],
      ["Quora Plain", "Normal"], ["Rafi Wisp", "Ghost"], ["Sera Gleam", "Psychic"], ["Tomas Rime", "Ice"]
    ]
  ].map((generation) => Object.freeze(generation.map(([name, type]) => Object.freeze({ name, type }))));

  function createTeam(species, generation, challengeIndex) {
    const trainer = trainers[generation - 1]?.[challengeIndex];
    if (!trainer) throw new RangeError("Unknown generation or trainer index");

    const generationSpecies = species.filter((entry) => entry.generation === generation);
    const matchingSpecies = generationSpecies.filter((entry) =>
      Array.isArray(entry.types) && entry.types.some((type) => type.toLowerCase() === trainer.type.toLowerCase())
    );
    if (!generationSpecies.length) throw new Error(`No species available for generation ${generation}`);

    const teamSize = Math.min(generationSpecies.length, 2 + Math.floor(challengeIndex / 3));
    const selected = [];
    const addFrom = (candidates) => {
      if (!candidates.length || selected.length === teamSize) return;
      const start = (generation * 97 + challengeIndex * 53) % candidates.length;
      for (let offset = 0; offset < candidates.length && selected.length < teamSize; offset += 1) {
        const candidate = candidates[(start + offset) % candidates.length];
        if (!selected.some((entry) => entry.id === candidate.id)) selected.push(candidate);
      }
    };
    addFrom(matchingSpecies);
    addFrom(generationSpecies);
    const level = Math.max(8, Math.floor((8 + (generation - 1) * 8 + challengeIndex * 4) / 2));
    const team = selected.map((entry) => ({
      ...entry,
      level
    }));
    return { trainer, team };
  }

  const data = Object.freeze({
    generations: Object.freeze(trainers),
    createTeam
  });
  root.GameTrainerData = data;
  if (typeof module !== "undefined" && module.exports) module.exports = data;
})(globalThis);
