# MEDITWIN — Cinematic phase transition validation

Date: 2026-12-02

## Result

PASS for the requested automatic workflow and tested interactions. The previous walking/lifting/transfer workflow has been removed, not merely hidden. The patient retains the original exported resting pose throughout the cycle, including reset. The stretcher remains stationary.

## Changes and preservation

- `src/simulation/PatientSimulation.js`: requested 15-stage sequence, explicit interior/data gates, null patient readings before initialisation, recovery and reset.
- `src/patient/PatientMotion.js`: removed entry, IK, transfer and fading code. Retained a stationary compatibility component with no animation.
- `src/main.js`: reused the approved roadside FBX, exterior cinematic orbit, dark fade and interior cut, independent exterior/interior orbit limits, blank physical screens before data initialisation.
- `src/interface/ui.js`: patient cards, alerts, equipment statuses and scan information hidden before data initialisation and during reset.
- `src/interface/displays.js`: replaced obsolete waiting-for-patient wording.
- `src/scene/procedural.js`: existing scanner powers on and moves a visible translucent scan sheet; existing robot arms and sensor retained.
- `src/styles/main.css`: cinematic fade layer and reliable hidden-state styling.
- `public/models/Environment_v004.fbx`: byte-identical copy of the existing Phase 1 export. SHA256: D5EF0894D62931C92ACA136D57EFDA6392A436F3CCDAD9ED5DD76467C2CF9C3B.
- Tests: updated `tests/simulation.test.mjs`; added `tests/cinematic-inspect.mjs` and `tests/cinematic-validation.mjs`.

Backup: `docs/checkpoints/before-cinematic-1796153793328/` contains previous source, tests and report. No Unity scenes, Blender production files, original FBX/GLB files or existing patient/equipment assets were changed. The FBX environment is placed as one group around the existing vehicle; it is not a rebuilt Unity scene. Its centimeter units are converted to meters; the loader already supplies Y-up orientation.

## Executed checks

Actual installed Chrome, headless WebGL, 1440×900, through Playwright. The final run advanced naturally through the complete cycle; it did not manually jump stages. Screenshots were opened and inspected.

| Requirement | Result | Evidence |
|---|---|---|
| Exterior presentation | PASS | Existing ambulance plus v004 road, parking, markings and surrounding geometry render; front/side/rear presentation |
| Cinematic transition | PASS | Fade hides the camera cut; interior appears with patient already resting |
| No walking or transfer | PASS | Old stages absent; animation implementation removed |
| Stationary patient and cot | PASS | Sampled world matrices unchanged for complete cycle; resting pose visible |
| No Phase 1 patient data | PASS | Controller vitals null, UI hidden and physical screens blank |
| Patient shown before data | PASS | PHASE_2_INTERIOR and PATIENT_ALREADY_POSITIONED show resting patient with no readings; initialisation follows |
| Scanner power and movement | PASS | Illuminated bridge, moving translucent scan sheet, progress and completion |
| Central data synchronisation | PASS | Main, anatomical, BP and SpO2 live displays match |
| Both robotic arms | PASS | Both joint-angle sets change automatically |
| Ceiling sensor | PASS | Activity pulse changes |
| Paramedic monitoring | PASS | Existing supported head-check clip changes head orientation; one paramedic retained |
| Recovery and repeat | PASS | Recovery stage reached, alert clears, cycle advances to 1 and exterior data remains hidden |
| Exterior orbit/zoom | PASS | Playwright mouse drag and wheel changed camera position/distance |
| Interior orbit/zoom | PASS | Playwright mouse drag and wheel changed camera position/distance |
| Information pop-up | PASS, sampled | Patient-monitor click selected correct panel; elapsed simulation time continued; Escape used afterward |
| Browser failures | PASS | Zero captured page errors or HTTP failure responses |
| Unit test/build | PASS | npm test: 1 passed; npm run build: exit 0 |

A recovery-stage spelling error was detected in the first run, fixed, and the complete browser validation was repeated successfully. Final machine-readable evidence: [results.json](evidence/cinematic/results.json). Earlier diagnostic images/results are not the final acceptance evidence.

## Actual screenshots

- [Exterior](evidence/cinematic/PHASE_1_EXTERIOR.png)
- [Exterior presentation](evidence/cinematic/EXTERIOR_PRESENTATION.png)
- [Transition](evidence/cinematic/PHASE_TRANSITION.png)
- [Interior before readings](evidence/cinematic/PHASE_2_INTERIOR.png)
- [Patient already positioned](evidence/cinematic/PATIENT_ALREADY_POSITIONED.png)
- [Readings appear](evidence/cinematic/PATIENT_DATA_INITIALISATION.png)
- [Scanner power](evidence/cinematic/SCANNER_POWER_ON.png)
- [Moving scan](evidence/cinematic/SCANNING.png)
- [Scan complete](evidence/cinematic/SCAN_COMPLETE.png)
- [Equipment activation](evidence/cinematic/EQUIPMENT_ACTIVATION.png)
- [Robotic arms](evidence/cinematic/ROBOTIC_ARM_ACTIVITY.png)
- [Paramedic check](evidence/cinematic/PARAMEDIC_CHECK.png)
- [Recovery](evidence/cinematic/RECOVERY_DEMONSTRATION.png)
- [Reset fade](evidence/cinematic/RESET.png)

The final telemetry sample confirms PHASE_1_EXTERIOR at cycle 1 with patient data hidden. The prior resting-pose multi-angle evidence remains under `evidence/final-correction/`; the patient's geometry/pose was not changed in this revision. Current interior/scan screenshots additionally show footboard clearance from the tested orbit angle.

## Scope and limitations

The exterior reuses source geometry and materials, not Unity's lighting renderer, so exact pixel parity with Unity is not claimed. The original ambulance GLB includes open doors and an exterior cot; these remain as supplied and were not newly added. Some original equipment screens remain uninstrumented; the four active patient-data screens are synchronized. The paramedic has limited head-check movement, not a new hand interaction animation. Mouse tests were automated browser input, not manual physical mouse testing. Other model pop-ups were not all retested in this revision. Long-duration soak testing, mobile visual testing and exhaustive exterior orbit collision testing were not performed.

The old transfer prototype is no longer a pending feature: the requested replacement workflow explicitly omits transfer animation.

## Launch

Existing server: http://127.0.0.1:5174/ . Reload the page to start at the exterior.

From `C:\Users\sriha\OneDrive\Desktop\MEDITWIN\ThreeJS_DigitalTwin`, run `npm run dev` if the server is stopped. Do not launch a second server on the occupied port. Production: `npm run build`, then `npm run preview` after stopping the development server.
