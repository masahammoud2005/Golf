**Project Codebase Intelligence Report**

Generated: 2026-06-14

**Overview**:
- Purpose: A small 3D golf-like game built with Three.js and Vite. Systems-based architecture with object factories, game systems, and a GUI-driven `params` object.
- New features: terrain mode selection, wind controls, ball type selection, day/night sky switching, free camera movement, flying birds, a bat indicator, and trajectory prediction.
- Entry point: `src/main.js` — bootstraps renderer, scene, GUI and initializes the game.

**Run / Build**:
- Dev: `npm run dev` (Vite)
- Build: `npm run build`
- Public assets: `public/` (textures, sounds)

**High-level architecture**:
- Core: `src/core/` — scene, renderer, camera, controls, lights.
- Game: `src/game/` — world creation (`createWorld.js`), systems (`createSystems.js`), input (`createInput.js`), `initGame.js` orchestrator, and terrain mode control.
- Systems: `src/systems/` — physics, launch, trajectory, input, camera, terrain visuals, day/night, birds, bat, collision, out-of-bounds, flag, power, water, and audio.
- Objects: `src/objects/` — mesh/group factories (ball, hole, ground, trees, flag, birds, bat, direction arrow).
- UI / controls: `src/ui/` — DOM-based UI updaters; `src/controls/gui.js` — lil-gui params panel for shooting, reset, wind, ball type, and terrain.
- Config: `src/config/` — `graphicsConfig`, `gameConfig`, `physicsConfig`, `ballTypes`.
- Utils/world: `src/world/` — environment builders (trees, bunkers, water, boundaries, flowers, environment extras).
- Terrain: `src/game/terrain/` — terrain state, type definitions, and visual update controller.

**Key files and exported symbols (folder-by-folder)**

**src/main.js**
- Role: App bootstrap. Creates `trajectoryLine`, calls `initGame()` and wires `params` GUI actions to returned functions (`shoot`, `reset`, `cameraShake`). Contains `animate()` loop that calls `game.update(dt)` and `renderer.render()`.

**src/core/**
- `scene.js`: exports `scene` and preloaded environment textures (morning/noon/sunset/night).
- `renderer.js`: exports a `WebGLRenderer` instance and appends the canvas to `#app`.
- `camera.js`: builds `THREE.PerspectiveCamera` using `GRAPHICS_CONFIG`.
- `controls.js`: constructs `OrbitControls`.
- `lights.js`: exports `ambientLight` and `sunLight` with shadow settings.

**src/config/**
- `graphicsConfig.js`: camera params, follow offsets, shadow map size.
- `gameConfig.js`: course size, hole and ball start positions, water/bunker locations.
- `physicsConfig.js`: gravity, drag, ball mass/radius, fixed dt, `BAT_MASS`.
- `ballTypes.js`: ball options with mass and coefficient of restitution used by launch and trajectory.

**src/game/**
- `createWorld.js`: instantiates `ground`, `golfBall`, `hole`, `arrowHelper`, `flagGroup`, bat object, and environment items (trees, palms, flowers, water, bunkers, birds). Returns the object references required by systems.
- `createInput.js`: initializes browser input, maps keyboard controls, and returns `{ input, keys }`. Supports free camera toggle, shoot by `Space`, day/night keys, and charge/decrease power keys.
- `createSystems.js`: wires systems into a single `update(deltaTime, input)` loop and exports actions like `shoot`, `cameraShake`, `resetGame`, and `velocity` state.
- `initGame.js`: orchestrates world, day system, input, and systems; returns the `game` object with `update`, `reset`, `world`, and `systems`.
- `terrain/terrainSystem.js`: tracks current terrain type and exposes `getTerrain()` state.
- `terrain/terrainTypes.js`: defines terrain properties for grass, sand, and smooth modes.
- `terrain/terrainController.js`: updates ground material and scene décor visibility based on selected terrain.

**src/systems/**
- `physicsSystem.js`: main physics integrator; applies gravity, drag, lift, collisions, and ground interactions using terrain-specific friction/bounce and out-of-bounds checks.
- `aeroForces.js`: computes aerodynamic forces (drag, lift, backspin based on `params.spin`).
- `groundInteractions.js`: handles bounce, roll, friction, and bunker interaction using current terrain properties.
- `launchSystem.js`: computes launch velocity from `params` (power, angle, direction, ball type) and sets `gameState.isMoving`.
- `trajectorySystem.js`: simulates projectile path and updates a `THREE.Line` geometry for prediction.
- `inputSystem.js`: maps keyboard input to state flags, supports free camera mode, and invokes shooting/camera shake/day switching.
- `cameraSystem.js`: camera follow, free camera movement, and camera shake.
- `powerSystem.js`: modifies `params.power` while charging or when decreasing power keys are pressed.
- `holeSystem.js`: detects ball-in-hole and triggers win logic/reset.
- `waterSystem.js`: water collision detection and lose state.
- `soundSystem.js`: audio initialization and sound playback for hits and hole events.
- `daySystem.js`: day/night mode switching updates scene background, light settings, and bird visibility.
- `birdsSystem.js`: updates bird movement and wing flapping.
- `batSystem.js`: positions the bat visual around the ball while trajectory prediction is visible.
- `collisionSystem.js`: collision helpers for trees, boundaries, and leaves interactions.
- `outOfBoundsSystem.js`: out-of-bounds detection.
- `flagSystem.js`: flag animation and wind-based waving.
- `gameSystem.js`: stroke counter tracking and reset logic.
- `resetSystem.js`: resets ball/velocity/camera state and resets stroke/round data.

**src/objects/**
- Individual factories: `golfBall.js`, `ground.js`, `hole.js`, `flag.js`, `tree.js`, `flower.js`, `directionArrow.js`, `birds.js`, `bat.js`, `palmTree.js`.
- `ground.js`: exports reusable `groundMaterial` and textures (`grassTexture`, `sandTexture`, `woodTexture`) used by terrain mode switching.
- `birds.js`: creates flying bird groups with flapping wings.
- `bat.js`: class-based bat mesh placed near the ball for aiming.

**src/ui/**
- Small DOM helpers: `powerBar.js`, `strokeCounter.js`, `windIndicator.js`, `winMessage.js`, `loseMessage.js`.
- These receive numeric/state updates from systems and mutate simple DOM elements by `id`.

**src/controls/**
- `gui.js`: exports `params` used by the GUI. Adds wind settings, power/angle/spin/direction, ball type, terrain selection, shoot and reset buttons.

**src/world/**
- `trees.js`, `bunkers.js`, `boundaries.js`, `flowers.js`, `water.js`, `environment.js` build decorative / collision items and expose collections used by physics and rendering.

**Known runtime issues & fixes (observed during debugging)**
- Missing/incorrect imports: some earlier builds failed due to incorrect exports/imports (e.g., non-existent `ground` export). Fix: ensure `createWorld` returns needed objects and remove bad imports from `main.js`.
- Undefined `keys` or `shoot`: systems relying on functions or `keys` must be wired after world & input creation. Fix: `createInput` returns `keys` and `initGame` passes `keys` into `createSystems`.
- `trajectoryLine` absent: trajectory prediction only appears when `main.js` creates and passes the `THREE.Line` into `createSystems`. Restore by creating `trajectoryLine` and conditionally updating it in `trajectorySystem`.
- Defensive programming: many modules assume optional references (arrow, line, water). Add guards to avoid runtime exceptions when things are not present.
- Terrain/visual sync: terrain selection now toggles ground texture and visibility of trees, palms, flowers, water, and bunkers.
- Day/night control: keyboard keys `1-4` switch sky, lighting, and bird visibility.

**Outstanding tech debt / next tasks**
- Replace deprecated `THREE.Clock` usage (observed deprecation warnings) with current Three.js timing API or switch to manual dt handling.
- Add unit/integration tests for core systems (`physicsSystem`, `launchSystem`, `trajectorySystem`).
- Improve module boundaries: reduce implicit coupling by clearly defining the `init`/`start` contract (what objects each system expects) and documenting it.
- Consider code-splitting heavy systems or objects (large textures, sounds) to reduce Vite bundle warnings.

**Where to look first for common edits**
- Bootstrapping & wiring: `src/main.js`, `src/game/initGame.js`, `src/game/createInput.js`, `src/game/createSystems.js`, `src/game/createWorld.js`.
- New feature wiring: `src/game/terrain/terrainController.js`, `src/systems/daySystem.js`, `src/systems/birdsSystem.js`, `src/systems/batSystem.js`, `src/systems/flagSystem.js`.
- Physics and trajectory logic: `src/systems/physicsSystem.js`, `src/systems/trajectorySystem.js`, `src/systems/launchSystem.js`.
- UI wiring: `src/controls/gui.js` and `src/ui/*` for DOM elements.

**Appendix: Quick links (workspace paths)**
- Root: `src/`
- Main: `src/main.js`
- Core: `src/core/`
- Game: `src/game/`
- Systems: `src/systems/`
- Objects: `src/objects/`
- UI: `src/ui/`

