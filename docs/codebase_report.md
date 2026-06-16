**Project Codebase Intelligence Report**

Generated: 2026-06-14

**Overview**:
- Purpose: A small 3D golf-like game built with Three.js and Vite. Systems-based architecture with object factories, game systems, and a GUI-driven `params` object.
- Entry point: `src/main.js` — bootstraps renderer, scene, GUI and initializes the game.

**Run / Build**:
- Dev: `npm run dev` (Vite)
- Build: `npm run build`
- Public assets: `public/` (textures, sounds)

**High-level architecture**:
- Core: `src/core/` — scene, renderer, camera, controls, lights.
- Game: `src/game/` — world creation (`createWorld.js`), systems (`createSystems.js`), input (`createInput.js`), `initGame.js` orchestrator.
- Systems: `src/systems/` — physics, launch, trajectory, input, camera, UI-related systems.
- Objects: `src/objects/` — mesh/group factories (ball, hole, ground, trees, flag, etc.).
- UI: `src/ui/` — DOM-based UI updaters (power bar, stroke counter, wind indicator, messages).
- Config: `src/config/` — `graphicsConfig`, `gameConfig`, `physicsConfig` constants.
- Utils/world: `src/world/` — environment builders (trees, bunkers, water, boundaries).

**Key files and exported symbols (folder-by-folder)**

**src/main.js**
- Role: App bootstrap. Creates `trajectoryLine`, calls `initGame()` and wires `params` GUI actions to returned functions (`shoot`, `reset`, `cameraShake`). Contains `animate()` loop that calls `game.update(dt)` and `renderer.render()`.

**src/core/**
- `scene.js`: exports `scene` and preloaded environment textures (morning/noon/sunset/night).
- `renderer.js`: exports a `WebGLRenderer` instance and appends the canvas to `#app`.
- `camera.js`: builds `THREE.PerspectiveCamera` using `GRAPHICS_CONFIG`.
- `controls.js`: constructs `OrbitControls` or similar input controls.
- `lights.js`: exports `ambientLight` and `sunLight` with shadow settings.

**src/config/**
- `graphicsConfig.js`: camera params, follow offsets, shadow map size.
- `gameConfig.js`: course size, hole and ball start positions, water/bunker locations.
- `physicsConfig.js`: gravity, drag, ball mass/radius, fixed dt.

**src/game/**
- `createWorld.js`: instantiates `ground`, `golfBall`, `hole`, `arrowHelper`, `flagGroup`, adds environment items (trees, flowers, water, bunkers) and returns references required by systems.
- `createInput.js`: creates input handlers and returns `{ input, keys }`. Important: must return `keys` for camera & systems.
- `createSystems.js`: wires systems into a single `update(dt)` function and exports actions like `shoot`, `cameraShake`, `resetGame`. Guarded to allow optional `trajectoryLine` or `arrowHelper`.
- `initGame.js`: orchestrates world, input, systems and returns the `game` object with `update` and `reset`.

**src/systems/**
- `physicsSystem.js`: main physics integrator; applies gravity, drag, collisions, and ground interactions.
- `aeroForces.js`: computes aerodynamic forces (drag, lift).
- `groundInteractions.js`: handles bounce, roll, and friction; uses `PHYSICS_CONFIG.COR`.
- `launchSystem.js`: computes launch velocity from `params` (power, angle) and sets `gameState.isMoving`.
- `trajectorySystem.js`: simulates projectile path and updates a `line` geometry used for prediction (dotted white line). Depends on `trajectoryLine` passed in from `main.js`.
- `inputSystem.js`: maps keyboard/mouse to `keys` state and charging behavior; uses `shoot` callback when releasing charge.
- `cameraSystem.js`: camera follow & `cameraShake` effect.
- `powerSystem.js`: modifies `params.power` while charging.
- `holeSystem.js`: detects ball-in-hole and triggers win logic.
- `waterSystem.js`: water collision detection and lose state.
- `soundSystem.js`: `initAudio`, `playHitSound`, `playHoleSound`, uses assets from `public/sounds`.

**src/objects/**
- Individual factories: `golfBall.js`, `ground.js`, `hole.js`, `flag.js`, `tree.js`, `flower.js`, `directionArrow.js`, `birds.js`, `bat.js`.
- Each module returns a `THREE.Mesh` or `THREE.Group` and exposes helpful references (e.g., `ball.mesh`, `hole.group`).

**src/ui/**
- Small DOM helpers: `powerBar.js`, `strokeCounter.js`, `windIndicator.js`, `winMessage.js`, `loseMessage.js`.
- These receive numeric/state updates from systems and mutate simple DOM elements by `id`.

**src/world/**
- `trees.js`, `bunkers.js`, `boundaries.js`, `flowers.js`, `water.js`, `environment.js` build decorative / collision items and expose collections used by physics and rendering.

**Known runtime issues & fixes (observed during debugging)**
- Missing/incorrect imports: some earlier builds failed due to incorrect exports/imports (e.g., non-existent `ground` export). Fix: ensure `createWorld` returns needed objects and remove bad imports from `main.js`.
- Undefined `keys` or `shoot`: systems relying on functions or `keys` must be wired after world & input creation. Fix: `createInput` returns `keys` and `initGame` passes `keys` into `createSystems`.
- `trajectoryLine` absent: trajectory prediction only appears when `main.js` creates and passes the `THREE.Line` into `createSystems`. Restore by creating `trajectoryLine` and conditionally updating it in `trajectorySystem`.
- Defensive programming: many modules assume optional references (arrow, line, water). Add guards to avoid runtime exceptions when things are not present.

**Outstanding tech debt / next tasks**
- Replace deprecated `THREE.Clock` usage (observed deprecation warnings) with current Three.js timing API or switch to manual dt handling.
- Add unit/integration tests for core systems (`physicsSystem`, `launchSystem`, `trajectorySystem`).
- Improve module boundaries: reduce implicit coupling by clearly defining the `init`/`start` contract (what objects each system expects) and documenting it.
- Consider code-splitting heavy systems or objects (large textures, sounds) to reduce Vite bundle warnings.

**Where to look first for common edits**
- Bootstrapping & wiring: `src/main.js`, `src/game/initGame.js`, `src/game/createInput.js`, `src/game/createSystems.js`, `src/game/createWorld.js`.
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

