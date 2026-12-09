# Burst Bubble

<p align="center">
  <img src="Images/burst-bubble-img.png" alt="Burst Bubble logo" width="420">
</p>

**Burst Bubble** is a browser arcade game built with plain HTML, CSS, and JavaScript. Bubbles fall from the top of the screen — click them to burst them and score points before they reach the bottom. If a single bubble touches the ground line, the game is over and your final score is shown.

## Play online

**[▶ Play Burst Bubble](https://thiagohdmiranda.github.io/BurstBubble/)** — hosted on GitHub Pages.

## Screenshots

| Main menu | Gameplay |
| :---: | :---: |
| ![Main menu](screenshots/main-menu.png) | ![Gameplay](screenshots/gameplay.png) |
| **Options** | **How to play** |
| ![Options screen](screenshots/options.png) | ![How to play screen](screenshots/how-to-play.png) |

## How to play

- **Objective:** burst every falling bubble before it reaches the bottom of the screen.
- **Controls:** click (mouse down) on a bubble to burst it. Press `Esc` or the pause button in the top-right corner to pause/resume.
- **Scoring:** smaller bubbles fall faster but are worth more points.

| Bubble | Size | Points |
| :---: | :---: | :---: |
| White | 80px | 10 |
| Red | 70px | 20 |
| Green | 60px | 30 |
| Blue | 50px | 40 |
| Light blue (cyan) | 40px | 50 |

### Special bubbles

A special bubble spawns every 15 seconds:

| Bubble | Effect |
| :---: | :--- |
| **Yellow** | Moves side to side like a grenade. When clicked, it shakes, glows, and explodes — bursting every bubble currently on screen and awarding all of their points. |
| **Black** | When burst, splits into 3 small child bubbles worth 60 points each. |
| **Pink (magenta)** | Freezes time and stops all bubbles. Click the central clock bubble to extend the freeze. |

### Options

- **Difficulty** controls how often new bubbles spawn: Easy (4s), Normal (3s), Hard (1s), or Impossible (0.5s).
- **Sounds** and **Music** sliders (0–10) adjust effects and background music volume independently.

## Running locally

There is no build step and no dependencies — just serve the folder over HTTP (ES modules don't load reliably from `file://`):

```bash
# Option 1: Python
python -m http.server 8000

# Option 2: Node.js
npx serve .
```

Then open `http://localhost:8000` in your browser and click anywhere once loading finishes (this also unlocks audio playback, as required by browser autoplay policies).

## Project structure

```
burst_bubble/
├── index.html       # Page markup: loading, menu, options, how-to-play, game area
├── style.css        # Layout, bubble styles, and all animations
├── loading.js       # Dynamic module loading + loading-screen flow
├── index.js         # Game state, bubble spawning, start/end of a run, score
├── bubble.js        # Falling movement and bottom-line (game over) detection
├── createBubble.js  # Bubble DOM creation, burst effects, special-bubble behavior
├── menu.js          # Screen navigation and pause/resume logic
├── options.js       # Difficulty, volume controls, and audio assets
├── setInterval.js   # Pausable interval-timer wrapper
├── setTimeOut.js    # Pausable timeout-timer wrapper
├── playPause.js     # Play/pause helper class
├── Audio/           # Music and sound effects (.mp3)
├── Images/          # Background artwork and logo
└── screenshots/     # Screenshots used in this README
```

## Tech stack

- **HTML5** for the page structure and screens
- **CSS3** animations for menus, bubbles, explosions, and floating point effects
- **Vanilla JavaScript (ES modules)** for game logic — no frameworks
- **HTMLAudioElement** with local `.mp3` files for music and sound effects
- **Google Fonts** (Luckiest Guy / Margarine) for the UI typography

## Notes

Burst Bubble is a personal project focused on hand-rolled game logic in vanilla JS — including custom pausable timers, so the whole game (spawns, animations, and sound effects) can freeze and resume cleanly. There is no backend or persistent save data: the score is shown at the end of each run.
