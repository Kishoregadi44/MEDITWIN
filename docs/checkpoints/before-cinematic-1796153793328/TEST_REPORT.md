# MEDITWIN Three.js — final visual correction test report

Date: 2026-12-02

## Acceptance outcome

PARTIAL. The application builds and runs, patient materials resolve, the final resting pose is visibly clear of the footboard, and the automatic equipment/data cycle repeats. Natural patient entry and transfer are NOT accepted as complete: the transfer still resembles an unsupported lift/slide, and continuous geometry clearance is not certified.

## Targeted changes

- `src/patient/PatientMotion.js`: preserved original material opacity/transparency/depth-write settings; added two-bone leg positioning with independent foot-bone handling, lower rear-entry posture, gradual positioning and restoration of the original resting pose. Original GLB retained.
- `src/main.js`: gentle patient fill light, rear-entry camera framing, shared-data BP/SpO2 physical display surfaces and diagnostic snapshot values.
- `src/scene/procedural.js`: existing robot arms fold when inactive and extend during their activity stage. No duplicate medical equipment created.
- `src/interface/displays.js`: live SIMULATED BP/SpO2 compact screens and BP on the anatomical display.
- Added focused inspection/validation scripts under `tests/` and evidence under `docs/evidence/`.

Backup: `docs/checkpoints/before-final-correction-20261202/` (application source and package manifest). Unity, Blender production files and original ambulance assets were not modified.

## Patient material diagnosis

PASS — the patient was not suffering from missing color maps. The model uses an intentionally dark original tailored suit. Loaded skin, suit, shoes and hair maps were inspected; color textures use sRGB and base material colors are white. Lighting now reveals suit folds while retaining the original appearance. Skin, shirt and tie are visible in real Chrome screenshots. Original transparent materials are restored correctly after fades. See `evidence/patient-material-rig-audit.json`.

## Executed validation

Actual installed Chrome was launched headlessly through Playwright at http://127.0.0.1:5174/. The existing automatic sequence ran without manually advancing stages. Browser screenshots and WebGL diagnostic camera captures were opened and visually inspected. This is browser rendering, not Blender rendering or a mocked image.

| Check | Result | Evidence / scope |
|---|---|---|
| Unit test | PASS | `npm test`: 1 passed, 0 failed |
| Production bundle | PASS | `npm run build`: exit 0 |
| Asset loading | PASS | All 14 expected model groups loaded |
| Runtime/network failures | PASS | 0 captured page errors or HTTP failures in final run |
| Patient appearance | PASS | Original dark fabric, skin and shirt visibly render |
| Rear entrance route | PARTIAL | Patient enters through open rear doorway; lower camera exposes route. Gait remains procedural and not convincingly natural |
| Patient transfer | FAIL | Unsupported-looking lift/slide remains; no collision-free continuous-motion claim |
| Stationary stretcher | PASS | Identical world matrix across sampled complete cycle |
| Final resting alignment | PASS, visual scope | Rear, oblique and overhead inspected; torso and legs align with mattress, arms alongside body; shoes clear of footboard |
| Detailed anatomical/joint quality | PENDING | No contact solver or exhaustive skin/mesh intersection validation; overhead camera crops extremities |
| Scanner | PASS | Present, moves, progresses to completed scan |
| Two robotic arms | PASS | Both present and both joint-angle sets change automatically; inactive folding retained |
| Anatomical display | PASS | Present and updated from shared synthetic data |
| Ceiling sensor | PASS | Present; sampled activity pulse changes |
| Live monitor consistency | PASS, scoped | Main, anatomical, BP and SpO2 displays match the same central vitals at sampled times |
| Every source equipment screen functional | PENDING | An additional original equipment screen remains black; it is not counted as an active patient monitor |
| Paramedic sequence | PASS, limited | Exactly one visible paramedic beside monitor; automated head movement verified. No sophisticated hand interaction claimed |
| Vitals and alerts | PASS | HR, BP, SpO2, temperature and respiratory rate change; deterioration alert and recovery verified |
| Reset/repeat | PASS | Reset fade observed and cycle counter advances |
| New physical mouse test | NOT RUN | Automated browser and diagnostic cameras used; no manual mouse testing claimed |

Machine-readable results: `evidence/final-correction/results.json`.

### Geometry measurements

The original rear header underside was measured at Y=2.13899 m; the interior ceiling at Y=2.45634 m. Entry lowers the patient before rising inside. These measurements do not prove full swept-body clearance.

Resting patient bounds: X [-0.422294, 0.066721], Y [1.547473, 1.874747], Z [-3.428001, -1.746622]. Rear bed-end panel ends at Z=-3.570000. Thus resting patient and panel bounds have approximately 0.142 m longitudinal separation. This supports the observed absence of footboard penetration at rest, not during transfer.

## Inspected screenshots

All paths below are relative to this report. Initial, oblique and overhead images are actual browser WebGL diagnostic views; other images show the full running browser viewport.

- Initial interior: [01_initial_interior.png](evidence/final-correction/01_initial_interior.png)
- Patient entering: [02_patient_entering.png](evidence/final-correction/02_patient_entering.png)
- Patient resting: [03_patient_lying.png](evidence/final-correction/03_patient_lying.png)
- Resting oblique: [03b_patient_rear_oblique.png](evidence/final-correction/03b_patient_rear_oblique.png)
- Resting overhead: [03c_patient_overhead.png](evidence/final-correction/03c_patient_overhead.png)
- Scanner: [04_scanner_active.png](evidence/final-correction/04_scanner_active.png)
- Monitoring/alert: [05_medical_monitoring.png](evidence/final-correction/05_medical_monitoring.png)
- Robots: [06_robotic_arms_active.png](evidence/final-correction/06_robotic_arms_active.png)
- Paramedic: [07_paramedic_check.png](evidence/final-correction/07_paramedic_check.png)
- Recovery: [08_recovery.png](evidence/final-correction/08_recovery.png)
- Reset: [09_reset.png](evidence/final-correction/09_reset.png)

The ceiling scanner partially obscures some diagnostic views. The suit remains dark intentionally. The main rear view foreshortens the patient; the oblique view establishes the full resting placement. Reset uses a visual fade, not a patient exit animation.

## Launch

From `C:\Users\sriha\OneDrive\Desktop\MEDITWIN\ThreeJS_DigitalTwin`, run `npm run dev`, then open http://127.0.0.1:5174/. The existing server was left running. Do not launch a second instance while that port is occupied. For production preview after stopping the development server, run `npm run build` then `npm run preview`.

## Remaining work

Natural entrance gait and a physically believable transfer around the fixed stretcher rails/footboard need further character choreography and continuous collision validation. They are deliberately not marked passed. The application retains its prototype transfer notice. Original models and stretcher geometry have not been altered to conceal this limitation.
