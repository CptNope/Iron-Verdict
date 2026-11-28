# Iron Verdict

A one-on-one 2D fighting game for the browser, in the spirit of Street Fighter and Mortal Kombat. Everything is drawn in code with vector graphics: no image files and no build step. It's a single `index.html`.

## Play

Open `index.html` in a browser. To host it, turn on GitHub Pages for the `main` branch (root folder).

## Features

- Four original fighters, each with different stats, a projectile, a rising uppercut, a rush move and an Overdrive super
- Motion inputs (quarter-circle, uppercut-style, back-quarter-circle), a move buffer, chains (P → K → H) and special cancels
- Launchers and juggles, a sweep that must be blocked low, jump-ins that must be blocked standing, throws, counter hits and armor
- Best-of-three rounds, a 99-second timer, time-over decisions and FLAWLESS wins
- **Verdict finisher:** win the deciding round and the loser stands dazed. Press back, forward + Heavy to shatter them. Each fighter has a themed version (lightning, fire, stone spikes, blades)
- Modes: 1P vs CPU (Easy / Normal / Hard), 2P on one keyboard, and Training (the dummy can stand, block or fight back)
- Four stages, synthesized Web Audio sound effects and a speech-synthesis announcer
- Keyboard, gamepad and on-screen touch controls

## Controls

| Action | Player 1 | Player 2 |
|---|---|---|
| Move / jump / crouch | `W` `A` `S` `D` | Arrow keys |
| Punch (P) | `F` or `J` | `,` or `Num 1` |
| Kick (K) | `G` or `K` | `.` or `Num 2` |
| Heavy (H) | `H` or `L` | `/` or `Num 3` |
| Block | Hold away from your opponent | Same |

Other keys: `Esc` pauses, `Q` quits from pause, `M` mutes and `T` switches the training dummy. Gamepad: X punches, A kicks, Y/B heavy.

## Move list

Directions assume you are facing right.

| Input | Move |
|---|---|
| ↓ ↘ → + P | Projectile |
| → ↓ ↘ + P | Rising uppercut (invincible on startup) |
| ↓ ↙ ← + K | Rush (Nyx teleports behind the opponent) |
| ↓ ↘ → + H | Overdrive super (needs a full meter) |
| ↓ + H | Launcher |
| ↓ + K | Sweep (low, knockdown) |
| → + H, up close | Throw |
| ← → + H | Verdict finisher (deciding round only) |

## Roster

| Fighter | Style | Projectile | Uppercut | Rush | Super |
|---|---|---|---|---|---|
| Kai Volt | Balanced boxer | Arc Bolt | Rising Current | Surge Kick | Thunder Verdict |
| Rhea Ember | Fast, lighter hits | Flame Disc | Phoenix Rise | Blaze Rush | Inferno Waltz |
| Gravel | Slow, heavy, more health | Boulder Toss | Quarry Spike | Shoulder Charge (armored) | Mountain Breaker |
| Nyx | Quick ninja | Night Star | Moon Reaper | Shadow Step (teleport) | Eclipse Ray |

## How it works

```mermaid
flowchart LR
  Title --> Select[Character select]
  Select --> Intro[Round intro]
  Intro --> Fight
  Fight -->|KO| KO
  Fight -->|Timer hits 0| RoundEnd[Round end]
  KO -->|Not the deciding round| RoundEnd
  KO -->|Deciding round| Verdict[Loser dazed]
  Verdict -->|Back, Forward + H| Exec[Finisher]
  Verdict -->|Normal hit or timeout| KO
  Exec --> RoundEnd
  RoundEnd -->|No one has 2 wins| Intro
  RoundEnd -->|Someone has 2 wins| Over[Match over]
  Over -->|Rematch| Intro
  Over -->|Esc| Select
```

```mermaid
flowchart TD
  Loop[60 Hz fixed step] --> Input[Read keyboard, gamepad and touch]
  Input --> Hist[Record direction history and buffer buttons]
  Hist --> Freeze{Super flash, slow motion or hitstop?}
  Freeze -->|Yes| Skip[Skip simulation for this frame]
  Freeze -->|No| Update[Update fighters, AI and projectiles]
  Update --> Hits[Hitboxes at hand and foot joints vs body hurtboxes]
  Hits --> Push[Push fighters apart and update facing]
  Push --> Render[Draw stage, fighters, effects and HUD]
```

Fighters are skeletons with eleven pose angles (torso, head, two arms and two legs). Poses are blended every frame. A tapered "capsule" is drawn for each limb. Attack hitboxes follow the actual fist or foot joint, and hurtboxes are built from the body joints, so a crouch or a kick changes what can be hit.

## License

MIT
