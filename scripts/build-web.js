const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const webDirectory = path.join(root, "www");
const webFiles = ["index.html", "app.js", "game-bootstrap.js", "game-rules.js", "game-database.js", "battle-animations.js", "game-trainers.js", "style.css", "pokeball.svg", "icons", "pokedex-data", "data"];

fs.mkdirSync(webDirectory, { recursive: true });

for (const file of webFiles) {
  fs.cpSync(path.join(root, file), path.join(webDirectory, file), {
    recursive: true,
    force: true
  });
}

console.log(`Copied ${webFiles.length} web assets into www/.`);
