# Engineering Model Intake

Place the approved current Rover source export here as `current-rover.glb` or `current-rover.gltf`, with any external glTF buffers and textures kept beside the `.gltf` file. The optimizer writes derived variants to `public/models/` and never edits the source.

The team may provide native engineering files such as STEP/STP, SolidWorks, Fusion 360, OBJ, FBX, STL, or Blender projects. Convert those through the owning CAD tool or Blender to a reviewable `.glb`/`.gltf` first; glTF Transform optimizes glTF 2.0 files, not native CAD formats. Keep the native file as the source record.

## Generated Variants

- `public/models/current-rover-desktop.glb`: at most 150,000 triangles, 2048 × 2048 textures, and 8 MB.
- `public/models/current-rover-mobile.glb`: at most 75,000 triangles, 1024 × 1024 textures, and 8 MB.
- `npm run models:optimize` applies Draco geometry compression and WebP texture compression, measures each output, and fails if any budget is exceeded. The browser loads Draco's decoder only when the lazy model stage loads.

Review the optimized shape against the engineering source before changing the model record in `src/data/media.js` from `source-model-pending`. Then, in a local development preview, temporarily set the model status/URLs to approved while leaving `posterMatchesModel: false`, and open the site with `?stage-preview` so the real Canvas can be captured without claiming that its poster is already final. Scroll the current Rover stage into view and wait for the camera to settle. Capture only the transparent Canvas:

```powershell
playwright-cli screenshot ".current-project-canvas canvas" --filename=assets/models/source/current-rover-stage.png --omit-background
npm run poster:convert -- assets/models/source/current-rover-stage.png
```

The converter composites that exact stage render over the same static editorial plate, yielding `public/posters/current-rover.webp`. Review the result, update the poster URL in `src/data/media.js`, and only then set `posterMatchesModel: true`.

No source model is present yet. Until one is supplied and approved, the current page intentionally keeps its static “Project details in preparation” poster and does not create a WebGL context.
