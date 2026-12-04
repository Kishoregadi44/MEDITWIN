# Current emergency scheduling correction

Updated 2026-12-02. This section supersedes historical profile-only emergency eligibility described below.

One patient equals one complete 15-stage cycle. PatientCycleScheduler uses the completed-cycle count and repeats N, N, E, N, N, N, E. Thus emergencies occur at cycles 3, 7, 10, 14, 17, 21, and so on. The schedule is not advanced by individual stages or frames and does not reset on camera/phase transitions.

PatientScenarioManager caches the selected profile for the whole cycle. Normal selections independently rotate all eight original profiles. Scheduled emergency selections rotate severe fictional road, cardiac and respiratory variants, preserving original base-profile information and adding explicit demonstration severity/readings. Patient IDs remain unique per cycle. Normal monitor warnings remain active, but EmergencyResponse rejects routing unless the central schedule marks the cycle emergency.

The schedule starts again on full page reload. It does not persist between browser sessions. No real triage criteria, treatment recommendation or hospital dispatch is implied.

Validation: five automated tests passed, production build passed, and 12 complete Chrome cycles recorded all 15 stages each, with alerts/maps only in cycles 3, 7 and 10. See TEST_REPORT.md and evidence/cycle-scheduler/results.json.

---
# MEDITWIN scenario simulation

Updated 2026-12-02. The approved 56-second cinematic sequence is unchanged. No walking, transfer, repositioning or stretcher movement runs.

## Architecture

PatientScenarioManager selects a deterministic round-robin profile using cycle modulo eight. Every new cycle receives a unique SIM identifier. Adjacent scenarios differ, including wrap-around. PatientSimulation remains the only live-data authority. Each profile defines an anonymous label, fictional age, cause, category, appearance, external injury list, internal condition, initial values, scan summary, educational plan, equipment subset and recovery description.

The patient variant changes only at a new cycle. Existing stationary rig and placement remain untouched. Data is null and all patient-data panels/screens are hidden or blank through the exterior, transition, interior reveal and already-positioned stages. Initial authored values are emitted exactly during PATIENT_DATA_INITIALISATION. Later deterministic variation, illustrative deterioration and recovery are calculated centrally; displays do not generate independent readings.

After scan completion the anatomical screen highlights a scenario-specific region and the dedicated summary presents the matching illustrative description. Equipment-status rows and indicators distinguish the profile's demonstration equipment. Scanner, two arms, sensor and existing paramedic head-check sequence retain their stage-driven operation. Educational plans describe representations and monitoring only, with no doses, shocks, invasive procedures or real treatment recommendations.

| Scenario | Fictional age | Clothing tint | Added external detail | Verification |
|---|---:|---|---|---|
| Road traffic accident | 34 | #487c92 | forehead dressing, forearm dressing | PASS |
| Chest pain / suspected cardiac emergency | 58 | #9f5365 | None added | PASS |
| Breathing difficulty | 43 | #438c7c | None added | PASS |
| Fall injury | 66 | #b28a4b | left knee padded support | PASS |
| Unconscious patient | 47 | #7067a6 | None added | PASS |
| Allergic reaction | 29 | #ac7251 | None added | PASS |
| High fever / suspected infection | 39 | #65915b | None added | PASS |
| Stroke-like symptoms | 71 | #5273a5 | None added | PASS |

## Limitations

One source character, eight colour variants; no distinct face/body/hairstyle models. Dressings and padded support are simplified representations, with forearm/knee details on clothing. No dressing-application or support-application animation. Allergy has no added rash. Existing source accessories are preserved. Synthetic values and recovery trajectories are illustrative, not clinical predictions.

## Improvement 02 — emergency response extension

EmergencyResponse is updated by the existing PatientSimulation after its existing alert calculation. Road and cardiac profiles carry explicit required-demo rules; the respiratory profile consumes the existing alert flag. The remaining five profiles do not route. These are authored educational choices, not clinical triage.

The response record is scoped to the cycle and patient ID. At data initialisation it can trigger one 3.5-second full-screen notification, followed by persistent status and a local SVG map. The route progresses for 18 simulation seconds independently of scanner/monitor/robot/paramedic stages. Recovery clears emergency alert styling; reset removes the record and panel. No new workflow stages or start/stop controls were added.

The route is a fully local fictional schematic: 435 diagram units at 0.1 unit per fictional metre = 4.35 km. Destination is explicitly fictional. Map movement is illustrative, with no real travel-time estimate, GPS, hospital API or network dispatch. See TEST_REPORT.md for executed eight-cycle tests and inspected screenshots.


## Improvement 03 scanner
Scanner preparation, scan, anatomy, completion and recovery follow the existing central simulation. Travel uses posed patient Z bounds (-3.428 to -1.747 m). Scenario region mapping is shared by physical screening display and sidebar. Patient and stretcher stay stationary. Existing N,N,E,N,N,N,E schedule is unchanged; twelve-cycle Chrome regression passed. See IMPROVEMENT_03_REPORT.md.
