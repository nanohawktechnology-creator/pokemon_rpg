# Pokemon-RPG

Pokemon RPG is a small browser-based game prototype. Open `index.html` in a browser to play.

## Features

- Create a trainer profile and choose Bulbasaur, Charmander, or Squirtle.
- Save profiles in the current browser, load any saved profile, and manage profiles.
- After creating or loading a profile, use the game menu for Maps, Battles, Pokemon, Pokemon Center, and Trainer options.
- Choose from six maps: Forest, Fire, Mansion, Factory, Ice, and Cave.
- Exploring has a 25% chance to find no Pokemon. Otherwise, wild encounters are limited to base-stage Pokemon in your currently unlocked generation; Legendary and Mythical Pokemon appear at levels 70–100, and other wild Pokemon appear at levels 8–15. Defeat a wild Pokemon and use an owned Poke Ball to attempt a catch; shiny odds are 1 in 4,096.
- Progress through regional Gym challenges (Alola Island Trials in Gen 7), earned by meeting each challenge's recommended team power. Each challenge awards 500 coins, and trainer battle wins award 250 coins. Unlock the next generation only after earning all 8 regional challenge marks and reaching the cumulative unique-Pokemon target: 75 in Gen 1, 150 by Gen 2, and so on.
- Spend coins in Poke Mart and Super Pokemart on Poke Balls, Rare Candies, evolution stones, and other evolution items. New trainers start with 1,000 coins and 5 Poke Balls. Rare Candies raise a Pokemon's level by one; use Evolve when it meets its next evolution's level or item requirements.
- Keep 1–6 Pokemon on your team; when a battler faints, switch to another able teammate from the battle prompt. Heal the current team for free at the Pokemon Center.
- View your collection and team in My Pokemon and My Team, track unique species collected, and manage team membership without removing your last teammate.
- Search the Gen 1–9 Pokedex (1,025 Pokemon), with species descriptions and stats provided by the PokeAPI. Internet access is required.
- Battle rival trainers through a playable attack loop, with HP tracking and a persistent battles-won stat. Gym challenge and Trainer battle menus are available, plus Poke Mart, Super Pokemart, a Bag, Pokemons Market, profile, statistics, and ranking sections.
- Choose a preferred language from English, Spanish, French, Japanese, Chinese, Portuguese, or German.
- View the sync status. Cloud sync is not configured, so profiles remain on the device where they were created.

The interface is currently available in English; choosing another language saves the preference but does not translate the game yet. Online rankings and cloud sync are not implemented.

## Android APK

The Android app is packaged with Capacitor. Install Node.js 24 or newer, a JDK supported by Android Gradle Plugin, and Android SDK Platform 36 with Build Tools 37.0.0. Then run:

```sh
npm install
npm run android:apk
```

The debug APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`. The build script copies the current game and Pokedex assets into the Capacitor web directory before compiling.
