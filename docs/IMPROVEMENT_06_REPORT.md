# Improvement 06 — monitoring UI and spatial measurements

Date: 2026-12-03. Existing ThreeJS_DigitalTwin upgraded in place. Checkpoint: docs/checkpoints/before-06-20261203-101211/. Original model assets, patient placements, scanner animation and all four simulation source files preserved (byte comparison passed). No graph exists in the app; targeted source inspection used, no graph rebuilt.

## Implemented and tested

- Seven high-contrast vital cards: HR, SpO2, SYS/DIA/MAP, respiratory rate, temperature, glucose and EtCO2. Units, trend arrows and per-card fictional warning states. All explicitly SIMULATED. Warning styling does not trigger routing.
- Shared pure presentation function supplies both UI and physical monitor. MAP is calculated as (SYS + 2 DIA)/3. Glucose/EtCO2 are authored per-scenario fictional values with deterministic drift/recovery, not measurements or physiology inferred from existing vital signs. Existing five vital categories retain their original source. No new emergency or patient-cycle logic.
- Three illustrative ECG/pleth/respiratory waveforms, frequencies driven by current HR/RR. These are stylized signals, not diagnostic waveforms or sampled patient data. Canvas change over time verified in Chrome.
- Bounded current-cycle HR/SpO2/RR history (60 samples, once per simulation second), relative independent scaling, trend arrows, and actual observed workflow-stage timeline. History resets by cycle. QA stage jumps naturally omit unvisited timeline stages; they do not fabricate treatment events.
- Physical 1024x640 monitor redesigned with seven readings and three traces. Original geometry/placement retained. Existing equipment status list and scenario-specific active/standby logic retained.
- Optional spatial panel: on-demand world-transform/vertex AABBs, top Z/X and side Z/Y diagrams, labelled Z dimension lines, metres, references and limitations. Refresh button recalculates current patient/arm/scanner pose. No continuous per-frame spatial scan.

## Actual validation

Production build passed (40 modules, JS 864.21 kB / gzip 235.27 kB). All five existing unit tests passed. Installed headless Chrome: all eight patient scenarios passed matching character, seven-card presence, panel/physical extended values equality, MAP arithmetic and active scanner checks. Zero page errors. At 390x844, scroll width 390; 3D canvas has nonzero 390x506 size. Desktop screenshot, trend/timeline and measurement screenshots actually inspected. Browser checks use QA stage selection, not a new 12-cycle real-time run. Simulation files unchanged, so no 12-cycle rerun claimed.

Performance: 25.45 FPS, p95 116.4 ms, 296 draw calls, 654,730 triangles, 177 textures. Same 1440x1000, DPR1, 3 s warmup / 12 s RAF sampling protocol as previous 05C; now narrower 3D viewport due wider panel, so not an identical render workload. Previous 24.81 FPS; no meaningful speedup claimed. No added 3D lights/geometry/textures. UI updates reuse DOM and existing ~10 Hz cadence; no extra animation loop. Laptop interactive performance depends on GPU/browser. Long-run performance and all equipment clicks not re-tested this milestone.

## Measured model values — not exact physical dimensions

Sample: Daniel, SCANNING, elapsed 22.475 s. X = width, Y = up, Z = length. Units follow GLB metre convention, not calibration to an actual vehicle. Patient excludes dressings; cot includes rails and frame; solid scanner excludes scan-light plane and focused-line visualization. Scanner height gap is between extrema, not necessarily aligned X/Z surface points. Arm values are this pose only, not a swept clearance guarantee.

| Measurement | Metres | Method | Reference points |
|---|---:|---|---|
| Patient length | 1.556 | World AABB extent z | max.z minus min.z |
| Patient width | 0.700 | World AABB extent x | max.x minus min.x |
| Patient height | 0.321 | World AABB extent y | max.y minus min.y |
| Stretcher length | 2.100 | World AABB extent z | max.z minus min.z |
| Stretcher width | 0.770 | World AABB extent x | max.x minus min.x |
| Stretcher height | 1.181 | World AABB extent y | max.y minus min.y |
| Interior shell envelope (NOT usable cabin) length | 3.752 | World AABB extent z | max.z minus min.z |
| Interior shell envelope (NOT usable cabin) width | 2.117 | World AABB extent x | max.x minus min.x |
| Interior shell envelope (NOT usable cabin) height | 1.952 | World AABB extent y | max.y minus min.y |
| Patient to scanner vertical gap | 0.229 | Signed vertical AABB gap | Solid scanner housing/tower minY (beam excluded) minus patient maxY; may be at different X/Z positions |
| Stretcher to scanner vertical gap | 0.218 | Signed vertical AABB gap | Solid scanner housing/tower minY (beam excluded) minus complete cot maxY (includes rails) |
| Patient to monitor | 0.488 | 3D AABB surface separation | Nearest points on world-axis bounding boxes; 0 means overlap/touch, not mesh collision |
| Patient to monitor centres | 0.994 | 3D centre-to-centre | World AABB centres, not anatomical/device reference points |
| Patient to oxygen | 0.242 | 3D AABB surface separation | Nearest points on world-axis bounding boxes; 0 means overlap/touch, not mesh collision |
| Patient to oxygen centres | 1.352 | 3D centre-to-centre | World AABB centres, not anatomical/device reference points |
| Patient to paramedic | 0.053 | 3D AABB surface separation | Nearest points on world-axis bounding boxes; 0 means overlap/touch, not mesh collision |
| Patient to paramedic centres | 0.603 | 3D centre-to-centre | World AABB centres, not anatomical/device reference points |
| Robotic assistance arm 1 to patient | 0.109 | 3D AABB surface separation | Nearest points on world-axis bounding boxes; 0 means overlap/touch, not mesh collision |
| Robotic assistance arm 2 to patient | 0.109 | 3D AABB surface separation | Nearest points on world-axis bounding boxes; 0 means overlap/touch, not mesh collision |

Interior shell selector: Ambulance_Box_Interior_Ambulance_Box_Interior_0002. Its 3.752 x 2.117 x 1.952 m envelope includes shell/trim and is NOT usable cabin length/width/height. Patient height means lying-model thickness, not standing stature. AABB separation is the nearest separation between boxes; zero would mean overlapping/touching boxes, not proof of mesh penetration. Centre distances use bounding-box centres, not anatomical landmarks.

| Patient | Lying-model length (m) | Vertical patient/scanner envelope gap (m) | Warning cards in sampled state |
|---|---:|---:|---:|
| Daniel | 1.556 | 0.229 | 0 |
| Carlos | 1.608 | 0.222 | 0 |
| Marcus | 1.574 | 0.213 | 4 |
| Margaret | 1.577 | 0.209 | 0 |
| Priya | 1.498 | 0.237 | 2 |
| Imani | 1.473 | 0.224 | 2 |
| Kenji | 1.513 | 0.194 | 2 |
| MeiLin | 1.496 | 0.249 | 1 |

## Unmeasurable / not verified

- Exact usable interior length/width/height: shell includes trim/thickness; no verified inner wall, floor, ceiling reference surfaces.
- Equipment-to-wall physical clearances: shell AABB is not a wall plane; not reported as a misleading zero.
- Stretcher-to-door opening/egress clearance: no verified opening plane or door swing sweep.
- Exact mesh-to-mesh patient/arm clearance and swept-motion safety: AABB samples do not establish collision-free motion.
- Rear-door meshes use BL/BR/FL/FR naming, not an explicit Rear selector. Their names were inspected; no guessed door opening or egress-plane distance is published. Stretcher-to-door physical clearance remains unavailable.
- Equipment-to-wall clearances require verified inner-wall reference surfaces or explicit surface probes; no misleading shell-box distances reported.
- No claim of clinically accurate waveforms, calibrated medical values, clinical thresholds, real device connectivity or treatment. UI warning ranges are demonstration rules only.

## Files and evidence

New production modules: src/interface/monitoring.js and src/scene/spatialMeasurements.js. Modified: src/interface/ui.js, src/interface/displays.js, src/interface/scenarioUI.js, src/styles/main.css, src/main.js. Preparation/test scripts: tools/implement-06.mjs, tools/spatial-06.mjs, tools/fix-06.mjs and tests/06-*.mjs. Built dist updated.

Evidence: docs/evidence/06/validation.json contains all eight measurement sets and paired screen/UI values; final.json contains benchmark; details.json waveform/timeline and door-name inspection. Images: monitoring-desktop.png, trends-timeline.png, diagrams-top-side.png, measurements.png, mobile.png. measurement-panel.png is clipped by the aside scroll container and is not a complete diagram capture; use diagrams-top-side.png. Screenshots reflect actual browser rendering, not mockups.

Launch: http://127.0.0.1:5174/ on this computer; if stopped, run npm run dev in ThreeJS_DigitalTwin. No backend/API key.

Overall: monitoring UI and model-envelope measurement features verified. Exact cabin/wall/door and swept robotic-arm physical clearances remain unresolved and are explicitly excluded from acceptance claims.
