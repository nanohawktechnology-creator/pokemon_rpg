(function (root) {
  const REGIONS = [
    ["Kanto", "Indigo League"],
    ["Johto", "Johto League"],
    ["Hoenn", "Hoenn League"],
    ["Sinnoh", "Sinnoh League"],
    ["Unova", "Unova League"],
    ["Kalos", "Kalos League"],
    ["Alola", "Alola Pokémon League"],
    ["Galar", "Galar League"],
    ["Paldea", "Paldea League"]
  ];

  const generations = [
    { region: "Kanto", league: "Indigo League", challengeLabel: "Gyms", leaders: [
      { name: "Brock", type: "Rock", gym: "Pewter Gym", location: "Pewter City", badge: "Boulder Badge", team: ["Geodude", "Onix", "Nidoran♀", "Sandshrew", "Rattata"], ace: "Onix" },
      { name: "Misty", type: "Water", gym: "Cerulean Gym", location: "Cerulean City", badge: "Cascade Badge", team: ["Staryu", "Starmie", "Goldeen", "Psyduck", "Horsea"], ace: "Starmie" },
      { name: "Lt. Surge", type: "Electric", gym: "Vermilion Gym", location: "Vermilion City", badge: "Thunder Badge", team: ["Voltorb", "Pikachu", "Raichu", "Magnemite", "Electabuzz"], ace: "Raichu" },
      { name: "Erika", type: "Grass", gym: "Celadon Gym", location: "Celadon City", badge: "Rainbow Badge", team: ["Victreebel", "Tangela", "Vileplume", "Weepinbell", "Gloom"], ace: "Vileplume" },
      { name: "Koga", type: "Poison", gym: "Fuchsia Gym", location: "Fuchsia City", badge: "Soul Badge", team: ["Koffing", "Muk", "Weezing", "Golbat", "Venonat"], ace: "Weezing" },
      { name: "Sabrina", type: "Psychic", gym: "Saffron Gym", location: "Saffron City", badge: "Marsh Badge", team: ["Kadabra", "Mr. Mime", "Venomoth", "Alakazam", "Hypno"], ace: "Alakazam" },
      { name: "Blaine", type: "Fire", gym: "Cinnabar Gym", location: "Cinnabar Island", badge: "Volcano Badge", team: ["Growlithe", "Ponyta", "Rapidash", "Arcanine", "Magmar"], ace: "Arcanine" },
      { name: "Giovanni", type: "Ground", gym: "Viridian Gym", location: "Viridian City", badge: "Earth Badge", team: ["Rhyhorn", "Dugtrio", "Nidoqueen", "Nidoking", "Rhydon"], ace: "Rhydon" }
    ]},
    { region: "Johto", league: "Johto League", challengeLabel: "Gyms", leaders: [
      { name: "Falkner", type: "Flying", gym: "Violet Gym", location: "Violet City", badge: "Zephyr Badge", team: ["Pidgey", "Pidgeotto", "Pidgeot", "Noctowl"], ace: "Pidgeot" },
      { name: "Bugsy", type: "Bug", gym: "Azalea Gym", location: "Azalea Town", badge: "Hive Badge", team: ["Metapod", "Kakuna", "Scyther", "Heracross"], ace: "Scyther" },
      { name: "Whitney", type: "Normal", gym: "Goldenrod Gym", location: "Goldenrod City", badge: "Plain Badge", team: ["Clefairy", "Miltank", "Jigglypuff", "Togetic"], ace: "Miltank" },
      { name: "Morty", type: "Ghost", gym: "Ecruteak Gym", location: "Ecruteak City", badge: "Fog Badge", team: ["Gastly", "Haunter", "Gengar", "Misdreavus"], ace: "Gengar" },
      { name: "Chuck", type: "Fighting", gym: "Cianwood Gym", location: "Cianwood City", badge: "Storm Badge", team: ["Poliwrath", "Machoke", "Primeape", "Hitmonchan"], ace: "Poliwrath" },
      { name: "Jasmine", type: "Steel", gym: "Olivine Gym", location: "Olivine City", badge: "Mineral Badge", team: ["Magnemite", "Magneton", "Steelix", "Skarmory"], ace: "Steelix" },
      { name: "Pryce", type: "Ice", gym: "Mahogany Gym", location: "Mahogany Town", badge: "Glacier Badge", team: ["Seel", "Dewgong", "Piloswine", "Sneasel"], ace: "Piloswine" },
      { name: "Clair", type: "Dragon", gym: "Blackthorn Gym", location: "Blackthorn City", badge: "Rising Badge", team: ["Dratini", "Dragonair", "Kingdra", "Gyarados"], ace: "Dragonite" }
    ]},
    { region: "Hoenn", league: "Hoenn League", challengeLabel: "Gyms", leaders: [
      { name: "Roxanne", type: "Rock", gym: "Rustboro Gym", location: "Rustboro City", badge: "Stone Badge", team: ["Geodude", "Nosepass", "Aron", "Onix"], ace: "Nosepass" },
      { name: "Brawly", type: "Fighting", gym: "Dewford Gym", location: "Dewford Town", badge: "Knuckle Badge", team: ["Machop", "Makuhita", "Meditite", "Hariyama"], ace: "Hariyama" },
      { name: "Wattson", type: "Electric", gym: "Mauville Gym", location: "Mauville City", badge: "Dynamo Badge", team: ["Magnemite", "Voltorb", "Electrike", "Manectric"], ace: "Manectric" },
      { name: "Flannery", type: "Fire", gym: "Lavaridge Gym", location: "Lavaridge Town", badge: "Heat Badge", team: ["Slugma", "Numel", "Torkoal", "Camerupt"], ace: "Torkoal" },
      { name: "Norman", type: "Normal", gym: "Petalburg Gym", location: "Petalburg City", badge: "Balance Badge", team: ["Slakoth", "Vigoroth", "Slaking", "Spinda"], ace: "Slaking" },
      { name: "Winona", type: "Flying", gym: "Fortree Gym", location: "Fortree City", badge: "Feather Badge", team: ["Swellow", "Pelipper", "Altaria", "Skarmory"], ace: "Altaria" },
      { name: "Wallace / Juan", type: "Water", gym: "Sootopolis Gym", location: "Sootopolis City", badge: "Rain Badge", team: ["Tentacool", "Wingull", "Luvdisc", "Sealeo"], ace: "Milotic", configurations: [
        { name: "Ruby / Sapphire Wallace", team: ["Wailmer", "Tentacool", "Luvdisc", "Sealeo"] },
        { name: "Emerald Wallace", team: ["Wailord", "Tentacruel", "Luvdisc", "Milotic"] },
        { name: "Juan", team: ["Luvdisc", "Sealeo", "Seaking", "Kingdra"] }
      ] },
      { name: "Tate and Liza", type: "Psychic", gym: "Mossdeep Gym", location: "Mossdeep City", badge: "Mind Badge", team: ["Solrock", "Lunatone", "Xatu", "Claydol"], ace: "Lunatone" }
    ]},
    { region: "Sinnoh", league: "Sinnoh League", challengeLabel: "Gyms", leaders: [
      { name: "Roark", type: "Rock", gym: "Oreburgh Gym", location: "Oreburgh City", badge: "Coal Badge", team: ["Geodude", "Onix", "Cranidos", "Rampardos"], ace: "Rampardos" },
      { name: "Gardenia", type: "Grass", gym: "Eterna Gym", location: "Eterna City", badge: "Forest Badge", team: ["Turtwig", "Roselia", "Cherrim", "Carnivine"], ace: "Roserade" },
      { name: "Maylene", type: "Fighting", gym: "Veilstone Gym", location: "Veilstone City", badge: "Cobble Badge", team: ["Meditite", "Machoke", "Lucario", "Mienshao"], ace: "Lucario" },
      { name: "Crasher Wake", type: "Water", gym: "Pastoria Gym", location: "Pastoria City", badge: "Fen Badge", team: ["Gyarados", "Quagsire", "Floatzel", "Gastrodon"], ace: "Floatzel" },
      { name: "Fantina", type: "Ghost", gym: "Hearthome Gym", location: "Hearthome City", badge: "Relic Badge", team: ["Drifblim", "Gengar", "Mismagius", "Banette"], ace: "Mismagius" },
      { name: "Byron", type: "Steel", gym: "Canalave Gym", location: "Canalave City", badge: "Mine Badge", team: ["Bronzor", "Magneton", "Steelix", "Bastiodon"], ace: "Bastiodon" },
      { name: "Candice", type: "Ice", gym: "Snowpoint Gym", location: "Snowpoint City", badge: "Icicle Badge", team: ["Snover", "Sneasel", "Abomasnow", "Froslass"], ace: "Abomasnow" },
      { name: "Volkner", type: "Electric", gym: "Sunyshore Gym", location: "Sunyshore City", badge: "Beacon Badge", team: ["Jolteon", "Luxray", "Electivire", "Magnezone"], ace: "Luxray" }
    ]},
    { region: "Unova", league: "Unova League", challengeLabel: "Gyms", leaders: [
      { name: "Cilan / Chili / Cress", type: "Grass / Fire / Water", gym: "Striaton Gym", location: "Striaton City", badge: "Trio Badge", team: ["Lillipup", "Pansage", "Pansear", "Panpour"], ace: "Pansage", configurations: [
        { name: "Black / White Cilan", team: ["Lillipup", "Pansage", "Pansear", "Panpour"] },
        { name: "Black 2 / White 2", team: ["Pansage", "Pansear", "Panpour", "Lillipup"] }
      ] },
      { name: "Lenora", type: "Normal", gym: "Nacrene Gym", location: "Nacrene City", badge: "Basic Badge", team: ["Watchog", "Patrat", "Liepard", "Stoutland"], ace: "Watchog" },
      { name: "Burgh", type: "Bug", gym: "Aspertia Gym", location: "Castelia City", badge: "Insect Badge", team: ["Sewaddle", "Venipede", "Dwebble", "Leavanny"], ace: "Leavanny" },
      { name: "Elesa", type: "Electric", gym: "Nimbasa Gym", location: "Nimbasa City", badge: "Bolt Badge", team: ["Emolga", "Joltik", "Zebstrika", "Eelektross"], ace: "Zebstrika" },
      { name: "Clay", type: "Ground", gym: "Driftveil Gym", location: "Driftveil City", badge: "Quake Badge", team: ["Sandile", "Drilbur", "Excadrill", "Krokorok"], ace: "Excadrill" },
      { name: "Skyla", type: "Flying", gym: "Mistralton Gym", location: "Mistralton City", badge: "Jet Badge", team: ["Swoobat", "Swanna", "Unfezant", "Sigilyph"], ace: "Swanna" },
      { name: "Brycen", type: "Ice", gym: "Icirrus Gym", location: "Icirrus City", badge: "Freeze Badge", team: ["Vanillish", "Beartic", "Cryogonal", "Cubchoo"], ace: "Beartic" },
      { name: "Drayden / Iris", type: "Dragon", gym: "Opelucid Gym", location: "Opelucid City", badge: "Legend Badge", team: ["Druddigon", "Flygon", "Haxorus", "Fraxure"], ace: "Haxorus" }
    ]},
    { region: "Kalos", league: "Kalos League", challengeLabel: "Gyms", leaders: [
      { name: "Viola", type: "Bug", gym: "Santalune Gym", location: "Santalune City", badge: "Bug Badge", team: ["Surskit", "Scatterbug", "Spewpa", "Vivillon"], ace: "Vivillon" },
      { name: "Grant", type: "Rock", gym: "Cyllage Gym", location: "Cyllage City", badge: "Cliff Badge", team: ["Amaura", "Tyrunt", "Onix", "Aurorus"], ace: "Amaura" },
      { name: "Korrina", type: "Fighting", gym: "Shalour Gym", location: "Shalour City", badge: "Rumble Badge", team: ["Mienfoo", "Machoke", "Hawlucha", "Lucario"], ace: "Lucario" },
      { name: "Ramos", type: "Grass", gym: "Coumarine Gym", location: "Coumarine City", badge: "Plant Badge", team: ["Jumpluff", "Weepinbell", "Gogoat", "Bellossom"], ace: "Gogoat" },
      { name: "Clemont", type: "Electric", gym: "Lumiose Gym", location: "Lumiose City", badge: "Voltage Badge", team: ["Emolga", "Magneton", "Heliolisk", "Luxray"], ace: "Heliolisk" },
      { name: "Valerie", type: "Fairy", gym: "Laverre Gym", location: "Laverre City", badge: "Fairy Badge", team: ["Mawile", "Mr. Mime", "Sylveon", "Florges"], ace: "Sylveon" },
      { name: "Olympia", type: "Psychic", gym: "Anistar Gym", location: "Anistar City", badge: "Psychic Badge", team: ["Sigilyph", "Slowking", "Meowstic", "Espeon"], ace: "Meowstic" },
      { name: "Wulfric", type: "Ice", gym: "Snowbelle Gym", location: "Snowbelle City", badge: "Iceberg Badge", team: ["Cryogonal", "Beartic", "Avalugg", "Abomasnow"], ace: "Avalugg" }
    ]},
    { region: "Alola", league: "Alola Pokémon League", challengeLabel: "Island Challenges", leaders: [
      { name: "Hala", type: "Fighting", gym: "Melemele Grand Trial", location: "Iki Town", badge: "Fightinium Z", team: ["Machop", "Makuhita", "Crabrawler", "Hariyama"], ace: "Hariyama", category: "Kahuna" },
      { name: "Olivia", type: "Rock", gym: "Akala Grand Trial", location: "Ruins of Life", badge: "Rockium Z", team: ["Anorith", "Lileep", "Nosepass", "Probopass"], ace: "Probopass", category: "Kahuna" },
      { name: "Nanu", type: "Dark", gym: "Ula'ula Grand Trial", location: "Malie City", badge: "Darkinium Z", team: ["Sableye", "Alolan Rattata", "Alolan Persian", "Krookodile"], ace: "Alolan Persian", category: "Kahuna" },
      { name: "Hapu", type: "Ground", gym: "Poni Grand Trial", location: "Exeggutor Island", badge: "Groundium Z", team: ["Mudbray", "Mudsdale", "Golurk", "Gastrodon"], ace: "Mudsdale", category: "Kahuna" },
      { name: "Ilima", type: "Normal", gym: "Verdant Cavern Trial", location: "Route 2", badge: "Normalium Z", team: ["Yungoos", "Gumshoos", "Smeargle", "Eevee"], ace: "Gumshoos", category: "Trial Captain" },
      { name: "Lana", type: "Water", gym: "Brooklet Hill Trial", location: "Akala Island", badge: "Waterium Z", team: ["Dewpider", "Araquanid", "Chinchou", "Lanturn"], ace: "Araquanid", category: "Trial Captain" },
      { name: "Kiawe", type: "Fire", gym: "Wela Volcano Park Trial", location: "Akala Island", badge: "Firium Z", team: ["Salazzle", "Alolan Marowak", "Growlithe", "Charizard"], ace: "Salazzle", category: "Trial Captain" },
      { name: "Mallow", type: "Grass", gym: "Lush Jungle Trial", location: "Akala Island", badge: "Grassium Z", team: ["Bounsweet", "Steenee", "Tsareena", "Lurantis"], ace: "Tsareena", category: "Trial Captain" },
      { name: "Sophocles", type: "Electric", gym: "Hokulani Observatory Trial", location: "Ula'ula Island", badge: "Electrium Z", team: ["Togedemaru", "Charjabug", "Vikavolt", "Galvantula"], ace: "Vikavolt", category: "Trial Captain" },
      { name: "Acerola", type: "Ghost", gym: "Thrifty Megamart Trial", location: "Ula'ula Island", badge: "Ghostium Z", team: ["Mimikyu", "Shiinotic", "Palossand", "Dhelmise"], ace: "Mimikyu", category: "Trial Captain" },
      { name: "Mina", type: "Fairy", gym: "Haina Desert Trial", location: "Poni Island", badge: "Fairium Z", team: ["Ribombee", "Granbull", "Wigglytuff", "Comfey"], ace: "Ribombee", category: "Trial Captain" }
    ]},
    { region: "Galar", league: "Galar League", challengeLabel: "Gyms", leaders: [
      { name: "Milo", type: "Grass", gym: "Turffield Stadium", location: "Turffield", badge: "Grass Badge", team: ["Gossifleur", "Eldegoss", "Dhelmise", "Dubwool"], ace: "Eldegoss" },
      { name: "Nessa", type: "Water", gym: "Hulbury Stadium", location: "Hulbury", badge: "Water Badge", team: ["Chewtle", "Arrokuda", "Gyarados", "Drednaw"], ace: "Drednaw" },
      { name: "Kabu", type: "Fire", gym: "Motostoke Stadium", location: "Motostoke", badge: "Fire Badge", team: ["Ninetales", "Arcanine", "Centiskorch", "Salazzle"], ace: "Centiskorch" },
      { name: "Bea / Allister", type: "Fighting / Ghost", gym: "Stow-on-Side Stadium", location: "Stow-on-Side", badge: "Fighting / Ghost Badge", team: ["Hitmonlee", "Pangoro", "Machamp", "Sirfetch'd"], ace: "Machamp", configurations: [
        { name: "Sword - Bea", team: ["Hitmonlee", "Pangoro", "Machamp", "Sirfetch'd"] },
        { name: "Shield - Allister", team: ["Galarian Yamask", "Cursola", "Gengar", "Mimikyu"] }
      ] },
      { name: "Opal / Gordie", type: "Fairy / Rock", gym: "Ballonlea / Circhester Stadium", location: "Ballonlea / Circhester", badge: "Fairy / Rock Badge", team: ["Cottonee", "Galarian Weezing", "Togekiss", "Alcremie"], ace: "Alcremie", configurations: [
        { name: "Sword - Opal", team: ["Cottonee", "Galarian Weezing", "Togekiss", "Alcremie"] },
        { name: "Shield - Gordie", team: ["Barbaracle", "Shuckle", "Stonjourner", "Coalossal"] }
      ] },
      { name: "Melony / Bede", type: "Ice / Psychic", gym: "Circhester / Hammerlocke Stadium", location: "Circhester / Hammerlocke", badge: "Ice / Psychic Badge", team: ["Frosmoth", "Galarian Mr. Mime", "Beartic", "Lapras"], ace: "Lapras", configurations: [
        { name: "Sword - Bede", team: ["Gothitelle", "Solrock", "Gardevoir", "Hatterene"] },
        { name: "Shield - Melony", team: ["Frosmoth", "Galarian Mr. Mime", "Beartic", "Lapras"] }
      ] },
      { name: "Piers / Marnie", type: "Dark", gym: "Spikemuth Gym", location: "Spikemuth", badge: "Dark Badge", team: ["Scrafty", "Malamar", "Skuntank", "Obstagoon"], ace: "Obstagoon", configurations: [
        { name: "Sword / Shield - Piers", team: ["Scrafty", "Malamar", "Skuntank", "Obstagoon"] },
        { name: "Post-game Marnie", team: ["Morpeko", "Liepard", "Scrafty", "Grimmsnarl"] }
      ] },
      { name: "Raihan", type: "Dragon", gym: "Hammerlocke Stadium", location: "Hammerlocke", badge: "Dragon Badge", team: ["Gigantamax Duraludon", "Duraludon", "Flygon", "Sandaconda"], ace: "Duraludon" }
    ]},
    { region: "Paldea", league: "Paldea League", challengeLabel: "Gyms", leaders: [
      { name: "Katy", type: "Bug", gym: "Cortondo Gym", location: "Cortondo", badge: "Bug Badge", team: ["Nymble", "Spidops", "Lokix", "Teddiursa"], ace: "Spidops" },
      { name: "Brassius", type: "Grass", gym: "Artazon Gym", location: "Artazon", badge: "Grass Badge", team: ["Smoliv", "Dolliv", "Arboliva", "Sudowoodo"], ace: "Sudowoodo" },
      { name: "Iono", type: "Electric", gym: "Levincia Gym", location: "Levincia", badge: "Electric Badge", team: ["Wattrel", "Bellibolt", "Luxio", "Mismagius"], ace: "Bellibolt" },
      { name: "Kofu", type: "Water", gym: "Cascarrafa Gym", location: "Cascarrafa", badge: "Water Badge", team: ["Veluza", "Wugtrio", "Crabominable", "Clawitzer"], ace: "Wugtrio" },
      { name: "Larry", type: "Normal", gym: "Medali Gym", location: "Medali", badge: "Normal Badge", team: ["Staravia", "Komala", "Dudunsparce", "Flamigo"], ace: "Staravia" },
      { name: "Ryme", type: "Ghost", gym: "Montenevera Gym", location: "Montenevera", badge: "Ghost Badge", team: ["Mimikyu", "Greavard", "Houndstone", "Toxtricity"], ace: "Houndstone" },
      { name: "Tulip", type: "Psychic", gym: "Alfornada Gym", location: "Alfornada", badge: "Psychic Badge", team: ["Espathra", "Gardevoir", "Farigiraf", "Florges"], ace: "Espathra" },
      { name: "Grusha", type: "Ice", gym: "Glaseado Gym", location: "Glaseado Mountain", badge: "Ice Badge", team: ["Cetoddle", "Beartic", "Frosmoth", "Altaria"], ace: "Altaria" }
    ]}
  ];

  function createTeam(species, generation, challengeIndex, configurationIndex = 0) {
    const region = generations[generation - 1];
    if (!region || !region.leaders[challengeIndex]) throw new RangeError("Unknown generation or trainer index");
    const trainer = region.leaders[challengeIndex];
    const config = trainer.configurations?.[configurationIndex];
    const teamNames = config?.team || trainer.team;
    const speciesByName = new Map(species.map((entry) => [String(entry.name).replace(/-/g, " "), entry]));
    const teamSize = generation === 1 ? 5 : 4;
    const selected = [];
    for (const name of teamNames) {
      if (selected.length >= teamSize) break;
      const slug = String(name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const entry = species.find((candidate) => candidate.name === slug) ||
        speciesByName.get(String(name).toLowerCase());
      if (entry && !selected.some((candidate) => candidate.id === entry.id)) selected.push(entry);
    }
    if (selected.length < teamSize) {
      const preferredType = String(trainer.type.split("/")[0].trim()).toLowerCase();
      const candidates = species.filter((entry) => entry.generation === generation &&
        Array.isArray(entry.types) && entry.types.some((type) => type.toLowerCase() === preferredType));
      for (const entry of candidates) {
        if (selected.length >= teamSize) break;
        if (!selected.some((candidate) => candidate.id === entry.id)) selected.push(entry);
      }
    }
    if (selected.length < teamSize) {
      const fallback = species.filter((entry) => entry.generation === generation);
      for (const entry of fallback) {
        if (selected.length >= teamSize) break;
        if (!selected.some((candidate) => candidate.id === entry.id)) selected.push(entry);
      }
    }
    const level = Math.max(8, 8 + (generation - 1) * 8 + challengeIndex * 4);
    return {
      trainer,
      configuration: config || null,
      team: selected.slice(0, teamSize).map((entry) => ({ ...entry, level })),
      aceName: trainer.ace
    };
  }

  const data = Object.freeze({
    regions: Object.freeze(REGIONS),
    generations: Object.freeze(generations),
    createTeam
  });
  root.GameTrainerData = data;
  if (typeof module !== "undefined" && module.exports) module.exports = data;
})(globalThis);
