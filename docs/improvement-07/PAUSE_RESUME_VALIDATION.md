# Pause/resume validation

## Central control

SimulationClock is the only pause owner. Its elapsed simulation value reads the existing PatientSimulation.elapsed (no duplicate simulation timer). Wall elapsed is measured independently; deltas clamp to 0.1 s. Paused, hidden or loading-held frames deliver zero simulation delta. Resume resets the last wall sample, preventing accumulated-time jumps. Idempotent pause/resume do not reset workflow. visibilitychange resets the wall baseline.

The animation loop gates simulation, scenario selection, emergency state/UI, scanner, anatomy overlay, arms, sensor, indicators, mixers, monitor canvases, waveforms, trends and timeline. OrbitControls, raycasts, measurement clicks, renderer and FPS telemetry remain outside the gate. Asynchronous PatientRoster commits wait while paused; network loading itself need not stop. Exterior automatic camera movement is gated; pause marks camera as user-controlled so resume does not snap it. Existing interior orbit bounds retained. CSS emergency pulsing pauses; a cinematic fade is hidden only during inspection so a frozen transition blackout does not block the scene (its time remains frozen).

Sticky button and Space use the same clock. Repeated key events/modifiers and editable controls/buttons/links/summaries are excluded. Editing an input and pressing Space did not toggle pause. Focus-visible style and aria-pressed are provided. No new independent camera mode or camera reset on resume.

## Actual Chrome stage matrix

| State | Actual stage | State frozen | Camera drag/zoom | Measurement rows | Resume delta (s) |
|---|---|---|---|---:|---:|
| exterior | PHASE_1_EXTERIOR | PASS | PASS | 19 | 0.24 |
| transition | PHASE_TRANSITION | PASS | PASS | 19 | 0.24 |
| monitoring | PATIENT_DATA_INITIALISATION | PASS | PASS | 19 | 0.17 |
| scanner-prep | SCANNER_POWER_ON | PASS | PASS | 19 | 0.25 |
| scanning | SCANNING | PASS | PASS | 19 | 0.26 |
| assessment | DATA_SYNCHRONISATION | PASS | PASS | 19 | 0.25 |
| equipment | EQUIPMENT_ACTIVATION | PASS | PASS | 19 | 0.18 |
| arms | ROBOTIC_ARM_ACTIVITY | PASS | PASS | 19 | 0.26 |
| paramedic | PARAMEDIC_CHECK | PASS | PASS | 19 | 0.18 |
| recovery | RECOVERY_DEMONSTRATION | PASS | PASS | 19 | 0.26 |
| reset | RESET | PASS | PASS | 19 | 0.25 |
| emergency | PATIENT_DATA_INITIALISATION | PASS | PASS | 19 | 0.25 |
| emergency-arrival | ROBOTIC_ARM_ACTIVITY | PASS | PASS | 19 | 0.26 |

Each sampled state compared elapsed time, stage/progress/cycle, profile/character, scanner position and QA, arm angles, mixer times/head quaternion, patient/cot matrices, vitals/monitor values, emergency/route, sensor, workflow history, waveform/trend canvas data and trend count over 650 ms plus mouse inspection. Then resumed for ~250 ms and verified bounded forward continuation. This is QA time-seeking, not 13 full real-time cycles. Emergency-arrival record was QA seeded to exercise its frozen arrival state; ordinary route-arrival behavior is also covered by the existing emergency unit test.

| Scenario | Character | Pause + synchronization |
|---|---|---|
| road | Daniel | PASS |
| cardiac | Carlos | PASS |
| respiratory | Marcus | PASS |
| fall | Margaret | PASS |
| unconscious | Priya | PASS |
| allergy | Imani | PASS |
| fever | Kenji | PASS |
| stroke | MeiLin | PASS |

Four actual mouse clicks while paused passed: First aid cabinet, Illustrative blood line, Patient monitor, Compact patient scanner. Their expected popup opened without advancing time. These four were tested during scanning; not every device at every workflow stage. Spatial measurements returned 19 rows in all matrix states. Rendering continued; paused benchmark measured 42.42 FPS.

Eight separate boundary checks (cycles 0, 1, 3, 4, 5, 7, 8, 10) paused just before the boundary, verified no cycle advance, resumed, and verified exactly the next cycle with patient load completion. Before-emergency pause prevented the trigger; resumed trigger retained its original start timestamp. Visibility gate passed using a synthetic document.hidden override and visibilitychange event; actual OS tab sleep/resume was not driven.

Natural full cycle: PASS — all 15 ordered workflow stages visited once in cycle 0, then cycle 1, with pauses in scanning, paramedic check and recovery. Wall duration 57.91 seconds.

## Automated tests

npm test: 8/8 passed (five existing scheduler/scenario/simulation tests plus three clock tests). Clock tests cover wall/simulation separation, clamping, loading hold/hidden state, repeated calls, freeze, bounded resume, stable patient/emergency and no repeated history insertion. Existing scheduler logic remains byte-identical: N,N,E,N,N,N,E. No test removed or weakened.

Zero page errors in successful matrix, edge and benchmark runs. One initial Chrome launch timed out waiting for ready; a fresh diagnostic launch reported ready with no JS errors and rerun passed. No claim of exhaustive long-duration leak testing, every popup in every stage, or RTX validation. The older legacy browser.mjs was inspected but not rerun: it uses obsolete recovery-stage names, broad expensive vertex raycasts and shared evidence paths. Focused new scripts avoid those test-harness limitations.
