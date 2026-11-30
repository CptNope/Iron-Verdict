# Iron Verdict press kit

Everything here is free to use when writing about Iron Verdict. The game and these assets are MIT-licensed. The Bungee and Chakra Petch fonts in the art are under the SIL Open Font License.

**Links:** play on itch.io at https://cptnope.itch.io/iron-verdict (free, donations welcome: https://cptnope.itch.io/iron-verdict/donate) or GitHub Pages at https://cptnope.github.io/Iron-Verdict/; project page at https://jeremyanderson.tech/project/iron-verdict-browser-fighting-game/; source at https://github.com/CptNope/Iron-Verdict.

| Asset | Size | What it is |
|---|---|---|
| [`screenshots/`](screenshots/) | 1280×720 | Title, character select, five supers (Eclipse Ray, Grave Chains, Hexfield, Glacier Piledriver, Thunder Verdict), Orin vs Vex, Deliver the Verdict, Brandt's finisher, Story mode and How to Play |
| [`iron-verdict-gameplay.gif`](iron-verdict-gameplay.gif) | 640×360 | 11 seconds of Kai Volt vs Nyx on Harbor at Dusk |
| [`itch/cover.png`](itch/cover.png) | 630×500 (and `@2x`) | Store cover |
| [`itch/banner.png`](itch/banner.png) | 960×230 | Wordmark on transparent |
| [`itch/site-hero.png`](itch/site-hero.png) | 1200×450 | Wide header for web pages and social previews |
| [`itch/devlog-launch.png`](itch/devlog-launch.png) | 960×400 | Launch devlog header |
| [`itch/background.png`](itch/background.png), [`itch/embed-bg.png`](itch/embed-bg.png) | 1920×1080, 960×540 | itch.io page and player backgrounds |

The screenshots are real frames from the game's canvas, taken from CPU vs CPU matches. `node tools/build-itch-art.mjs` redraws everything in `itch/` from them, and `sh tools/build-itch.sh` builds the zip for the itch.io upload.

## itch.io upload settings

- Kind of project: **HTML**, with the zip marked **This file will be played in the browser**
- Viewport: **960 × 540**, **Mobile friendly** (landscape), **Fullscreen button** on
- Inside an iframe (or with `?embed` in the URL) the page switches to its embed layout: the game screen fills the frame and, on touch screens, the pad floats over the bottom. The standalone page is unchanged
