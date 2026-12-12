# Pokemon-RPG

Pokemon RPG is a small browser-based game prototype. Open `index.html` in a browser to play.

## Play-test site

Play the current `main` build at [pokemon_rpg on GitHub Pages](https://nanohawktechnology-creator.github.io/pokemon_rpg/). Game progress is saved in this browser.

## Features

- Create a trainer profile and choose Bulbasaur, Charmander, or Squirtle.
- Save profiles in the current browser, load any saved profile, and manage profiles.
- After creating or loading a profile, use the permanent four-section toolbar: Maps, Battle, Pokémons, and Trainer. The toolbar adapts to mobile screens and keeps the existing game state while changing sections.
- Choose from six maps: Forest, Fire, Mansion, Factory, Ice, and Cave. Encounters retain the existing 25% no-encounter chance, generation restrictions, shiny odds, and map-specific type pools.
- Challenge eight original gym trainers per generation in turn-based battles. Trainer names are original, and teams are generated deterministically from local species/type data. Original animated badge art and trainer portraits are shown; badges and first-time rewards are saved only after winning.
- The My Pokémon collection supports search, generation/type filters, sorting, details, and 40-record pages (up to 30 pages); it only shows Pokémon actually collected. Manage a six-slot team, reorder teammates, and never remove the last teammate.
- Search the complete Gen 1–9 Pokédex (1,025 Pokémon) by name/number, generation, type, or caught status. Species descriptions, stats, height, weight, and move references are supplied by the PokeAPI; internet access is required for detailed entries.
- Heal active Pokémon for free at the Pokémon Center, including HP and recorded status/PP data. Healing items, Poké Balls, Rare Candies, and evolution items are integrated with the Bag.
- Player EXP and individual Pokémon EXP are tracked separately. Profile and statistics pages show progression, collection, battle records, badges, and coin totals.
- Battles use a custom ruleset, not an exact game-generation match. The next-level thresholds are `100 + 20 × player level` and `80 + 25 × Pokémon level`. Victory EXP starts at `32 + 8 × opponent level`, multiplied by 1.0 for wild battles, 1.35 for trainers, or 1.75 for gyms; the player receives 55% of the Pokémon reward. Move accuracy and power feed a stat-based damage formula with a 5% critical chance, a 0.85–1.0 damage roll, and a 1.25 same-type bonus. Learned move details and evolution chains are loaded from PokeAPI; no game ROM data is used.
- The Poké Mart uses the listed coin catalogue and saves purchase transactions. The two Master Ball offers (500 and 5,000 coins) are intentionally separate. Super Poké Mart packages are displayed as unavailable until a verified redemption provider is configured; they do not grant free coins.
- Capture and healing item effects are displayed from local game rules, with original vector icons for shop and inventory items.
- Profiles remain in local browser storage, including team, inventory, badges, map exploration, EXP, battle results, and transactions. Cloud sync is not configured.
- Pokémon information popups provide all 18 defensive and offensive type matchups, base stats, evolution chains, and tier status. Tier rankings remain `Unranked` until an authenticated local ranking source is supplied; the app does not invent competitive rankings.
- Wild encounters use PokeAPI learnset and species data for level-up moves and evolution metadata. Status moves and moves below 15 power are excluded from battle move selection. Legendary and Mythical encounters are separate and rate-limited.
- Wild, trainer, and gym battles share a reusable SVG/CSS animation engine with move-specific elemental mappings, impact, fainting, switching, capture, effectiveness, critical-hit, and screen-shake effects. Battle animation speed and reduced motion can be configured under Options.
- Choose a preferred language from English, Spanish, French, Japanese, Chinese, Portuguese, or German.
- View the sync status. Cloud sync is not configured, so profiles remain on the device where they were created.

The interface is currently available in English; choosing another language saves the preference but does not translate the game yet. Online rankings and cloud sync are not implemented. Gym trainers, portraits, team lineups, and badge artwork are original content; teams are generated locally rather than copied from game rosters.

## Android APK

The Android app is packaged with Capacitor. Install Node.js 24 or newer, a JDK supported by Android Gradle Plugin, and Android SDK Platform 36 with Build Tools 37.0.0. Then run:

```sh
npm install
npm run android:apk
```

The debug APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`. The build script copies the current game and Pokedex assets into the Capacitor web directory before compiling.
