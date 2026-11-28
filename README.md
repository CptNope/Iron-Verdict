# Iron Verdict

A one-on-one 2D fighting game for the browser, in the spirit of Street Fighter and Mortal Kombat. Everything is drawn in code with vector graphics, and all the music and sound is synthesized in code. There are no image or audio files and no build step. It's a single `index.html`.

**Play:** https://cptnope.github.io/Iron-Verdict/

## Features

- **Eight original fighters plus a boss.** Each has different stats, a projectile, an uppercut-type move, a rush, a unique Overdrive super and a themed finisher
- **Arcade mode.** Four CPU fights that get harder, then The Magistrate, a boss with armor. Includes VS screens, a score, continues and an ending
- **Survival mode.** One round per fight, your health carries over with a partial heal, the CPU gets harder, and the boss shows up every fifth fight
- **Trials mode.** Five combo challenges for each fighter (40 in all), with an on-screen step checklist and saved progress. A test script has completed every one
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
- **Nine stages**, procedural music for each stage, synthesized effects and a speech-synthesis announcer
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

Other keys: `Esc` pauses, `Q` quits from pause, `M` mutes all audio and `T` switches the training dummy. Gamepad: X punches, A kicks, Y/B heavy, LB special. The title menu has separate Music and Sound toggles.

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
| The Magistrate | Arcade boss | Gavel Throw | Adjourn (armored) | Final Judgment | Giant gavel |

## How it works

```mermaid
flowchart LR
  Title --> Select[Character select]
  Select -->|Versus / 2P / Training| Intro[Round intro]
  Select -->|Arcade| VS[VS screen]
  Select -->|Survival| Intro
  Select -->|Trials| Trials[Trials: dummy + checklist]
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

## Install it

Open the GitHub Pages site in Chrome, Edge or Safari and use **Install app** (or **Add to Home Screen** on a phone). A service worker (`sw.js`) caches the game the first time it loads, so it runs offline after that. The page is fetched network-first, so new releases show up the next time you're online.

## License

MIT
