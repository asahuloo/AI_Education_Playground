# Learning Playground 學習遊樂場

[Open the website](https://asahuloo.github.io/AI_Education_Playground/)

Interactive classroom lessons built with React, TypeScript, Vite, and Three.js. Khaki backgrounds, Arial, original illustrations, and English / Traditional Chinese support. No accounts, backend, external fonts, or downloaded 3D assets.

## Development

Use Node.js 24 or later.

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
npm run format:check
```

## One topic, one folder

```text
src/
  App.tsx                    # Site navigation, homepage, hash routes
  content.ts                 # Shared interface text and topic registration
  types.ts                   # Shared topic and language contracts
  styles.css                 # Shared layout, controls, responsive styles
  components/
    Artwork.tsx              # Hero and topic-art dispatcher
    Experiments.tsx          # Lazy-loaded experiment dispatcher
    Slider.tsx               # Shared range control
  topics/
    physics/
      content.ts             # Topic metadata and bilingual lesson copy
      Artwork.tsx            # Topic illustration
      Experiment.tsx         # Projectile experiment
      learning.ts            # Projectile model
      learning.test.ts
    linear-algebra/
      content.ts
      Artwork.tsx
      Experiment.tsx         # Matrix transformation experiment
      learning.ts            # Matrix calculations
      learning.test.ts
    geography/
      content.ts
      Artwork.tsx
      Experiment.tsx         # Coordinate grid and city presets
    car-parts/
      content.ts
      Artwork.tsx            # Lightweight homepage illustration
      CarTopic.tsx           # Explorer, part lessons, knowledge checks
      CarScene.tsx           # Three.js lifecycle and accessible controls
      carModel.ts            # Original procedural hatchback geometry
      parts.ts               # Part registry and route helpers
      PartIllustration.tsx   # Lesson illustration dispatcher
      car.css                # Car-specific responsive styles
      parts.test.ts
      types.ts               # Shared car-part contracts
      engine/
        content.ts           # Bilingual lesson and hotspot position
        Illustration.tsx     # Lesson hero illustration
        EngineLab.tsx        # Interactive cycle lesson and playback
        EngineDiagram.tsx    # Animated SVG cutaway
        cycleContent.ts      # Bilingual cycle explanations
        model.ts             # Slider-crank geometry and cycle timing
        model.test.ts
        engine.css
        DrivetrainLab.tsx     # Interactive engine-to-wheel power path
        DriveDiagram.tsx     # Animated component cutaways
        drivetrain.ts        # Ratios, wheel speeds, shared animation clock
        drivetrainContent.ts # Bilingual component explanations
        drivetrain.test.ts
        drivetrain.css
      suspension/            # Each part owns content.ts + Illustration.tsx
      brakes/
      transmission/
      wheels/
      steering/
      battery/
      cooling/
```

Each car part owns its content, illustration, and any interactive lesson in its own folder. The car-level registry and page layout remain shared.

Keep topic-specific UI, content, calculations, visuals, styles, and tests inside the topic's folder. Put only reused components and site-wide behavior in shared folders. To add a topic, create its folder, register its metadata in `content.ts`, add its ID to `types.ts`, and connect its artwork and page/experiment in the dispatchers.

## Topics and routes

- `#/physics`: launch angle, speed, animated projectile, range and height.
- `#/linear-algebra`: 2×2 matrix, transformed unit square, vector and determinant.
- `#/geography`: latitude, longitude, hemispheres and four city presets.
- `#/car-parts`: rotatable, zoomable 3D hatchback; see-through body, eight numbered hotspots and accessible part links.
- `#/car-parts/engine` (and `suspension`, `brakes`, `transmission`, `wheels`, `steering`, `battery`, `cooling`): independent lesson pages with diagrams, explanations, process steps, a knowledge check, and related systems.

Hash routes support direct links, refresh, and browser back/forward on GitHub Pages. Topic search matches both languages. The language preference is saved locally.

The 3D viewer supports drag, pinch/scroll, keyboard-accessible view buttons, and reset. Lesson links remain available when WebGL is unavailable. The car scene is loaded only when opening the garage, renders on changes instead of a continuous loop, and releases GPU resources when leaving it.

The engine lesson adds a lazy-loaded two-stroke / four-stroke cutaway, play/pause, speed control, crank-angle scrubbing, stroke selection, highlighted components, and a bilingual comparison. It starts paused and pauses when the tab is hidden. No animation runs after leaving the page.

The engine-to-wheel section adds a connected, animated power path with manual / torque-converter automatic modes, clutch engagement, fluid / lock-up / brakes-held states, neutral and three example gears, and straight / left / right turns. Students can inspect six stages and compare shaft RPM and ideal axle torque gain. Engine-section shortcuts make both labs easy to reach. The user-provided Engineering Explained reference is linked at 4:14, the start of its drivetrain segment; its available transcript was used as reference, not its video or audio assets.

## Teaching models

Projectile motion assumes level ground and no air resistance. Matrices use row-major 2×2 coefficients. The geography grid is schematic; city coordinates are rounded to whole degrees. The original Mini-inspired car depicts a simplified gasoline, front-wheel-drive layout; geometry and component placement are educational approximations, not a service model of a particular vehicle.

The engine cutaway uses fixed-length slider-crank geometry. Four-stroke valve timing is idealized at stroke boundaries. The two-stroke represents a crankcase-scavenged gasoline engine with a reed inlet and piston-controlled transfer/exhaust ports; opening follows piston height, with the higher exhaust port opening first. Reed timing and gas flow are schematic, not a pressure simulation. Ignition occurs at top dead center, and playback speed is not engine RPM. Educational references are linked in the lesson (NASA and Yamaha).

The drivetrain uses a steady-speed, lossless gear model and an ideal open differential: average wheel RPM equals carrier RPM. A 4:1 final drive is combined with example transmission ratios 3.5:1, 2:1, and 1:1. Turns use a ±20% wheel-speed offset. Converter fluid mode uses an illustrative 0.85 speed ratio; converter torque multiplication is not computed. Brakes-held mode represents an in-gear stalled turbine. Disconnected downstream parts are held still for teaching clarity, not a simulation of coasting. All rotations share the same 60× slow-motion clock and keep their angles when ratios change. The unfolded layout is schematic and does not change the garage car's front-wheel-drive configuration.

## Deployment

Pushing `main` triggers `.github/workflows/deploy.yml`: install dependencies, run tests, build, and deploy to GitHub Pages. Pages is configured for GitHub Actions. Vite uses relative asset paths for project subdirectory hosting.
