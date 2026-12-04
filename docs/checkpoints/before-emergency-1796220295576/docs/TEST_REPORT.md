# MEDITWIN — Improvement 01 validation

Date: 2026-12-02

## Outcome

Implemented eight fictional scenarios, appearance variants, restrained trauma details, dedicated patient/treatment panels, dynamic patient pop-ups and actual exterior model dimensions. Existing cinematic transition, stationary patient/stretcher and central monitor data flow are preserved.

## Tests actually executed

- npm test: **2 passed, 0 failed**. Includes all 15 stages across nine controller cycles, exact initial readings, data gating, eight unique scenario/appearance profiles and no adjacent repeat.
- npm run build: **exit 0**, final code bundled successfully.
- Installed Chrome through Playwright, headless WebGL at 1440×1000: eight complete scenario cycles followed by the next exterior cycle. The QA clock advanced at 6× through bounded controller substeps; production timing remains normal and has no speed control. Screenshots and diagnostic WebGL close-ups were actually opened and inspected.
- Final focused browser pass rechecked both trauma overlays after colour/fitting refinement. All three overlays fit 289/289 ray-sampled patient-surface vertices. No major floating geometry or intersections were visible in inspected views.
- Final focused pass used actual automated mouse drag and wheel input in both scenes; orbit and zoom changed as expected. The patient-monitor pop-up selected correctly.
- Zero captured JavaScript page errors or HTTP failures in the eight-cycle run; zero page errors in the final focused pass.

## Scenario verification

| Scenario | Fictional age | Clothing tint | Added external detail | Result |
|---|---:|---|---|---|
| Road traffic accident | 34 | #487c92 | forehead dressing, forearm dressing | PASS |
| Chest pain / suspected cardiac emergency | 58 | #9f5365 | None added | PASS |
| Breathing difficulty | 43 | #438c7c | None added | PASS |
| Fall injury | 66 | #b28a4b | left knee padded support | PASS |
| Unconscious patient | 47 | #7067a6 | None added | PASS |
| Allergic reaction | 29 | #ac7251 | None added | PASS |
| High fever / suspected infection | 39 | #65915b | None added | PASS |
| Stroke-like symptoms | 71 | #5273a5 | None added | PASS |

For every scenario, recorded evidence confirms matching profile/appearance, correct cause and plan text, matching scan summary after completion, synchronized active monitor values, scanner movement, both robotic arms moving, sensor activity, paramedic head movement, recovery stage and patient pop-up containing the correct ID. Patient and stretcher world matrices remain unchanged. No internal-condition profile receives an added trauma detail. All eight patient pop-ups were clicked through actual raycast-based browser input while automatic time continued.

The accelerated browser sampler captured 14 of the 15 short stages per profile; it does not establish a screenshot of every short stage. The full ordered state sequence is independently covered by controller tests, and browser evidence confirms eight cycle boundaries.

## Data and dimensions

PASS: patient readings remain null/hidden during Phase 1. PASS: the body is visible before data initialisation. PASS: dimensions show only in the two exterior stages and disappear before Phase 2. An initial 100 ms UI timing lag was detected and fixed by updating immediately at stage/cycle changes; the repeated eight-cycle test passed.

Measured body (separate doors and cot excluded): **6.54 m L × 2.25 m W × 2.57 m H**. Open doors included, cot excluded: **6.79 × 3.10 × 2.57 m**. Calculations use transformed world-space mesh vertices after original GLB normalization, with no guessed manufacturer dimensions. The road/environment and Phase 2 additions are outside the measured root. The UI labels these **3D MODEL MEASUREMENTS — APPROXIMATE** and distinguishes them from cabin dimensions. See the exact dimensions and included/excluded mesh names in results.json.

## Evidence

- [Eight-cycle machine results](evidence/scenarios/results.json)
- [Final overlay and interaction checks](evidence/scenarios/focused-final.json)
- [Exterior and dimensions](evidence/scenarios/01-exterior-dimensions.png)
- [Final road-trauma detail](evidence/scenarios/road-injury-final.png)
- [Final fall support](evidence/scenarios/fall-injury-final.png)
- [Final fall interior and treatment panel](evidence/scenarios/fall-final.png)
- [Internal-condition patient without added injury](evidence/scenarios/cardiac-patient-detail.png)
- [Another appearance](evidence/scenarios/respiratory-patient-detail.png)
- [Patient pop-up](evidence/scenarios/road-patient-popup.png)
- [Scanner operating](evidence/scenarios/road-scanning.png)
- [Monitoring and recovery](evidence/scenarios/stroke-recovery.png)
- [Next cycle](evidence/scenarios/next-patient.png)

Each scenario also has scanning, scan-complete, patient-detail, patient-popup and recovery images named by its key in evidence/scenarios/. The final trauma close-ups supersede earlier overlay appearance. Diagnostic close-ups use an inspection camera rendered by the real browser; they are not extra user controls.

## Files and preservation

New: src/simulation/PatientScenarioManager.js, src/patient/PatientAppearance.js, src/scene/vehicleMeasurements.js, src/interface/scenarioUI.js.
Modified: src/main.js, src/simulation/PatientSimulation.js, src/interface/ui.js, src/interface/displays.js, src/styles/main.css, package.json (test command). Added focused tests and updated the three requested reports.

Backup: docs/checkpoints/before-scenarios-1796218484897/ (source, tests and previous reports). Existing checkpoints retained. No Unity/Blender scene, original model, production export or downloaded asset was modified.

## Limitations / pending

- **One source character, not eight unique models.** Visible differentiation is primarily clothing colour; the shared face, proportions and resting pose remain. No age-specific facial modelling or new hairstyles.
- Simplified non-graphic dressings/supports, not full clinical splints or wound-treatment animation. Forearm and knee overlays sit on clothing.
- Unchanged source equipment includes some uninstrumented screens. Four live patient-data displays share the controller; no real device connectivity.
- No new manual physical-mouse testing, mobile-device visual validation, long-duration soak test or exhaustive collision analysis. Automated mouse input was tested.
- Sidebar scroll is required on smaller heights; patient/treatment information is placed beside the 3D viewport rather than over the patient.

## Launch

Open http://127.0.0.1:5174/ and reload to begin at the exterior. The stopped local Vite server was restarted and remains running. If stopped later: from C:\Users\sriha\OneDrive\Desktop\MEDITWIN\ThreeJS_DigitalTwin run npm run dev. Build with npm run build. No backend or API key is needed.
