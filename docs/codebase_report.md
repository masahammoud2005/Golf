# Project Codebase Intelligence Report

Generated: 2026-07-07

## 1. Purpose and scope
This project is a browser-based 3D golf-style game built with Three.js and Vite. Its gameplay loop is centered on a golf ball, a hole, terrain effects, wind, a shot preview line, camera follow, and a lightweight UI. The code is organized as a collection of scene objects, game systems, and state-driven controllers.

The main goals of this codebase are:
- render a playable 3D course with a ball, hole, terrain, water, trees, flowers, boundaries, and decorations;
- simulate golf-like motion using gravity, drag, lift, ground friction, and collision rules;
- expose a shot setup interface through the lil-gui panel and DOM HUD;
- support different terrain modes, weather/wind states, day/night lighting, and dynamic camera behavior.

## 2. Entry points and execution order
### 2.1 Bootstrapping
- Entry file: `src/main.js`
- Responsibilities:
  - imports Three.js, CSS, renderer, camera, controls, lights, GUI params, scene textures, and the game initializer;
  - creates a dashed trajectory line and adds it to the scene;
  - calls `initGame(...)` to build the world and all systems;
  - wires the GUI buttons to `shoot`, `cameraShake`, and `reset`;
  - starts the animation loop with `requestAnimationFrame(animate)`.

### 2.2 Runtime execution loop
The frame loop in `src/main.js` is:
1. read elapsed time with `THREE.Clock`;
2. call `game.update(deltaTime)`;
3. render the scene with the active camera.

The update chain is assembled by `src/game/initGame.js`, which calls:
1. `createWorld(scene)` to build the course objects;
2. `setupDaySystem(...)` to wire the day/night system;
3. `createInput(...)` to register keyboard and mouse-driven input;
4. `createSystems({...})` to assemble the per-frame update pipeline.

## 3. Architecture overview
### 3.1 Core rendering layer
- `src/core/scene.js`
  - creates the global `scene` and loads sky textures for morning, noon, sunset, and night.
- `src/core/renderer.js`
  - creates the `WebGLRenderer`, enables shadows, sets device pixel ratio, and appends the canvas to the `#app` container.
- `src/core/camera.js`
  - creates the main `PerspectiveCamera` with the configured field of view and starting position.
- `src/core/controls.js`
  - creates `OrbitControls` for camera interaction and damping.
- `src/core/lights.js`
  - creates `AmbientLight` and `DirectionalLight` and configures shadows.

### 3.2 Configuration and constants
- `src/config/graphicsConfig.js`
  - camera properties: `FOV`, `NEAR`, `FAR`, `START_X/Y/Z`, `MIN_HEIGHT`;
  - follow camera offset: `OFFSET_X/Y/Z`, `LERP_FACTOR`;
  - movement speed: `CAMERA_MOVEMENT.SPEED`;
  - shake intensity and duration: `CAMERA_SHAKE.INTENSITY`, `CAMERA_SHAKE.DURATION`;
  - shadow and pixel ratio settings.
- `src/config/gameConfig.js`
  - course layout: `COURSE_SIZE`, `TREE_COUNT`, `FLOWER_COUNT`, `TREE_RANGE`, `FLOWER_RANGE`;
  - object placement: `HOLE_POSITION`, `BALL_START_POSITION`, `WATER_POSITION`, `WATER_RADIUS`, `BUNKER_POSITION`, `BUNKER_RADIUS`.
- `src/config/physicsConfig.js`
  - physics constants: `GRAVITY`, `AIR_DENSITY`, `BALL_MASS`, `BALL_RADIUS`, `GROUND_Y`, `WORLD_LIMIT`, `DRAG_COEFFICIENT`, `COR`, `BAT_MASS`, `FIXED_DT`.
- `src/config/ballTypes.js`
  - ball variants: `normal`, `light`, `heavy`, `bouncy`.
  - each variant exposes `name`, `mass`, and `cor`.

### 3.3 Game composition layer
- `src/game/initGame.js`
  - orchestrates world creation, day system setup, input creation, and system wiring.
- `src/game/createWorld.js`
  - creates and adds the golf ball, ground, hole, arrow, flag, bat, environment items, and water.
- `src/game/createInput.js`
  - creates the input controller from `initializeInput(...)`.
- `src/game/createSystems.js`
  - composes the update pipeline and wires the ball, camera, terrain, birds, flag, water, trajectory line, bat, and UI.
- `src/game/state.js`
  - holds the mutable game state: `locked`, `isMoving`, `won`.

### 3.4 Systems layer
- `src/systems/launchSystem.js` – shot generation
- `src/systems/physicsSystem.js` – main motion integration
- `src/systems/trajectorySystem.js` – shot preview line
- `src/systems/cameraSystem.js` – follow camera and shake
- `src/systems/inputSystem.js` – keyboard input state
- `src/systems/powerSystem.js` – charging power bar
- `src/systems/aimSystem.js` – aim direction and elevation
- `src/systems/collisionSystem.js` – tree/palm/boundary/leaf interactions
- `src/systems/outOfBoundsSystem.js` – out-of-bounds detection
- `src/systems/waterSystem.js` – water hazards
- `src/systems/holeSystem.js` – hole completion and win handling
- `src/systems/resetSystem.js` – reset logic
- `src/systems/gameSystem.js` – stroke tracking
- `src/systems/daySystem.js` – sky and lighting changes
- `src/systems/birdsSystem.js` – flying bird animation
- `src/systems/batSystem.js` – bat indicator placement
- `src/systems/flagSystem.js` – wind-driven flag motion
- `src/systems/soundSystem.js` – audio playback

### 3.5 World and object layer
- `src/objects/` contains mesh factories for the golf ball, ground, hole, flag, arrow, trees, flowers, birds, bat, and palm trees.
- `src/world/` populates the course with trees, bunkers, boundaries, flowers, water, and the rest of the scene environment.
- `src/ui/` updates the DOM HUD elements such as power bar, stroke counter, wind indicator, win/lose messages.
- `src/controls/gui.js` exposes the lil-gui panel and the `params` object.

## 4. The complete physics model
The physics is implemented across `src/systems/launchSystem.js`, `src/physics/aeroForces.js`, `src/physics/physicsSystem.js`, `src/physics/groundInteractions.js`, and `src/systems/trajectorySystem.js`.

### 4.1 Shot launch physics
File: `src/systems/launchSystem.js`

When the player shoots, the code:
1. refuses to launch if `gameState.locked` or `gameState.isMoving` is true;
2. reads the selected ball type from `BALL_TYPES`;
3. calculates a launch velocity using:
   - `batVelocity = params.power`
   - `massRatio = ballData.mass / BAT_MASS`
   - `v0 = batVelocity * ((1 + ballData.cor) / (1 + massRatio))`
4. converts the GUI angle/direction into radians;
5. computes horizontal and vertical velocity components;
6. sets the global `velocity` vector and marks the ball as moving.

Properties involved:
- `params.power` – shot strength
- `params.angle` – launch elevation in degrees
- `params.direction` – horizontal launch azimuth in degrees
- `params.ballType` – selects a ball variant
- `ballData.mass` – chosen ball mass
- `ballData.cor` – chosen coefficient of restitution
- `BAT_MASS` – fixed bat mass used in the impact model

### 4.2 Aerodynamic forces
File: `src/physics/aeroForces.js`

The ball experiences drag and lift in the air:
- relative velocity is the velocity minus the wind vector;
- drag magnitude uses the standard quadratic drag form:
  $F_d = \tfrac{1}{2} C_d \rho A v^2$
- lift magnitude uses a simplified backspin-based term:
  $F_l = \tfrac{1}{2} C_l \rho A v^2$
- the code uses `Cd = 0.25` and `Cl = min(0.35, backspin * 0.0001)`.

The effect of wind is handled by subtracting the wind vector from the ball velocity before drag and lift are computed.

### 4.3 Integration and gravity
File: `src/physics/physicsSystem.js`

The main integrator works like this:
- it reads a time step from `THREE.Clock`;
- clamps `dt` to at most `0.05`;
- if the ball is above ground or moving upward, it applies gravity and the aerodynamic forces to the velocity, then moves the ball by `velocity * dt`;
- if the ball is near the ground, it switches to ground interaction logic.

The acceleration vector is:
- gravity: $(0, -g, 0)$
- drag acceleration: drag force divided by mass
- lift acceleration: lift force divided by mass

### 4.4 Ground interaction and terrain-dependent rolling
File: `src/physics/groundInteractions.js`

When the ball reaches the ground:
- the ball is clamped to `GROUND_Y`;
- if the vertical velocity is downward, it bounces with a coefficient `e = terrain.bounce` and horizontal velocity is reduced according to `mu_k = terrain.friction`;
- if the ball is already rolling, it decelerates smoothly using a friction-based reduction model.

Terrain properties are sourced from `src/game/terrain/terrainTypes.js`:
- `grass`: friction `0.15`, bounce `0.35`, drag `1.0`, `hasWater: true`, `treeType: 'normal'`
- `sand`: friction `0.6`, bounce `0.05`, drag `1.5`, `hasWater: true`, `treeType: 'palm'`
- `smooth`: friction `0.05`, bounce `0.1`, drag `0.8`, `hasWater: false`, `treeType: 'wood'`

### 4.5 Obstacles and collisions
File: `src/systems/collisionSystem.js`

The game applies a simple “push away” physics for some obstacles:
- Tree collision: if the ball is within `0.3` units horizontally and below tree height, the ball is pushed away and its velocity is redirected.
- Palm collision: same structure as tree collision but at a higher vertical threshold.
- Leaf interaction: if the ball is inside the vertical leaf region of a tree, it slows and loses some vertical motion.
- Boundary collision: if the ball hits the course boundary, it bounces back with a coefficient of `0.6` and may trigger a lose state if the ball is above a wall height.

### 4.6 Water, out-of-bounds, and loss states
- `src/systems/waterSystem.js`
  - detects a water hazard when the ball is inside the circular water area and near the water plane;
  - stops motion, spawns a splash effect, hides the ball temporarily, and triggers a lose message.
- `src/systems/outOfBoundsSystem.js`
  - detects when the ball exceeds the world limits and is high enough to be considered out of bounds.
- `src/systems/holeSystem.js`
  - detects a hole hit when the ball is within `0.5` units of the hole;
  - stops motion, plays a hole sound, animates the ball into the hole, and shows the win message.

## 5. Distinctive features and how they work
### 5.1 Terrain switching
Implemented in:
- `src/game/terrain/terrainSystem.js`
- `src/game/terrain/terrainTypes.js`
- `src/game/terrain/terrainController.js`
- `src/controls/gui.js`

The GUI exposes `params.terrain` with values `grass`, `sand`, and `smooth`. Changing it:
- updates the terrain state via `setTerrain(...)`;
- swaps the ground material texture between grass, sand, and wood;
- toggles decorative objects, including trees, palms, flowers, bunkers, and water.

### 5.2 Wind and flag behavior
Implemented in:
- `src/controls/gui.js`
- `src/systems/flagSystem.js`
- `src/game/createSystems.js`

The wind system uses:
- `params.windDirection` – one of `North`, `South`, `East`, `West`
- `params.windStrength` – a numeric strength from `0` to `20`

In each frame, the code converts the chosen direction into a `THREE.Vector3` and uses it in the physics loop. The flag system rotates the flag mesh to face the wind direction and deforms its geometry to create a waving effect.

### 5.3 Day and night lighting
Implemented in:
- `src/systems/daySystem.js`
- `src/core/scene.js`
- `src/core/lights.js`

The input system maps keys `1`, `2`, `3`, and `4` to four lighting states:
- morning: warm light and morning sky;
- noon: bright sun and white light;
- sunset: orange light and warm sky;
- night: dim light and a dark sky.

The system changes:
- `scene.background`
- `sunLight.intensity`
- `sunLight.position`
- `sunLight.color`
- `ambientLight.intensity`
- `ambientLight.color`
- bird visibility

### 5.4 Birds and environmental animation
Implemented in:
- `src/objects/birds.js`
- `src/systems/birdsSystem.js`

Birds are created as small `THREE.Group` objects with a body and two wings. Each frame, their position and wing rotations are updated, and they loop across the scene.

### 5.5 Bat indicator and trajectory preview
Implemented in:
- `src/objects/bat.js`
- `src/systems/batSystem.js`
- `src/systems/trajectorySystem.js`
- `src/main.js`

The trajectory preview uses a `THREE.Line` object. When the ball is not moving and the game is not locked, the line is generated by simulating the shot. The bat mesh is shown only while the trajectory is visible and is positioned around the ball to indicate the aiming direction.

### 5.6 Free camera and camera follow
Implemented in:
- `src/systems/cameraSystem.js`
- `src/systems/inputSystem.js`
- `src/core/camera.js`
- `src/core/controls.js`

The camera has two modes:
- follow mode: the camera smoothly lerps toward a point offset from the ball;
- free camera mode: the player can move the camera with WASD while the orbital controls matrix is still used for rotation.

### 5.7 HUD and GUI interface
Implemented in:
- `src/controls/gui.js`
- `src/ui/powerBar.js`
- `src/ui/strokeCounter.js`
- `src/ui/windIndicator.js`
- `src/ui/winMessage.js`
- `src/ui/loseMessage.js`
- `index.html`

The DOM UI exposes:
- power bar
- stroke counter
- wind indicator
- win message
- lose message

The GUI adds the live controls for power, angle, spin, direction, ball type, terrain, and the shoot/reset actions.

### 5.8 Environmental effects and object construction
Implemented in:
- `src/effects/waterSplash.js`
- `src/world/flowers.js`
- `src/world/trees.js`
- `src/world/bunkers.js`
- `src/world/water.js`
- `src/world/boundaries.js`
- `src/objects/flower.js`
- `src/objects/tree.js`
- `src/objects/palmTree.js`

The course is not a static backdrop. It is populated procedurally:
- flowers are generated in a random ring around the course but are skipped near the start, the hole, and the water hazard;
- trees are generated with trunks and layered cone leaves and are intentionally avoided near the start, the hole, and the water;
- palm trees are created as trunk-plus-leaf clusters for the sand/terrain variant;
- bunkers are represented as circular sand patches;
- water is represented as a transparent circular plane with a scrolling texture;
- boundary fences are assembled from wall panels and posts;
- splash rings appear when the ball falls into water.

## 6. Gameplay lifecycle from startup to finish
### 6.1 Startup sequence
1. `src/main.js` imports the renderer, scene, camera, controls, lights, GUI defaults, and the game initializer.
2. It creates a dashed `THREE.Line` for trajectory prediction and adds it to the scene.
3. It initializes audio by calling `initAudio(camera)`.
4. It calls `initGame({...})`, which builds the world and wires the day system, input controller, and update systems.
5. It assigns the GUI buttons to the actual shoot/reset handlers.
6. It starts the animation loop with `requestAnimationFrame(animate)`.

### 6.2 Per-frame execution path
Each tick in `src/main.js` and `src/game/createSystems.js` performs the following sequence:
1. read the frame delta time;
2. update input state (`WASD`, arrows, space, comma, period, `C`, and `1-4`);
3. update aim and power values;
4. update terrain visuals based on the selected terrain mode;
5. build the current wind vector from the GUI settings;
6. detect collisions with trees, palms, boundaries, leaves, water, and the hole;
7. integrate the physics step for the ball;
8. update the trajectory preview line, arrow, flag, birds, bat, and camera;
9. update the DOM HUD.

### 6.3 Input controls and interaction model
Implemented in:
- `src/systems/inputSystem.js`
- `src/game/createInput.js`
- `src/game/createSystems.js`
- `src/controls/gui.js`

The player can:
- press `Space` to shoot the ball;
- hold `.` to increase power and `,` to decrease power;
- use `W/A/S/D` to move the free camera when free-camera mode is enabled;
- use arrow keys to change the aim direction and elevation;
- press `C` to toggle free-camera mode;
- press `1-4` to change the time of day;
- use the GUI to adjust wind, spin, ball type, terrain, and reset/shoot actions.

### 6.4 Reset and round completion flow
Implemented in:
- `src/systems/resetSystem.js`
- `src/systems/holeSystem.js`
- `src/systems/gameSystem.js`
- `src/ui/winMessage.js`
- `src/ui/loseMessage.js`

A round can end in three ways:
- the ball reaches the hole -> win state and win message;
- the ball falls into water or leaves the play area -> lose state and lose message;
- the player presses reset -> the ball is restored to the start position and the score/UI state is cleared.

## 7. Properties and settings inventory
### 7.1 GUI and gameplay properties
| Property | Meaning | Implemented in |
|---|---|---|
| `params.power` | Shot strength | `src/controls/gui.js`, `src/systems/powerSystem.js` |
| `params.angle` | Launch elevation (degrees) | `src/controls/gui.js`, `src/systems/aimSystem.js`, `src/systems/launchSystem.js` |
| `params.direction` | Horizontal aim direction (degrees) | `src/controls/gui.js`, `src/systems/aimSystem.js`, `src/systems/arrowSystem.js` |
| `params.spin` | Backspin value passed to lift logic | `src/controls/gui.js`, `src/physics/aeroForces.js`, `src/systems/trajectorySystem.js` |
| `params.windStrength` | Wind strength | `src/controls/gui.js`, `src/game/createSystems.js` |
| `params.windDirection` | Wind direction | `src/controls/gui.js`, `src/systems/flagSystem.js`, `src/game/createSystems.js` |
| `params.ballType` | Selects ball variant | `src/controls/gui.js`, `src/config/ballTypes.js`, `src/systems/launchSystem.js` |
| `params.terrain` | Current terrain mode | `src/controls/gui.js`, `src/game/terrain/terrainSystem.js`, `src/game/terrain/terrainController.js` |
| `params.shoot` | Trigger for shooting | `src/controls/gui.js`, `src/main.js` |
| `params.reset` | Trigger for reset | `src/controls/gui.js`, `src/main.js` |

### 7.2 Game state properties
| Property | Meaning | Implemented in |
|---|---|---|
| `gameState.locked` | Prevents launching while an event is in progress | `src/game/state.js`, `src/systems/holeSystem.js`, `src/systems/resetSystem.js` |
| `gameState.isMoving` | Indicates whether the ball is currently in motion | `src/game/state.js`, `src/systems/launchSystem.js`, `src/physics/physicsSystem.js` |
| `gameState.won` | Indicates that the hole has been won | `src/game/state.js`, `src/systems/holeSystem.js` |

### 7.3 Physics constants and properties
| Property | Meaning | Implemented in |
|---|---|---|
| `PHYS_CONSTANTS.g` | Gravity acceleration | `src/physics/constants.js` |
| `PHYS_CONSTANTS.RHO` | Air density | `src/physics/constants.js` |
| `PHYS_CONSTANTS.BALL_MASS` | Ball mass | `src/physics/constants.js` |
| `PHYS_CONSTANTS.BALL_RADIUS` | Ball radius | `src/physics/constants.js` |
| `PHYS_CONSTANTS.GROUND_Y` | Ground plane height | `src/physics/constants.js` |
| `PHYS_CONSTANTS.LIMIT` | World limit used by out-of-bounds logic | `src/physics/constants.js` |
| `PHYS_CONSTANTS.OUT_LIMIT` | Secondary limit constant | `src/physics/constants.js` |
| `PHYS_CONSTANTS.OUT_OF_BOUNDS_HEIGHT` | Height threshold for out-of-bounds | `src/physics/constants.js` |
| `PHYS_CONSTANTS.BOUNDARY_LIMIT` | Boundary wall extent | `src/physics/constants.js` |
| `PHYS_CONSTANTS.BOUNDARY_HEIGHT` | Boundary height used for loss logic | `src/physics/constants.js` |
| `BALL_AREA` | Cross-sectional area used in aerodynamic force calculations | `src/physics/constants.js` |

### 7.4 Camera and rendering properties
| Property | Meaning | Implemented in |
|---|---|---|
| `GRAPHICS_CONFIG.CAMERA.FOV` | Camera field of view | `src/config/graphicsConfig.js`, `src/core/camera.js` |
| `GRAPHICS_CONFIG.CAMERA.START_X/Y/Z` | Initial camera position | `src/config/graphicsConfig.js`, `src/core/camera.js` |
| `GRAPHICS_CONFIG.CAMERA_FOLLOW.OFFSET_X/Y/Z` | Follow-camera target offset | `src/config/graphicsConfig.js`, `src/systems/cameraSystem.js` |
| `GRAPHICS_CONFIG.CAMERA_FOLLOW.LERP_FACTOR` | Follow smoothing factor | `src/config/graphicsConfig.js`, `src/systems/cameraSystem.js` |
| `GRAPHICS_CONFIG.CAMERA_MOVEMENT.SPEED` | Free camera move speed | `src/config/graphicsConfig.js`, `src/systems/cameraSystem.js` |
| `GRAPHICS_CONFIG.CAMERA_SHAKE.INTENSITY` | Camera shake amplitude | `src/config/graphicsConfig.js`, `src/systems/cameraSystem.js` |
| `GRAPHICS_CONFIG.CAMERA_SHAKE.DURATION` | Camera shake duration | `src/config/graphicsConfig.js`, `src/systems/cameraSystem.js` |
| `GRAPHICS_CONFIG.SHADOW_MAP_SIZE` | Shadow map size | `src/config/graphicsConfig.js`, `src/core/lights.js` |
| `GRAPHICS_CONFIG.MAX_PIXEL_RATIO` | Maximum pixel ratio | `src/config/graphicsConfig.js`, `src/core/renderer.js` |

### 7.5 World placement properties
| Property | Meaning | Implemented in |
|---|---|---|
| `GAME_CONFIG.COURSE_SIZE` | Course size | `src/config/gameConfig.js` |
| `GAME_CONFIG.HOLE_POSITION` | Hole position | `src/config/gameConfig.js`, `src/objects/hole.js` |
| `GAME_CONFIG.BALL_START_POSITION` | Ball reset spawn point | `src/config/gameConfig.js`, `src/systems/resetSystem.js` |
| `GAME_CONFIG.WATER_POSITION` | Water hazard location | `src/config/gameConfig.js`, `src/world/water.js` |
| `GAME_CONFIG.WATER_RADIUS` | Water hazard radius | `src/config/gameConfig.js`, `src/systems/waterSystem.js` |
| `GAME_CONFIG.BUNKER_POSITION` | Bunker location | `src/config/gameConfig.js`, `src/world/bunkers.js` |
| `GAME_CONFIG.BUNKER_RADIUS` | Bunker radius | `src/config/gameConfig.js`, `src/physics/groundInteractions.js` |
| `GAME_CONFIG.TREE_COUNT` / `FLOWER_COUNT` | Scene decoration counts | `src/config/gameConfig.js`, `src/world/trees.js`, `src/world/flowers.js` |

## 8. File-by-file implementation map
- `src/main.js` – bootstraps the app, creates the trajectory line, wires GUI actions, and runs the animation loop.
- `src/core/scene.js` – scene and sky textures.
- `src/core/renderer.js` – renderer and shadow setup.
- `src/core/camera.js` – camera creation.
- `src/core/controls.js` – orbit controls.
- `src/core/lights.js` – ambient and directional lighting.
- `src/config/graphicsConfig.js` – camera and shadow settings.
- `src/config/gameConfig.js` – course dimensions and object positions.
- `src/config/physicsConfig.js` – base physics constants.
- `src/config/ballTypes.js` – ball mass and bounce tuning.
- `src/game/initGame.js` – orchestration of world, input, and systems.
- `src/game/createWorld.js` – creates the world objects.
- `src/game/createInput.js` – input initialization wrapper.
- `src/game/createSystems.js` – composes the per-frame logic.
- `src/game/state.js` – game state flags.
- `src/game/terrain/terrainSystem.js` – terrain state store.
- `src/game/terrain/terrainTypes.js` – terrain behavior definitions.
- `src/game/terrain/terrainController.js` – terrain visual and object visibility logic.
- `src/systems/launchSystem.js` – shot generation.
- `src/systems/physicsSystem.js` – integration and motion.
- `src/physics/aeroForces.js` – drag and lift.
- `src/physics/groundInteractions.js` – ground bounce and friction.
- `src/systems/trajectorySystem.js` – predictive line.
- `src/systems/cameraSystem.js` – camera movement and shake.
- `src/systems/inputSystem.js` – keyboard input state.
- `src/systems/powerSystem.js` – power charging.
- `src/systems/aimSystem.js` – aim adjustments.
- `src/systems/collisionSystem.js` – collision responses.
- `src/systems/outOfBoundsSystem.js` – out-of-bounds logic.
- `src/systems/waterSystem.js` – water hazard handling.
- `src/systems/holeSystem.js` – win logic.
- `src/systems/resetSystem.js` – reset logic.
- `src/systems/gameSystem.js` – stroke tracking.
- `src/systems/daySystem.js` – day/night lighting transitions.
- `src/systems/birdsSystem.js` – bird animation.
- `src/systems/batSystem.js` – bat visual placement.
- `src/systems/flagSystem.js` – wind-driven flag animation.
- `src/systems/soundSystem.js` – audio management.
- `src/objects/golfBall.js` – ball model.
- `src/objects/ground.js` – ground plane and textures.
- `src/objects/hole.js` – hole mesh.
- `src/objects/flag.js` – flag model.
- `src/objects/directionArrow.js` – aim arrow.
- `src/objects/tree.js` – tree model.
- `src/objects/flower.js` – flower model.
- `src/objects/palmTree.js` – palm tree generation.
- `src/objects/birds.js` – bird model creation.
- `src/objects/bat.js` – bat model and placement logic.
- `src/world/trees.js` – tree placement.
- `src/world/flowers.js` – flower placement.
- `src/world/bunkers.js` – bunker creation.
- `src/world/water.js` – water hazard creation.
- `src/world/boundaries.js` – course boundary walls.
- `src/world/environment.js` – environment assembly.
- `src/effects/waterSplash.js` – animated splash ring effect.
- `src/ui/powerBar.js` – power bar DOM update.
- `src/ui/strokeCounter.js` – stroke counter DOM update.
- `src/ui/windIndicator.js` – wind DOM update.
- `src/ui/winMessage.js` – win message state.
- `src/ui/loseMessage.js` – lose message state.
- `src/controls/gui.js` – GUI panel and parameter wiring.
- `index.html` – HUD container elements and app mount point.

## 9. Summary
This codebase implements a compact but expressive 3D golf simulation. Its behavior emerges from a small set of core ideas:
- deterministic scene assembly and object creation;
- a state-driven update loop;
- simplified but visible physics for launch, flight, ground roll, collisions, and hazards;
- a layered feature set that includes terrain switching, wind, scenery animation, day/night modes, and a predictive shot line.

The architecture is intentionally modular: the world is built once, the input system is initialized once, and the per-frame update loop dispatches between physics, camera, UI, and environmental features. The code is easy to extend because each major system is isolated into its own module and acts on the shared scene graph and shared state objects.

