# Iron Verdict

A one-on-one 2D fighting game for the browser, in the spirit of Street Fighter and Mortal Kombat. Everything is drawn in code with vector graphics, and all the music and sound is synthesized in code. There are no image or audio files and no build step. It's a single `index.html`.

**Play free:** **https://cptnope.itch.io/iron-verdict** (itch.io) or **https://cptnope.github.io/Iron-Verdict/** (GitHub Pages). More about the game: [Iron Verdict on jeremyanderson.tech](https://jeremyanderson.tech/project/iron-verdict-browser-fighting-game/).

**Support it:** Iron Verdict is free and always will be. If you enjoy it, you can [donate on itch.io](https://cptnope.itch.io/iron-verdict/donate) (any amount helps), star this repo, or check out [more games and projects by Jeremy Anderson Tech](https://jeremyanderson.tech/projects/).

![Iron Verdict gameplay: Kai Volt vs Nyx on Harbor at Dusk](docs/press/iron-verdict-gameplay.gif)

| | |
|---|---|
| ![Nyx's Eclipse Ray super](docs/press/screenshots/03-nyx-eclipse-ray.png) | ![Deliver the Verdict: the finisher prompt](docs/press/screenshots/08-deliver-the-verdict.png) |
| ![Character select with all eleven slots](docs/press/screenshots/02-character-select.png) | ![Story mode dialogue scene](docs/press/screenshots/10-story-mode.png) |

**Discord:** chat and voice in **#iron-verdict** on the [Jeremy Anderson Tech server](https://discord.gg/eXWcYpUf4T), with a voice channel for playing together.

## Features

- **Story mode.** Every fighter, the Magistrate included, has a prologue, two rival fights and a final showdown, with dialogue scenes before each fight and their own ending. Lose a fight and you can retry it
- **How to Play.** A nine-lesson interactive tutorial (move, attack, block, combo, specials, uppercut, throw, dash, Overdrive). Each lesson checks what you actually do and shows your own key bindings
- **Ten original fighters plus a boss.** Each has different stats, a projectile, an uppercut-type move, a rush, a unique Overdrive super and a themed finisher
- **Arcade mode.** Four CPU fights that get harder, then The Magistrate, a boss with armor. Includes VS screens, a score, continues and an ending
- **Survival mode.** One round per fight, your health carries over with a partial heal, the CPU gets harder, and the boss shows up every fifth fight
- **Trials mode.** Five combo challenges for each fighter (50 in all), with an on-screen step checklist and saved progress. A test script has completed every one
- **Online versus.** Host a room, share the four-letter code, and fight a friend on another machine. It uses delay-based lockstep netcode over a direct browser-to-browser connection (PeerJS)
- **Replays.** Your last five versus matches (CPU, 2 player or online) are saved in your browser. Watch them at 1×, 2× or 4×, or share one as a text code that a friend pastes into the Replays screen
- **Unlockable Magistrate.** Clear Arcade once and the boss becomes playable (toned down from his boss stats). The select screen also has a **Random** slot
- **Stage select** for Versus CPU, 2 player, Training and online (the host picks the stage)
- **Team Battle.** Pick three fighters and face a random CPU team. Each bout is one round, and the winner stays in with the health they have left plus a 20% heal
- **Achievements.** 23 of them, shown as pop-up notices and on a **Records** screen, along with your best scores
- **Gold colors.** Clear Arcade with a fighter to unlock their gold colors (lock in with SP on the select screen)
- **Options.** Change keys for both players, plus CPU difficulty, music, sound, announcer, screen shake, reduced flashes and an input display for every mode. Settings are saved in your browser
- **Versus CPU** (Easy / Normal / Hard), **2 players** on one keyboard and **Training** mode (input display, combo damage, and a dummy that can stand, block or fight)
- **Fighting-game systems:**
  - Motion inputs and a move buffer
  - Chains (P → K → H) and cancels into specials or supers
  - Dashes and backdashes
  - Launchers and juggles, plus wall bounces
  - Throws you can tech, and command grabs
  - Lows to crouch-block and jump-ins to stand-block
  - Counter hits, armor and chip damage
- **Alternate colors** (lock in with Kick). Mirror matches get the alternate colors automatically
- **Win quotes**, and an Arcade ending for each fighter
- **Best scores** for Arcade and Survival, saved in your browser
- **Installable PWA** that works offline once you've loaded it
- **Stage Verdicts.** Stage finishers on Iron Foundry, Glacier Pass, Catacomb Gate (the floor opens into a pit) and on Sky Terrace and Launch Pad (the loser is blasted off-screen)
- **SP button.** One-button specials for touch and new players. The motion inputs still work
- **Move lists** for each fighter: press H on the select screen, or pause during a fight
- **Demo mode.** Leave the title screen alone for 15 seconds to watch two CPUs fight
- **Verdict finishers.** Win the deciding round and the loser stands dazed. Press back, forward + Heavy to shatter them
- **Eleven stages**, procedural music for each stage, synthesized effects and a speech-synthesis announcer
- **Controls:** keyboard, gamepad and on-screen touch

## Controls

| Action | Player 1 | Player 2 |
|---|---|---|
| Move / jump / crouch | `W` `A` `S` `D` | Arrow keys |
| Punch (P) | `F` or `J` | `,` or `Num 1` |
| Kick (K) | `G` or `K` | `.` or `Num 2` |
| Heavy (H) | `H` or `L` | `/` or `Num 3` |
| Special (SP) | `R` or `U` | `'` or `Num 4` |
| Block | Hold away from your opponent | Same |
| Dash / backdash | Tap forward or back twice | Same |
| Alt color (select screen) | Lock in with `G` | Lock in with `.` |

Other keys: `Esc` pauses, `Q` quits from pause, `M` mutes all audio and `T` switches the training dummy. All fighting keys can be changed in **Options**. Gamepad: X punches, A kicks, Y/B heavy, LB special. The title menu has separate Music and Sound toggles.

## Move list

Directions assume you are facing right.

| Input | Move |
|---|---|
| ↓ ↘ → + P | Projectile (Sable's line pulls her in on hit) |
| ↓ ↘ → + K | Juno only: Sky Orb, an anti-air projectile |
| → ↓ ↘ + P | Rising uppercut, invincible on startup (Brandt: spinning lariat) |
| ↓ ↙ ← + K | Rush (Nyx teleports, Zeph passes through, Brandt does a command grab) |
| ↓ ↘ → + H | Overdrive super (needs a full meter) |
| ↓ + H | Launcher |
| ↓ + K | Sweep (low, knockdown) |
| → + H, up close | Throw. Press P or H as you're grabbed to tech it |
| ← → + H | Verdict finisher (deciding round only) |
| ↓ ↓ + K | Stage Verdict, on stages that have one |
| SP | Projectile. → + SP rush, ↓ + SP uppercut, ← + SP super (full meter), ↓ + SP during the verdict for a Stage Verdict |

## Roster

| Fighter | Style | Projectile | Rush | Overdrive super | Finisher |
|---|---|---|---|---|---|
| Kai Volt | Balanced boxer | Arc Bolt | Surge Kick | Thunder Verdict: a dash into a 10-hit punch barrage | Lightning |
| Rhea Ember | Fast, lighter hits | Flame Disc | Blaze Rush | Inferno Waltz: a spinning fire rush | Fire pillar |
| Gravel | Slow, heavy, more health | Boulder Toss | Shoulder Charge (armored) | Mountain Breaker: a full-screen quake (crouch-block it) | Stone spikes |
| Nyx | Quick ninja | Night Star | Shadow Step (teleport) | Eclipse Ray: a screen-wide beam | Blades |
| Brandt | Grappler | Frost Wave (hits low) | Avalanche Drop (command grab) | Glacier Piledriver: a super grab | Ice prison |
| Zeph | Air mobility, double jump | Gale Cutter | Tailwind (passes through) | Tempest: a traveling multi-hit tornado | Cyclone |
| Sable | Long reach, chains | Grapple Line (pulls her to you) | Grave Slide (hits low) | Grave Chains: chains burst from the floor and travel across it | Chain bind |
| Juno | Robot zoner, hovers | Plasma Orb / Sky Orb | Rocket Fist (long range) | Satellite Strike: an orbital laser that tracks the opponent | Orbital beam |
| Orin | Counter fighter | Tide Wave | Undertow (counter stance: get hit during it and Orin strikes back; throws beat it) | Tsunami: a full-height wave that rolls across the stage | Waterspout |
| Vex | Trap engineer | Proximity Mine (sits on the floor, arms after a moment, crouch-block it) | Volt Knee | Hexfield: an instant cage of electricity around the opponent | Minefield |
| The Magistrate | Arcade boss | Gavel Throw | Adjourn (armored) | Final Judgment | Giant gavel |

## How it works

```mermaid
flowchart LR
  Title --> Select[Character select]
  Select -->|Versus / 2P / Training| Intro[Round intro]
  Select -->|Arcade| VS[VS screen]
  Select -->|Story| Scene[Dialogue scene]
  Scene --> Intro
  Title -->|How to Play| Lesson[Lesson: goals checklist]
  Lesson -->|all goals met| Lesson
  Lesson -->|lesson 9 done| Title
  Select -->|Survival| Intro
  Select -->|Trials| Trials[Trials: dummy + checklist]
  Select -->|Team Battle| Bout[Bout: winner stays in]
  Bout -->|both teams still have fighters| Bout
  Bout -->|one team is out| Over
  Select -->|Versus / 2P / Training| Stage[Stage select]
  Stage --> Intro
  Title --> Replays[Replays: list or paste a code]
  Replays --> Intro
  Title -->|15 s idle| Demo[CPU vs CPU demo]
  Demo -->|Any button| Title
  VS --> Intro
  Intro --> Fight
  Fight -->|KO| KO
  Fight -->|Timer hits 0| RoundEnd[Round end]
  KO -->|Not the deciding round| RoundEnd
  KO -->|Deciding round| Verdict[Loser dazed]
  Verdict -->|Back, Forward + H| Exec[Finisher]
  Verdict -->|Down, Down + K| StageExec[Stage Verdict]
  StageExec --> RoundEnd
  Verdict -->|Normal hit or timeout| KO
  Exec --> RoundEnd
  RoundEnd -->|No one has 2 wins| Intro
  RoundEnd -->|Match over, Versus| Over[Rematch or select]
  RoundEnd -->|Arcade, you won| Next{Boss beaten?}
  Next -->|No| VS
  Next -->|Yes| Ending
  RoundEnd -->|Arcade, you lost| Continue
  RoundEnd -->|Story, you won| Scene2{Last fight?}
  Scene2 -->|No| Scene
  Scene2 -->|Yes| Ending
  RoundEnd -->|Story, you lost| Retry[Try again?]
  Retry -->|Yes| Intro
  RoundEnd -->|Survival, you won| Intro
  RoundEnd -->|Survival, you lost| Over
  Continue -->|Yes| Intro
  Continue -->|No| Title
```

```mermaid
flowchart TD
  Loop[60 Hz fixed step] --> Input[Read keyboard, gamepad and touch]
  Input --> Hist[Record direction history, buffer buttons, detect dashes]
  Hist --> Freeze{Super flash, slow motion or hitstop?}
  Freeze -->|Yes| Skip[Skip simulation for this frame]
  Freeze -->|No| Update[Update fighters, CPU and projectiles]
  Update --> Hits[Hitboxes at hand and foot joints vs body hurtboxes]
  Hits --> Push[Push fighters apart and update facing]
  Push --> Render[Draw stage, fighters, effects and HUD]
  Music[Music scheduler on an interval] -.-> Audio[Web Audio graph]
```

```mermaid
flowchart LR
  Decide[CPU decision, every few frames] --> Threat{Incoming attack or projectile?}
  Threat -->|Yes| Def[Block high or low, jump, or counter with a super]
  Threat -->|No| AntiAir{Opponent jumping in?}
  AntiAir -->|Yes| DP[Uppercut or launcher]
  AntiAir -->|No| Range{Distance}
  Range -->|Far| Zone[Projectile, dash in, walk in]
  Range -->|Mid| Poke[Kick, rush, jump-in]
  Range -->|Close| Combo[Chain, cancel into special, end with a super]
  Block[After blocking an unsafe move] --> Punish[Punish]
  Wake[Getting up] --> Reversal[Reversal uppercut or block]
```

Fighters are skeletons with eleven pose angles (torso, head, two arms and two legs). Poses are blended every frame. A tapered "capsule" is drawn for each limb. Attack hitboxes follow the actual fist or foot joint, and hurtboxes are built from the body joints, so a crouch or a kick changes what can be hit. Each CPU difficulty level sets the CPU's reaction time, how often it blocks, how aggressive it is and how often it techs throws. The boss uses a fourth level, harder than Hard.

## Replays

A fight plays out exactly the same way for the same button presses, so a replay is just the button state of both players for every frame, plus the starting conditions. That's the fighters, colors, stage, CPU level and a random seed. The CPU uses its own seeded random generator for its decisions, so CPU matches replay exactly too. Visual effects still use ordinary randomness, since they never change the outcome.

- Button states are stored run-length encoded. A full three-round match comes to about 10–20 KB.
- Each replay records the rules version it was made with. If a later update changes how fights play, older replays are labelled as possibly out of date instead of silently drifting.
- A replay code is `IV1:` followed by base64 JSON. Codes are checked when loaded, and anything malformed is rejected.
- At the end of a replay, the game compares a checksum of the final state with the one saved from the original match, and tells you whether they match.
- Test results: CPU and 2-player matches recorded with random button mashing, then played back, ended with identical health, round wins and checksums.

## Online play

1. On the title menu choose **Online**, then **Host a room**. You get a four-letter room code.
2. Your opponent opens the same site, chooses **Online**, types the code and picks **Join**.
3. You each pick a fighter on your own screen. The host is P1 and the guest is P2, and you both use the P1 keys (or gamepad 1, or touch).
4. After a match, either player can press F / Enter for a rematch. Esc goes back to fighter select, and Esc again leaves the room.

How it works:

- **Lockstep.** The fight is deterministic, so the only randomness is in visual effects and the CPU. Each browser runs its own copy of the match, and only button states are sent: 18 bits per frame.
- **Input delay.** Inputs are scheduled a few frames ahead. The host picks the delay from the measured ping, from 2 to 8 frames. If the opponent's input for a frame hasn't arrived, the game waits for it instead of guessing.
- **Desync check.** Every 2 seconds both sides compare a checksum of the match state. If they ever differ, the match is stopped instead of continuing out of sync.
- **Connection.** The browsers connect directly with WebRTC. The public PeerJS server is used only to introduce them. Some strict corporate or mobile networks block direct connections.
- **Where it works.** Online play needs the GitHub Pages version. The claude.ai preview sandbox blocks WebRTC.

A test harness runs two clients linked through a `BroadcastChannel` transport (open the page with `#localnet` in two tabs of the same browser). It played full matches with 60–100 ms of random lag on every message, through finishers, rematches and back to fighter select, and the two sides stayed identical frame for frame.

```mermaid
sequenceDiagram
  participant H as Host browser
  participant S as PeerJS server
  participant G as Guest browser
  H->>S: register room ironverdict-ABCD
  G->>S: connect to ironverdict-ABCD
  S-->>H: introduce peers
  H-->>G: direct WebRTC data channel
  G->>H: fighter pick
  H->>G: start (fighters, colors, input delay)
  loop every frame
    H->>G: my buttons for frame N + delay
    G->>H: my buttons for frame N + delay
    Note over H,G: both simulate frame N once both inputs are in
  end
  H->>G: checksum every 120 frames
  G->>H: checksum every 120 frames
```

## Testing and balance

Nobody had played the game before this pass, so the testing is automated. Each fighter's win rate below comes from the CPU playing both sides, which measures how well the CPU uses each fighter's moves. It isn't a substitute for skilled human players.

**Balance (0.9.0).** 6,600 CPU vs CPU matches on Hard, with every fighter facing every other fighter 60 times from each side:

| Fighter | Win rate |
|---|---|
| Orin | 55.2% |
| Zeph | 52.8% |
| Vex | 51.8% |
| Juno | 51.0% |
| Brandt | 50.2% |
| Nyx | 49.2% |
| Kai Volt | 48.3% |
| Rhea Ember | 48.3% |
| Sable | 47.8% |
| The Magistrate (playable) | 47.8% |
| Gravel | 47.5% |

Orin and Vex debuted at 78% and 80%. The fixes were weaker Riptide and Static Field moves, shorter-lived mines that no longer knock down, and lower health and damage. The CPU also learned to step over mines and to throw Orin out of his counter stance.

On Normal the picture changes: the slow, high-health fighters do much better, because the easier CPU rarely punishes mistakes. From one run to the next, a fighter's win rate moves by roughly ±4%.

**Fuzz test.** 544 matches (about 3.4 million frames) over 0.8.0 and 0.9.0 of random button presses for both players, across every pairing, with alternate colors and random supers. Every frame it checks for errors, invalid numbers, fighters outside the stage, health out of range, fighters stuck in one state for 10 seconds or more, and screens that never advance. None were found.

**Performance.** In a real 60 fps match the slowest frame was 16.8 ms, and none went over 50 ms. Game logic takes about 0.02 ms per frame and drawing about 2–3 ms.

**Trials.** A script plays through all 50 trials after every balance change, to confirm each is still possible.

**Story mode (1.0.0).** A script plays all 11 stories from prologue to ending, including losing a fight and retrying it, and checks that progress and both story achievements are saved.

**How to Play (1.0.0).** A script finishes all nine lessons using real key presses at human speed, eight runs out of eight. Making it reliable turned up three tutorial problems, all fixed: the block lesson's dummy chose its attacks at random (it now alternates high and low), the dummy could break throws, and the combo lesson told you to press "quickly", which drops inputs. It now tells you to press each button as the last one hits.

**Fuzz test (1.0.0).** A further 300 matches (900,000 frames), clean.

## Install it

Open the GitHub Pages site in Chrome, Edge or Safari and use **Install app** (or **Add to Home Screen** on a phone). A service worker (`sw.js`) caches the game the first time it loads, so it runs offline after that. The page is fetched network-first, so new releases show up the next time you're online.

## itch.io build and press kit

`sh tools/build-itch.sh` zips the game for the itch.io HTML upload. Screenshots, the GIF, store art and the upload settings are in the [press kit](docs/press/README.md); `node tools/build-itch-art.mjs` redraws the art.

## Support

Iron Verdict is free. If you'd like to support it, [donate on itch.io](https://cptnope.itch.io/iron-verdict/donate). Bug reports and ideas are welcome in [Issues](https://github.com/CptNope/Iron-Verdict/issues).

Made by [Jeremy Anderson Tech](https://jeremyanderson.tech/), a web agency in Worcester County, Massachusetts. Other free browser games: [Nullstorm](https://jeremyanderson.tech/project/nullstorm-browser-bullet-hell/), [Voltline](https://jeremyanderson.tech/project/voltline-neon-browser-platformer/), [Lanternfall](https://jeremyanderson.tech/project/lanternfall-browser-jrpg/) and [Chess RPG Tactics](https://jeremyanderson.tech/project/chess-rpg-tactics/).

## License

MIT
