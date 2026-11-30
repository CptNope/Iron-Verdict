# Changelog

## 1.0.1 — 2026-11-29

### Added
- **On itch.io:** https://cptnope.itch.io/iron-verdict, free with donations welcome, playable in the browser
- **Embed layout.** Inside an iframe (or with `?embed`), the game screen fills the frame and the touch pad floats over it. The standalone page is unchanged
- **Links on the page:** donate on itch.io, the itch.io page, the project page on jeremyanderson.tech and the source on GitHub
- **Search and share tags:** a page title and description, Open Graph and X card tags with the 1200×450 art, and structured data linking the itch.io page, project page and repo
- **Press kit** in `docs/press/`: 12 screenshots, a gameplay GIF, store and website art, and the itch.io upload settings. `tools/build-itch.sh` builds the upload zip and `tools/build-itch-art.mjs` redraws the art

### Fixed
- The header paragraph was missing its closing `>`, which swallowed the closing `</header>` tag

### Changed
- Offline cache bumped to `iron-verdict-v1.0.1`

## 1.0.0 — 2026-11-29

### Added
- **Story mode.** All 11 fighters, the Magistrate included, get a story: a prologue, two rivals and a final opponent, each with a dialogue scene. Scenes use typewriter text, and whoever isn't speaking is dimmed. Losing offers a retry, and the ending screen shows how many retries you used
- **How to Play.** Nine interactive lessons, each with a goal checklist that ticks off as you do it. Lesson text uses your current key bindings, and finishing returns you to the title
- Three achievements (26 in all): First Lesson, Storyteller, Lore Keeper
- The title menu now has 13 entries, with How to Play at the top

### Changed
- Throws can't be teched by the tutorial dummy
- The records screen is more compact so all 26 achievements fit

### Verified
- All 11 stories played through by script, including a loss and retry
- The tutorial completed with real key presses, 8 runs out of 8
- Fuzz test: 300 more matches, no errors

## 0.9.0 — 2026-11-29

### Added
- **Orin**, a tide monk. Undertow is a counter stance: get hit during it and he strikes back with a launching blow (projectiles are absorbed for meter, and throws beat it). He also has Tide Wave, a forward-surging Riptide, the Tsunami super and a waterspout finisher
- **Vex**, a hex engineer. Her Proximity Mine sits on the floor, arms after a moment and must be crouch-blocked. She also has Static Field, Volt Knee, the Hexfield super and a minefield finisher
- Two stages: Coral Pier (with a Stage Verdict) and Night Market
- Trials, endings, win quotes and alternate colors for both fighters
- Character select is now a 6 × 2 grid and stage select is 6 wide

### Changed
- The CPU steps over or backs away from armed mines, and throws, or waits out, counter stances
- Replays now store fighter ids, so adding fighters never changes which fighter an old replay loads
- Achievements that said "all eight fighters" or "all 40 trials" now cover the whole roster

### Balance
- 6,600 Hard CPU vs CPU matches: every fighter now wins between 47.5% and 55.2%
- Juno: health 1100 → 1140, damage ×1.08 → ×1.10

### Verified
- Fuzz test: 1.4 million frames with no errors or stuck states
- All 50 trials completable

## 0.8.0 — 2026-11-29

A quality pass: balance from simulation, crash hunting, performance and phone fixes.

### Changed
- **Balance**, tuned from 4,320 Hard CPU vs CPU matches. The spread of win rates went from 22.8–76.1% to 44.5–55.9%
  - Sable: heavy chain reach 70 → 56, heavy punch slower to start and recover, Chain Whirl has 4 hits instead of 5 with less reach and invincibility, Grave Slide easier to punish, health 980 → 930, Grapple Line damage lowered
  - Brandt: damage ×1.10 → ×1.05, health 1100 → 1080, Iron Lariat damage 55 → 46 and invincibility 9 → 6 frames (reach kept, so his trials still work)
  - Zeph: health 930 → 910, slightly slower, Gale Cutter damage 75 → 68
  - Juno: health 1050 → 1100, speed 3.4 → 3.8, Plasma Orb damage 85 → 95, Rocket Fist starts faster
  - The Magistrate (playable): health 1150 → 1360, damage ×1.08 → ×1.22, faster walk
- Replay rules version is now `r2`, so replays recorded before this balance pass are labelled as possibly out of date

### Fixed
- Landscape phones: the game now fills the screen with the touch buttons laid over it. Before, the game and buttons were pushed off-screen
- Portrait phones: the SP button was cut off. The action buttons are now a 2 × 2 block, with a hint to turn the phone
- Quick taps on touch buttons could be missed. Touch presses are now queued like keyboard presses

### Verified
- Fuzz test: about 2 million frames of random inputs with no errors or stuck states
- All 40 trials still completable after tuning
- Steady 60 fps in real play

## 0.7.0 — 2026-11-29

### Added
- **Team Battle**: three fighters against a random CPU team. The winner of each bout stays in with the health they have left plus a 20% heal
- **23 achievements**, with pop-up notices and a **Records** screen that also lists best scores and trial progress
- **Gold colors** for a fighter after you clear Arcade with them (lock in with SP)
- **Options** screen: change keys for both players, plus CPU difficulty, music, sound, announcer, screen shake, reduced flashes and an input display that works in every mode. Settings are saved in the browser
- Replays record the rules version they were made with, so later balance changes flag old replays instead of drifting silently

### Changed
- The title menu moved CPU difficulty, music and sound into Options

## 0.6.0 — 2026-11-29

### Added
- **Replays**: the last five versus matches (CPU, 2 player or online) are saved automatically. Watch them at 1×, 2× or 4×, pause them, and share them as `IV1:` codes. Each replay checks its final state against the original match
- **The Magistrate is playable** after you clear Arcade, with lower health and damage than his boss version, plus an alternate color
- A **Random** slot on character select
- **Stage select** for Versus CPU, 2 player, Training and online (the host chooses)
- An ending for The Magistrate

### Changed
- The CPU's decisions use a seeded random generator, so matches replay exactly
- Character select is now a 5 × 2 grid
- Rematch starts a fresh match, so each rematch is saved as its own replay

## 0.5.0 — 2026-11-28

### Added
- **Online versus**: a room-code lobby, a fighter select for both players, and delay-based lockstep netcode over WebRTC (PeerJS 1.5.5, loaded only when you go online)
- Input delay set from the measured ping (2–8 frames). The game waits for late inputs and shows "Waiting for opponent"
- Ping and delay readout during online matches
- A checksum every 2 seconds that stops the match if the two games ever drift apart
- Rematch from either player, back to fighter select, leaving the room, and disconnect and timeout handling
- `#localnet` mode, which links two tabs of the same browser over BroadcastChannel for testing

## 0.4.0 — 2026-11-28

### Added
- **Trials mode**: five combo challenges for each fighter, with a step checklist, combo damage and saved progress. A headless test script has completed all 40
- **Stage Verdicts** (↓ ↓ + K during the verdict): fiery, icy and spectral pits on Iron Foundry, Glacier Pass and Catacomb Gate, and blast-offs on Sky Terrace and Launch Pad
- **SP button** for one-button specials (keyboard R/U and '/Num 4, gamepad LB, and an SP button on the touch controls)
- Move lists for each fighter on the select screen (press H) and in the pause menu
- A CPU vs CPU demo that starts after 15 seconds on the title screen
- The CPU sometimes picks a Stage Verdict when it wins

### Changed
- Gravel's Mountain Breaker starts faster, so it combos from a heavy punch
- Brandt's Iron Lariat reaches further

## 0.3.0 — 2026-11-28

### Added
- **Sable**, a chain fighter. Her Grapple Line pulls her to the opponent on hit, so she can follow up. She also has a long-reach chain heavy punch, a Chain Whirl, a low Grave Slide, the Grave Chains super and a chain-bind finisher
- **Juno**, a robot zoner. She hovers if you hold up while falling, and has a Plasma Orb, an anti-air Sky Orb (↓ ↘ → + K), a Thruster uppercut, a long-range Rocket Fist, the Satellite Strike orbital-laser super and an orbital-beam finisher
- Two stages: Catacomb Gate and Launch Pad
- **Survival mode**: one round per fight with health carried over, the CPU gets harder as you go, and the boss shows up every fifth fight
- Alternate colors for every fighter (lock in with Kick). Mirror matches use them automatically
- Win quotes, and an Arcade ending for each fighter
- Best Arcade score and best Survival streak, saved in the browser and shown on the title screen
- Installable PWA: web app manifest, icons and an offline service worker for GitHub Pages

### Changed
- Character select is now a 4 × 2 grid
- The CPU uses Juno's Sky Orb against jump-ins and doesn't throw Sable's short-range line from full screen

## 0.2.0 — 2026-11-28

### Added
- **Brandt**, a grappler with the Frost Wave (hits low), Iron Lariat, an Avalanche Drop command grab and the Glacier Piledriver super grab
- **Zeph**, with a double jump, Gale Cutter, Cyclone, the Tailwind pass-through rush and the Tempest tornado super
- **The Magistrate**, the Arcade boss: bigger, tougher, with an armored heavy punch, a Gavel Throw and the Final Judgment beam
- A unique Overdrive super for every fighter: punch barrage (Kai), fire spin (Rhea), full-screen quake (Gravel), beam (Nyx), super grab (Brandt), tornado (Zeph)
- New finishers: an ice prison (Brandt), a cyclone (Zeph) and a giant gavel (Magistrate)
- **Arcade mode**: four CPU fights that get harder plus the boss, VS screens, a score, a continue countdown and an ending
- Three stages: Glacier Pass, Sky Terrace and High Court
- Procedural music for each stage, with separate Music and Sound toggles
- Dashes and backdashes (the backdash is briefly invincible)
- Wall bounces from rushes and heavy counter hits
- Throw techs
- Training mode now shows an input display, the current combo's hits and damage, and your best combo

### Changed
- Character select is now a 3 × 2 grid
- The CPU punishes unsafe moves it blocks, uses reversals on wake-up, dashes, finishes combos with supers and techs throws

## 0.1.0 — 2026-11-28

First playable version.

- Four fighters: Kai Volt, Rhea Ember, Gravel and Nyx
- Normals, chains, specials, throws, juggles and the Overdrive super
- Verdict finishers with a separate effect for each fighter
- 1P vs CPU (three difficulties), 2P local and Training modes
- Four stages, Web Audio sound effects and an announcer
- Keyboard, gamepad and touch controls
