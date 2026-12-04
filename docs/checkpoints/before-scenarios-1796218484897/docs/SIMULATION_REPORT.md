# Simulation architecture and limitations

## Data and state

One `PatientSimulation` instance owns time, cycle, stage, scan progress, alert state and five synthetic vital categories. No monitor creates its own vital generator. HTML readouts, the physical monitor and anatomical screen consume the same snapshot. Smooth deterministic signals produce an illustrative deterioration and recovery. All displayed data is labeled SIMULATED.

The automatic sequence is IDLE → PATIENT_ENTRY → PATIENT_POSITIONING → PATIENT_READY → SCANNING → SCAN_COMPLETE → DATA_SYNCHRONISATION → EQUIPMENT_ACTIVATION → MEDICAL_MONITORING → ROBOTIC_ARM_ACTIVITY → PARAMEDIC_CHECK → RECOVERY_DEMO → RESET. It repeats without a start/control button. Input selection never changes this state machine.

## Models and motion

The original ambulance is transformed as one unit into the verified room frame using its actual interior mesh. Each exported group retains its original glTF root transforms. One patient, one paramedic, one stationary cot and eight equipment categories are reused. Accessories/mounts are separate source groups, not extra devices.

Patient movement is newly authored procedural motion, not a supplied walking animation. The 56-bone skin is retained. A short entrance walk, turning/reclining transform and reset dissolve are implemented. The final resting pose matches the existing export. **Transfer clearance is not accepted:** the fixed tall cot footboard remains an obstacle; the prototype has visible transfer intersections. An authored full-body transfer with suitable contact/clearance, or an explicitly approved loading-access arrangement, is needed to meet that requirement. The cot is never moved to conceal this limitation.

The scanner's bridge sweeps along two ceiling rails after positioning; an illustrative light strip shows the sweep. Progress and completion update both the interface and anatomy display. The anatomy screen draws a body outline, heart, lungs and simple skeleton; it is not a clinical scan.

Two small procedural robotic arms each have shoulder, elbow and wrist pivots, links and grippers. Joint rotations use a smooth envelope and return to rest. They remain above the resting patient's bounds and do not manipulate the patient. This is not a physics-based or clinically certified robotics model.

The existing paramedic clip provides a limited head check through AnimationMixer during PARAMEDIC_CHECK. No full-body walking or elaborate gesture is claimed.

Seven small status lights visualize device activity; the main monitor provides live readings. The ceiling sensor pulses with the shared respiratory signal. No real hardware is connected, no electrical shock is simulated, and no treatment recommendation is provided.

## Interaction and camera

Raycaster resolves visible mesh hits to reusable information records: name, purpose, function, automatic behavior and data source. Drag detection distinguishes orbiting from clicking. Escape and empty-space clicks dismiss the single panel. Hidden/occluded devices require an exposed view; the picker does not select through walls or people.

OrbitControls has bounded rear/interior azimuth, pitch and zoom, with additional camera-position limits. The default camera first frames the rear entry and then approaches the interior. A deliberate drag or zoom takes over framing. Selecting a model does not move the camera.

## Preservation and performance

All edits are under ThreeJS_DigitalTwin. No Unity scene/script/material, Blender master or original source GLB is overwritten. Texture-only browser derivatives cap dimensions at 1024 pixels. Node dependencies are local and locked. Rendering caps device pixel ratio at 1.5, uses no post-processing and reuses display textures, meshes and animation controllers. The simulation pauses time advancement during very long frame gaps rather than jumping across stages.

Remaining limitations include the unaccepted patient transfer, basic indicator-only equipment activity, no comprehensive collision solver, no clinical validity, limited paramedic animation, and no long-duration multi-hour memory or target-GPU certification. Exact executed results are in TEST_REPORT.md and evidence/browser-results.json.
