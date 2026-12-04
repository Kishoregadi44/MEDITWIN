# MEDITWIN — local browser application

This is a separate Three.js/Vite application. It does not open, modify or depend on a running Unity Editor or Blender session. The existing production files remain outside this application.

## Run

Prerequisite: Node.js 22.12+ or the verified installed Node 24.13.1. Chrome with WebGL/hardware acceleration is recommended.

```powershell
cd 'C:\Users\sriha\OneDrive\Desktop\MEDITWIN\ThreeJS_DigitalTwin'
npm ci
npm run dev
```

Open **http://127.0.0.1:5174/**. Dependencies are already installed on this machine. No API key, CDN, paid service or external backend is needed. Do not open index.html through file://.

The sequence starts automatically after the critical models load. Drag to orbit within rear/interior limits, scroll to zoom, click visible model surfaces for information, and press Escape to dismiss the panel. Selecting a model does not pause or activate anything. The opening camera automatically frames entry and then moves inward unless you drag or zoom. Reset uses a brief dissolve before repeating.

**Acceptance limitation:** the patient reaches the resting pose, but the procedural transfer over the fixed cot footboard is a prototype and does not pass the natural, collision-free loading requirement. See TEST_REPORT.md. Do not present this motion as a validated transfer animation.

## Files

- `src/main.js`: asset loading, preserved ambulance alignment, OrbitControls, Raycaster and render loop.
- `src/simulation/PatientSimulation.js`: central state machine and the only vital-sign generator.
- `src/patient/PatientMotion.js`: new procedural motion on the existing rig; no supplied walking clip is claimed.
- `src/scene/procedural.js`: scanner, two arms and ceiling sensor.
- `src/interface/`: shared-data monitor/anatomy textures and HTML interface.
- `public/models/`: browser texture derivatives, not production masters.
- `tools/prepare-assets.mjs`: read-only source conversion with 1024-pixel texture caps.
- `tests/`: state-machine test and actual Chrome automation.
- `docs/evidence/`: screenshots and raw observed test results.

## Build and test

```powershell
npm test
npm run build
npm run preview
```

Stop the dev server before preview because both use port 5174. `dist/` is the standalone static build; serve it through HTTP. To rerun browser tests while the dev server is running: `npm run test:browser`. The test uses the installed Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe`; adjust that path on another computer.

`npm run prepare:assets` is only needed when intentionally preparing models again. It reads the existing project exports, caps oversized textures and writes inside `public/models`; it skips existing derivative files. Do not delete source GLBs. The application is self-contained after preparation.

## Troubleshooting

- Port busy: an existing Vite server may already be running. Use the URL above, or stop that server before starting another.
- WebGL failure: enable hardware acceleration and close other GPU-heavy applications. The app displays a failure message instead of claiming the model loaded.
- Missing critical model: the automatic sequence does not start. Restore that derivative from the existing source with the preparation tool.
- Missing optional device: the application continues with a partial-load message and that device marked OFFLINE.
- Clicking an occluded device: orbit/zoom to an exposed surface; selection intentionally respects visible geometry.
- First load is larger than a typical website (~129 MB of local model data). Texture derivatives reduce GPU pressure, but the app has about one million visible triangles in some views. Performance on a different laptop needs its own measurement.

Reference documentation used: [Three.js](https://threejs.org/docs/) and [Vite](https://vite.dev/guide/).
