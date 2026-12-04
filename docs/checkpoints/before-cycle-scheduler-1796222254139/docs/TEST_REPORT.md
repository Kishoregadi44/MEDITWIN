# Improvement 02 — automatic simulated emergency routing

Validated 2026-12-02. This section supersedes prior test totals below.

## Implementation

The existing PatientSimulation alert calculation remains unchanged. The new EmergencyResponse consumes that result; it does not introduce another vital-sign screening algorithm. Explicit fictional rules are attached to the existing profiles:

| Profile | Routing rule | Browser result |
|---|---|---|
| Road traffic accident | Configured priority-observation routing demonstration | PASS: automatic overlay, moving route, arrival, recovery, reset |
| Chest pain | Configured priority cardiac-observation demonstration; no confirmed diagnosis | PASS: automatic overlay, moving route, arrival, recovery, reset |
| Breathing difficulty | Routing enabled when the existing simulated-reading alert is active | PASS: automatic overlay, moving route, arrival, recovery, reset |
| Fall injury | Routing disabled for this authored example | PASS: no emergency overlay or map |
| Unconscious patient | Routing disabled for this authored example | PASS: no emergency overlay or map |
| Allergic reaction | Routing disabled for this authored example | PASS: no emergency overlay or map |
| High fever | Routing disabled for this authored example | PASS: no emergency overlay or map |
| Stroke-like symptoms | Routing disabled for this authored example | PASS: no emergency overlay or map |

These are demonstration configuration choices, not statements about real clinical urgency. Existing monitor warning colours can still appear in routing-disabled examples; a monitor warning does not automatically route every profile.

The overlay appears only after patient data initialisation, identifies the fictional patient and reason, and lasts 3.5 simulation seconds. It then leaves a persistent map/status panel beside the 3D scene. It does not capture pointer input, so the 3D scene remains interactive even during the overlay. Recovery changes the emergency status to recovery/arrival; reset clears the record, closes the map and permits the next cycle to start independently.

## Map accuracy and offline operation

No existing map, geolocation service or verified hospital dataset was found in the inspected app. This implementation uses the permitted **local schematic map**, with no new library, tile service, API key, GPS access or external routing request. It does not claim a verified nearby or nearest real hospital.

Destination: **MEDITWIN Demonstration Hospital — FICTIONAL**. Origin: **simulated ambulance location, Demo district A**. The same explicitly configured origin and destination are reused for consistency.

The displayed polyline has segment lengths 60 + 75 + 130 + 85 + 85 = 435 diagram units. At the explicitly configured 0.1 diagram unit per fictional metre, its schematic route length is **4.35 km**. This is calculated from the displayed route, not a real-world road distance. The marker interpolates by cumulative path length and reaches the fixed hospital endpoint. The 18-second animation duration is labelled **NOT travel time**. No ETA is presented.

Drag pans the SVG map; wheel or keyboard +/- zooms. The route draws progressively and the ambulance marker moves continuously. The map itself is the offline implementation, so there is no blank tile failure state or dependency on a live map. No live-map provider failover is claimed.

## Executed validation

- **4 automated tests passed**, 0 failed: existing scenario/simulation checks plus routing eligibility, reuse of existing screening, exact route endpoints/length, arrival, recovery and reset.
- **Production build passed**, final exit code 0.
- Actual installed **Chrome / Playwright, headless WebGL, 1440 × 1000**, completed all eight scenario cycles and reached the next cycle. A QA-only 6× clock used bounded controller substeps; production speed is unchanged.
- Three configured emergency profiles showed the correct ID/reason, visible overlay and map, marker movement, destination arrival, recovery clearing and reset closure.
- Five routing-disabled profiles showed no emergency overlay and no map while monitoring continued.
- In every profile: scanner movement, both robotic arms, paramedic head movement and synchronized active patient displays continued. Patient and stretcher matrices remained stationary.
- In all three routing cases: actual mouse pan/zoom changed the map view; clicking the patient monitor selected its information panel and simulation time continued.
- A focused follow-up used actual mouse drag/wheel while the full-screen overlay was visible: **3D orbit PASS, zoom PASS, simulation continued PASS**. This follow-up used QA state setup, not a second complete natural cycle.
- **Zero captured page errors. Zero external requests.** External URLs were blocked during the eight-cycle run; local assets remained available.
- Screenshots of alert, route progression, arrival, recovery and a routing-disabled case were opened and visually inspected.

## Evidence

- [Eight-cycle results](evidence/emergency/results.json)
- [3D controls through overlay](evidence/emergency/overlay-controls.json)
- [Full-screen emergency alert](evidence/emergency/road-alert.png)
- [Moving route](evidence/emergency/road-route-progress.png)
- [Arrival](evidence/emergency/road-arrival.png)
- [Recovery status](evidence/emergency/road-recovery.png)
- [Reading-triggered respiratory alert](evidence/emergency/respiratory-alert.png)
- [No routing for fall example](evidence/emergency/fall-ordinary.png)

Additional emergency/cardiac/respiratory and routing-disabled scenario screenshots are in evidence/emergency/. Map screenshots after interaction reflect the tested user pan/zoom; labels or endpoints can be clipped by that user-controlled view.

## Files and preservation

New: src/simulation/EmergencyResponse.js; src/interface/emergencyUI.js; tests/emergency.test.mjs; tests/emergency-browser.mjs; tests/emergency-overlay-controls.mjs.

Modified: src/simulation/PatientScenarioManager.js (rule attachment), src/simulation/PatientSimulation.js (response lifecycle), src/main.js (UI hookup), src/styles/main.css, package.json (test command), documentation.

Backup: **docs/checkpoints/before-emergency-1796220295576/** contains source, tests, package manifest and previous test/simulation reports. Original models, Unity scenes, Blender files and previous checkpoints remain unchanged.

## Limitations

Fictional schematic only: no real hospital/address verification, map tiles, road routing, navigation, tracking, dispatch, hospital communication, diagnosis or treatment recommendations. No manual physical-mouse test, mobile-device visual test or long-duration soak test was performed. The full-screen notification is deliberately temporary; it is not an acknowledgement-required alarm. The map is in the scrollable sidebar and may be panned beyond its default framing.

Launch: reload http://127.0.0.1:5174/ . If stopped, run npm run dev from the ThreeJS_DigitalTwin folder. No backend or API key is required.

---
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

