# Improvement 04 — completion and validation report

Validated 2026-12-02 in installed Google Chrome (headless), using the existing application at http://127.0.0.1:5174/.

## Actual result

Eight separate, source-authored patient GLBs are integrated, one per existing scenario. Source meshes differ: position-buffer hashes are unique for all eight (evidence/patients04/geometry-verification.json). This is not eight tints of Harper. Original source files and completed Unity/Blender work were untouched. Functional tests pass. Overall visual acceptance remains qualified: the forehead dressing is small/partly occluded from the ordinary rear view; not every face/age distinction is equally obvious, particularly Daniel versus Carlos. No claim of complete photorealism or certified collision-free anatomy.

## Checkpoints and project status

- Before initial Improvement 04 edits: docs/checkpoints/before-patients04-20261202-215637/
- Before resumed corrections: docs/checkpoints/patients04-resume-20261202-233409/
- This application directory is not a Git repository; status was inspected through files, source and saved checkpoints.
- The resume reused all eight existing downloaded files without downloading again.

## Characters, licensing and pose

| Scenario | Character | Approach |
|---|---|---|
| Road accident | Daniel | Static supplied resting pose |
| Cardiac | Carlos | Static supplied resting pose |
| Respiratory | Marcus | Static supplied resting pose |
| Fall | Margaret | Static supplied resting pose |
| Unconscious | Priya | Static supplied resting pose |
| Allergy | Imani | Static supplied resting pose |
| Fever | Kenji | Static supplied resting pose |
| Stroke-like symptoms | MeiLin | Static supplied resting pose |

All eight downloaded GLBs have zero skins, zero skeletons and zero animation clips. They preserve their supplied static mesh poses; no standing clip is played or portrayed as a resting animation. Harper's prior rigged source and existing derivative remain preserved. The assets are released CC0 by Innerscene, adapted from MakeHuman CC0 assets; per-model source pages and download hashes are in assets-source/patients04/manifest.json. No paid assets or APIs used.

- [Daniel](https://www.innerscene.com/tools/library/3d-parts/daniel-3d-person-lying-flat-820f78f4): CC0-1.0; source 8591560 bytes; browser 8590472 bytes.
- [Carlos](https://www.innerscene.com/tools/library/3d-parts/carlos-3d-person-lying-flat-85f45ccb): CC0-1.0; source 7468928 bytes; browser 7467856 bytes.
- [Marcus](https://www.innerscene.com/tools/library/3d-parts/marcus-3d-person-lying-flat-b810f4f1): CC0-1.0; source 6566044 bytes; browser 6564972 bytes.
- [Imani](https://www.innerscene.com/tools/library/3d-parts/imani-3d-person-lying-flat-673c9138): CC0-1.0; source 5379372 bytes; browser 5378184 bytes.
- [Kenji](https://www.innerscene.com/tools/library/3d-parts/kenji-3d-person-lying-flat-a6daa6a9): CC0-1.0; source 5959972 bytes; browser 5958888 bytes.
- [Priya](https://www.innerscene.com/tools/library/3d-parts/priya-3d-person-lying-flat-c3501853): CC0-1.0; source 6503128 bytes; browser 6502056 bytes.
- [MeiLin](https://www.innerscene.com/tools/library/3d-parts/mei-lin-3d-person-lying-flat-4444172e): CC0-1.0; source 6232180 bytes; browser 6231104 bytes.
- [Margaret](https://www.innerscene.com/tools/library/3d-parts/margaret-3d-person-lying-flat-035123c2): CC0-1.0; source 6395744 bytes; browser 6394660 bytes.

Only whole-character uniform scale and placement are applied: approximately 0.870–1.000 scale, maximum width 0.70 m, supported base Y=1.55 m, head end Z=-1.75 m. Resulting length varies about 1.47–1.61 m. This trades adult stature accuracy for fitting the supplied broad-arm static poses without deforming individual limbs; future accurately fitted rigs would improve this. Skin weights are absent, not repaired or invented. Camera views show body/feet within the cot region; no exhaustive triangle collision test was performed. Static meshes and root transforms remain stationary during the cycle.

## Integration and memory handling

PatientRoster follows the existing profile key; it does not select scenarios or replace the scheduler. The same character/identity persists through each complete cycle. Only one character is visible. The next model is loaded at the exterior-cycle boundary, with simulation time held while pending. Old model geometry, materials and textures are disposed after successful replacement. There can be a brief old/new decoded overlap during replacement; all eight are not held on the GPU. Embedded textures are capped at 1024 pixels during preparation. HTTP caching can reuse GLB responses; it is not a promise of zero disk/network reads on revisits.

The scanner keeps its hardware and stages, deriving travel endpoints from the active patient's measured bounds. Anatomy length/height offsets follow the active bounds. The shared data system, schedule N,N,E,N,N,N,E, equipment and paramedic sequences remain in use.

## Injury and lighting corrections

Larger surface-sampled forehead and forearm dressings for road cases; knee support and elbow dressing for fall cases. Only triangles whose vertices hit the actual patient mesh are retained, removing floating triangles at silhouettes. Dressing offset is 1.5 mm, with restrained gauze marks. Some clipped outlines remain angular, and dressings over clothing represent support rather than exposed skin abrasion. Internal-only conditions have no external wounds.

Final normal-view images show the forearm dressing, knee support and elbow dressing. The forehead is correctly attached but is still less conspicuous behind facial contours in the low rear view; visibility is not marked fully passed. Diagnostic overhead images expose all placements.

Interior point lights reduced from intensity 3 to 1.45, patient fill 1.1 to 0.55. Skin environment response is reduced with higher roughness and a 0.72 material colour multiplier. Scanner LED, beam and local light intensity are unchanged. Bright white highlights remain on existing interior materials; this is a targeted refinement, not a scene relight.

## Executed tests

- npm test: 5 passed, 0 failed.
- npm run build: passed after final dressing placement adjustment; 33 modules, JS bundle 775.56 kB (gzip 205.54 kB).
- Eight individual scenarios rendered in actual Chrome, with ordinary rear and diagnostic overhead screenshots. All final injury attachments succeeded; source skins/clips inspected. No page errors in this scenario run.
- Twelve complete cycles, accelerated bounded 8x QA clock, all 15 stages. All eight scenarios appeared without adjacent scenario repeats. One patient identity and assigned model per cycle. Patient and bed root matrices unchanged. No alert/map on normal cycles; emergency alert/map/arrival on cycles 3, 7, 10. All logged scanner, anatomy, robotic-arm, paramedic, synchronized-display, treatment and reset checks passed. No page/network errors.
- Full-cycle test preceded the last dressing-coordinate adjustment only. Final eight-scenario screenshots, focused scanner/UI checks and build were rerun afterward; simulation/loader/scheduler logic was unchanged.
- Focused actual mouse events: scanner, anatomy, patient monitor and patient clicks passed, simulation continued, orbit and scroll zoom responded. No human physical-mouse testing claimed.

| Cycle | Scenario | Character | Mode | Stages | Checks |
|---:|---|---|---|---:|---|
| 1 | road | Daniel | NORMAL | 15 | PASS |
| 2 | cardiac | Carlos | NORMAL | 15 | PASS |
| 3 | road | Daniel | EMERGENCY | 15 | PASS |
| 4 | respiratory | Marcus | NORMAL | 15 | PASS |
| 5 | fall | Margaret | NORMAL | 15 | PASS |
| 6 | unconscious | Priya | NORMAL | 15 | PASS |
| 7 | cardiac | Carlos | EMERGENCY | 15 | PASS |
| 8 | allergy | Imani | NORMAL | 15 | PASS |
| 9 | fever | Kenji | NORMAL | 15 | PASS |
| 10 | respiratory | Marcus | EMERGENCY | 15 | PASS |
| 11 | stroke | MeiLin | NORMAL | 15 | PASS |
| 12 | road | Daniel | NORMAL | 15 | PASS |

## Evidence and performance

- evidence/patients04/scenarios.json: final eight-scenario snapshots, bounds and injury attachments.
- evidence/patients04/cycles/results.json: complete-cycle samples, trace and checks.
- evidence/patients04/focused/focused-results.json: interaction/scanner telemetry.
- evidence/patients04/*-interior.png and *-overhead.png: all eight characters.
- evidence/patients04/interior-contact-sheet.png and overhead-contact-sheet.png: comparison views.
- evidence/patients04/focused/05-scan-middle.png: scanner and anatomy active with current lighting.
- evidence/patients04/focused/09-assessment-treatment.png and 10-oblique-scanner.png: dashboard and interior overview.

Per-cycle reported averages were 18.1–24.6 FPS in this run, lower than Improvement 03. Late-recovery resource counts were 394–396 geometries and 154–156 textures, varying with character/dressings without steady growth. Initial model decoding/shader compilation causes slower frames. No RTX 2050/3050 hardware benchmark, smooth 60 FPS guarantee or exhaustive memory-leak proof is claimed.

## Files changed

Production: src/patient/PatientRoster.js (new); src/patient/PatientAppearance.js; src/main.js; src/scene/medicalScanner.js; src/interface/scenarioUI.js; src/simulation/PatientScenarioManager.js (fall injury text only). Assets: assets-source/patients04/ and public/models/patients04/. Added patient04 preparation/integration and validation scripts under tools/ and tests/; evidence and this report under docs/. Existing Improvement 03 modules and scheduler retained. Original Patient.glb is preserved, not overwritten.

## Launch and remaining work

Use the existing http://127.0.0.1:5174/ server. Otherwise run npm run dev from the application directory. Production: npm run build then npm run preview (development server must not occupy that same port). No external backend or API key required at runtime.

Remaining: improve forehead visibility without unrealistic wound placement; smoother dressing boundaries; more convincing age/face separation for similar source characters; precise rig-based adult fit instead of uniform fit scaling; target-laptop performance profiling. No animations or new rigs were fabricated. These limits prevent an unqualified claim that every visual acceptance requirement has been met.
