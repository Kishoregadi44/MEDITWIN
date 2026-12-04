# Improvement 05B — interior refinement and validation

Date: 2026-12-03. Targeted changes to existing ThreeJS_DigitalTwin; no new downloads. Functional layout/interaction checks passed. Performance target and some visual injury detail remain incomplete.

## Preservation

Checkpoint: `docs/checkpoints/before-05B-20261203-013634/` (source, tests, package manifest). The attachment directory contained only Pasted text.txt, not the referenced screenshot; fresh actual Chrome views and prior saved evidence were used instead. The eight character files/assignments, original ambulance/Blender/Unity files and derived FIRE RESCUE textures were not modified. Source comparison confirms PatientSimulation, PatientCycleScheduler, PatientScenarioManager and EmergencyResponse are byte-identical to this checkpoint.

## Changes

- `src/scene/suppliedEquipment.js`: existing first-aid cabinet now mounted above the monitor on the measured grey wall, facing inward. Scale 0.50; bounds centre X about 0.9563 m, bottom Y 2.18 m, centre Z -2.75 m. Back X about 1.0013 m matches the raycast wall X 1.001375 m. Height about 0.234 m. Existing model/materials retained. The lower portion is still close to existing monitor housing, but the cabinet is visible and clickable from the normal view and an oblique view was inspected. It remains forward of the rear access zone; no door animation was authored or exhaustively swept.
- Blood bag/tubing accessory moved 0.45 m forward and 0.12 m inward from the previous position to bring it into the normal view. Actual geometry scale stays 0.30. Added an invisible 0.085 x 0.24 x 0.09 m Raycaster target at (0.60, 2.21, -3.10), with no colour/depth writing. It does not enlarge the tubing. Its bounds are separate from patient, monitor, scanner and arms in the sampled checks. Information states no clinical connectivity or treatment.
- The locally bundled Three.js SimplifyModifier reduces large blood-line submesh geometry at loading, with UV/normal error weighting. Source GLB stays unchanged; this is an in-memory derivative. Small tubing remains recognizable in inspected images. Removed original GPU geometry is disposed. No patient or scanner mesh simplified.
- `src/patient/PatientAppearance.js`: rounded transparent gauze edges, 24x24 surface sampling, narrowed limb dressing footprints and adjusted knee centring. Forehead remains at an appropriate forehead surface, rather than moved onto the face for visibility. Surface offsets stay 1.5 mm. Missing-surface triangles remain excluded. Restrained existing stain coloration retained; no wounds added to internal-only conditions. Separate skin-bruising artwork was not added.
- `src/main.js`: lower general hemisphere/ceiling light intensity and interior environment contribution (0.70), preserving scanner LEDs, beam, local lights and animation settings. Exterior environment contribution stays 1. Static asset matrices are frozen after placement to avoid redundant updates; paramedic and patient are excluded from that freeze. No new shadows or bloom.
- `src/interface/scenarioUI.js`: scenario panel HTML rebuilds only when patient, stage or displayed scan percentage changes; vital-display refresh remains operational.

## Cart reassessment

Actual original cart bounds: 0.7533 x 1.4569 x 0.9058 m. Existing cot world envelope: X -0.565..0.205, Y 0.701..1.882, Z -3.650..-1.550 m. Eight full-scale side/rear/front candidate positions were tested at X +/-0.62 and Z -3.85, -3.0, -2.1, -1.2. Each conflicted with the cot, paramedic, rear access/door zone or front partition zone. The cart remains excluded, with its downloaded model preserved. No stretcher, patient or room geometry moved to accommodate it. This is conservative bounding-box rejection, not an exhaustive packing search or physical installation certification.

## Actual tests

- Production build passed: 37 modules, JS 850.29 kB (gzip 230.15 kB).
- Existing five unit tests passed, including emergency scheduling and normal-cycle routing exclusion.
- Actual installed Chrome, headless, 1440x1000: cabinet, blood-line target, patient monitor and scanner clicked from the normal camera. All selected the expected information panel and elapsed simulation time continued while open. Orbit/zoom mouse events changed the camera. No page errors in the interaction run.
- Eight scenarios rendered individually: correct existing character assignment, all expected injury attachments, no wounds on internal-only profiles, active scanner beam, and matching main/anatomical display values. No page errors. See summary.json and scenarios.json. These checks used QA stage selection, not a claim of eight naturally timed complete cycles.
- Nine sampled states covering scan travel and arm activity (18,20,22,24,25.9,33,35,37,39.9 seconds) showed no accessory/target bounds overlap with patient, stationary cot, paramedic, monitor, scanner bridge or either robotic arm. Final cabinet was subsequently lifted 3.5 cm and reduced slightly; its final static clearance/click check passed again. Not an exhaustive triangle collision or door-sweep test.
- Final trauma checks: forehead 625/625 surface samples; forearm 609/625; knee 581/625; elbow 511/625. Missed triangles are excluded. Both trauma cases were recaptured and inspected after narrowing the patches. Some fine jagged edges remain on the elbow; the forehead is still small/partly occluded in the low rear view. Do not interpret attachment counts as proof of ideal visual quality.
- No 12-cycle rerun: only layout, presentation, static rendering and interaction changes were made. The four simulation/scheduling files are byte-identical and their unit checks passed. Earlier 12-cycle evidence remains historical, not a newly executed 05B run.

## Measured performance — no demonstrated speed improvement

Same installed Chrome, 1440x1000 viewport, device scale 1, normal rear camera, SCANNING stage held at elapsed 22 seconds, 3-second warmup, then 12 seconds of requestAnimationFrame sampling. No screenshot taken during measurement. These are headless browser observations, not an RTX 2050/3050 benchmark.

| Metric | Before | Final measured refinement |
|---|---:|---:|
| Mean FPS | 25.54 | 25.01 |
| 95th-percentile frame time | 108.1 ms | 108.3 ms |
| Rendered triangles | 719,345 | 654,592 |
| Draw calls | 347 | 356 |
| Geometries / textures | 413 / 177 | 413 / 177 |

Geometry load fell about 9%, but more of the repositioned accessories is visible, and draw calls increased. FPS did not improve and the 30-FPS objective was not achieved. The initial intermediate refinement measured 25.78 FPS; that was not retained as a claimed gain. Final performance sample preceded only minor dressing-width and cabinet-height refinements; no new performance claim is made for those. GPU timings/driver profiling were not available. The measurements establish geometry cost but do not prove it is the sole bottleneck. Future profiling should examine fragment work, draw submission and texture/UI uploads before more optimization.

## Evidence

All paths below are under `docs/evidence/05B/`:
- `before.png`, `before.json`, `after-final.png`, `after-final.json`: fixed-view lighting/performance comparison.
- `normal-interior.png`, `oblique.png`: final cabinet, equipment and patient views.
- `popup-First-aid-cabinet.png`, `popup-Illustrative-blood-line.png`: real normal-view click results.
- `popup-Patient-monitor.png`, `popup-Compact-patient-scanner.png`: preserved panels.
- `road-final-normal.png`, `road-final-detail.png`, `fall-final-normal.png`, `fall-final-detail.png`: final trauma views.
- `scanner-active.png`: scanner, anatomy and synchronized dashboard.
- `*-interior.png`, `*-overhead.png`: eight patient scenario views (before final material-only/trauma-width touch-ups).
- `interactions.json`, `clearance.json`, `scenarios.json`, `summary.json`, `final-injuries.json`: technical results and scope.

Added test/preparation scripts: `tests/05b-*.mjs`, `tools/refine-05b.mjs`, `tools/05b-tests.mjs`. Other changed files are the four production files listed above plus reports/evidence. No assets downloaded and no original production file overwritten.

## Remaining limitations

Performance remains around 25 FPS in this controlled test. Forehead injury visibility from the normal low rear angle remains limited; bruise realism and some dressing boundaries could improve. Existing bright paramedic/white highlights are reduced only modestly. Blood tubing is thin and passes across the monitor in projection, although values remain readable and its hit target stays above the display. The cabinet is a compact half-scale representation, not a manufacturer-certified installation. Cart exclusion is deliberate. These limitations make full visual/performance acceptance PARTIAL despite passing focused functional tests.

Launch: use http://127.0.0.1:5174/ while the current server runs, or `npm run dev` from the application folder. No backend/API key required.
