# 3D Golf Game ⛳

A browser-based 3D golf game with custom physics, built with Three.js and Vite as a university team project.

## Screenshots
<p>
  <img src="screenshots/normal.png" width="400" alt="Grass terrain" />
  <img src="screenshots/sand.png" width="400" alt="Sand terrain" />
  <img src="screenshots/smooth.png" width="400" alt="Smooth terrain" />
</p>
<p>
  <img src="screenshots/win.png" width="400" alt="Win screen" />
  <img src="screenshots/lose.png" width="400" alt="Lose screen" />
</p>

## Features
- **Three terrains:** grass, sand and smooth, each with its own friction, bounce and drag
- **Ball physics:** gravity, air drag, lift from backspin, bouncing and rolling
- **Wind:** adjustable strength and direction, with an animated flag
- **Ball types:** normal, light, heavy and bouncy
- **Obstacles and hazards:** trees, boundary walls, water and out-of-bounds
- **Shot setup:** power, launch angle, direction and spin, with a trajectory preview
- **Cameras:** follow camera and free camera
- **Atmosphere:** morning, noon, sunset and night lighting, flying birds and sound

## Controls
| Key | Action |
|---|---|
| `Space` | Shoot |
| `.` / `,` | Increase / decrease power |
| Arrow keys | Aim |
| `C` | Toggle free camera |
| `W` `A` `S` `D` | Move free camera |
| `1` - `4` | Time of day |

## Tech Stack
JavaScript · Three.js · Vite · lil-gui

## Teamwork
A collaborative project: all team members worked across the physics,
game design and rendering.

## Getting Started
```bash
npm install
npm run dev
```
