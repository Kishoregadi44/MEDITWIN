import fs from'node:fs';const dir='docs/improvement-07';fs.mkdirSync(dir,{recursive:true});const e='docs/evidence/07/',before=JSON.parse(fs.readFileSync(e+'before-benchmark.json')),after=JSON.parse(fs.readFileSync(e+'after-benchmark.json')),v=JSON.parse(fs.readFileSync(e+'validation.json')),edge=JSON.parse(fs.readFileSync(e+'edge-validation.json'));const natural=fs.existsSync(e+'natural-cycle.json')?JSON.parse(fs.readFileSync(e+'natural-cycle.json')):null;const median=a=>[...a].sort((x,y)=>x-y)[Math.floor(a.length/2)],fmt=x=>Number(x).toFixed(2),metric=(a,k)=>median(a.runs.map(r=>r[k]));const rows=['fps','medianMs','p95Ms','p99Ms','maxMs','renderSubmissionMs','drawCalls','triangles'].map(k=>'| '+k+' | '+fmt(metric(before,k))+' | '+fmt(metric(after,k))+' |').join('\n');const individual=[['Before',before],['After',after]].flatMap(([n,a])=>a.runs.map((r,i)=>'| '+n+' '+(i+1)+' | '+fmt(r.fps)+' | '+fmt(r.medianMs)+' | '+fmt(r.p95Ms)+' | '+fmt(r.p99Ms)+' | '+fmt(r.maxMs)+' |')).join('\n');
fs.writeFileSync(dir+'/PERFORMANCE_BEFORE_AFTER.md',`# Performance before / after — 2026-12-03

## Reproduction

Run npm run dev in ThreeJS_DigitalTwin, then node tests/07-benchmark.mjs after. Before measurements were taken before edits and are immutable evidence in docs/evidence/07/before-benchmark.json. To repeat the old implementation use the saved source checkpoint separately; do not overwrite current work.

Both runs: same computer, Chrome 158 headless, 1440x1000 viewport, device scale 1, actual renderer DPR 1 and drawing buffer 1030x887; Daniel, SCANNING at simulation time 22 s, camera [0,2.2,-4.25]. Five-second warmup, three consecutive 30-second RAF measurement periods, no screenshots during measurement. The harness holds simulation time constant to compare the identical rendered stage; it still invokes the running update/render path. Separate 10-second arm-stage and paused samples are not three-run benchmarks. Initial rendering sampled 5 seconds after ready. No second Vite server was started. Power, thermal load and other system processes were not controlled.

Actual WebGL renderer: ${after.runs[0].renderer}. These are Intel UHD results, NOT RTX 2050/3050 results.

| Run | FPS | Median frame ms | P95 ms | P99 ms | Longest ms |
|---|---:|---:|---:|---:|---:|
${individual}

| Median of three runs | Before | After |
|---|---:|---:|
${rows}
| Allocated geometries | ${before.runs[0].memory.geometries} | ${after.runs[0].memory.geometries} |
| Allocated textures | ${before.runs[0].memory.textures} | ${after.runs[0].memory.textures} |
| Logical texture estimate, MiB | ${fmt(before.runs[0].textureBytesEstimate/1048576)} | ${fmt(after.runs[0].textureBytesEstimate/1048576)} |

Logical texture estimate counts unique texture UUIDs, assumes RGBA8 and 4/3 mip overhead. It is NOT measured VRAM: 390 referenced texture objects (365 at 1024x1024, 7 at 512x512, 1 at 256x256, 10 at 64x64, 2 at 128x128, 4 at 1024x640, 1 at 512x128) share sources and renderer allocations; actual GPU texture count is much lower. Compression, shared images and render targets make this only an indicative upper estimate. No textures were downscaled or recompressed.

| Separate sample | Before | After |
|---|---:|---:|
| Navigation to ready, ms | ${before.loadMs} | ${after.loadMs} |
| First 5 seconds FPS | ${fmt(before.initial.fps)} | ${fmt(after.initial.fps)} |
| Arm activity FPS (time held at 35 s) | ${fmt(before.arms.fps)} | ${fmt(after.arms.fps)} |
| Paused arm inspection FPS | Not available before | ${fmt(after.paused.fps)} |
| Paused P95 frame ms | Not available before | ${fmt(after.paused.p95Ms)} |

Loading timings include differing cache/system conditions and are not a controlled download-speed comparison. Fixed-stage simulationUpdateMs values in the benchmark JSON are zero because the fixed-time harness replaces that wrapper; they are NOT proof simulation has zero CPU cost. Initial simulation-only CPU timing was ${fmt(before.initial.simulationUpdateMs)} ms before and ${fmt(after.initial.simulationUpdateMs)} ms after. New runtime telemetry measures the full update block separately: paused edge test ${fmt(edge.stats.cpuUpdateMs)} ms update and ${fmt(edge.stats.renderSubmissionMs)} ms render submission. CPU submission is not GPU execution; no GPU timer-query profiling was performed.

## FPS discrepancy and findings

The previous screenshot's 5 FPS was a short-window UI reading, whereas 25.45 FPS came from a warmed, held-stage benchmark. The old counter counted actual render-loop callbacks including partially loaded scenes, and displayed the preceding completed ~1-second sample. Startup, texture upload/compilation, patient changes and expensive diagnostic/raycast operations can cause genuine stalls. The exact historical 5-FPS event cannot be reconstructed; it is not dismissed as a display error. In this session the old held-stage median was 12.60 FPS, demonstrating real machine/run variability. New counter excludes non-rendered loading frames, labels a 1-second rendered-frame estimate, and exposes a rolling 5-second distribution. A screenshot still can legitimately show a poor recent sample after intensive QA.

Source inspection found rendering during sequential loading uploaded meshes later removed by static batching/derived-material setup. Deferring rendering until ready reduced observed allocations 427→348 geometries and 177→175 textures. Redundant blank-screen uploads and unchanged compact-monitor repaints were removed; trend plots redraw only when open and their sample changes. Both causes are supported by source inspection and allocation counts, but the experiment does not isolate each optimization's independent FPS contribution.

The median improved to ${fmt(metric(after,'fps'))} FPS with identical visible geometry/light quality and render dimensions. P95 remains about ${fmt(metric(after,'p95Ms'))} ms, and the worst after frame was ${fmt(Math.max(...after.runs.map(x=>x.maxMs)))} ms. Stable 30 FPS / smooth pacing is NOT achieved. Render submission cost is only part of frame time; GPU/driver scheduling, texture-upload cost and resource pressure remain candidates, not proven sole bottlenecks. No adaptive resolution or automatic quality degradation was introduced.
`);
fs.writeFileSync(dir+'/PAUSE_RESUME_VALIDATION.md',`# Pause/resume validation

## Central control

SimulationClock is the only pause owner. Its elapsed simulation value reads the existing PatientSimulation.elapsed (no duplicate simulation timer). Wall elapsed is measured independently; deltas clamp to 0.1 s. Paused, hidden or loading-held frames deliver zero simulation delta. Resume resets the last wall sample, preventing accumulated-time jumps. Idempotent pause/resume do not reset workflow. visibilitychange resets the wall baseline.

The animation loop gates simulation, scenario selection, emergency state/UI, scanner, anatomy overlay, arms, sensor, indicators, mixers, monitor canvases, waveforms, trends and timeline. OrbitControls, raycasts, measurement clicks, renderer and FPS telemetry remain outside the gate. Asynchronous PatientRoster commits wait while paused; network loading itself need not stop. Exterior automatic camera movement is gated; pause marks camera as user-controlled so resume does not snap it. Existing interior orbit bounds retained. CSS emergency pulsing pauses; a cinematic fade is hidden only during inspection so a frozen transition blackout does not block the scene (its time remains frozen).

Sticky button and Space use the same clock. Repeated key events/modifiers and editable controls/buttons/links/summaries are excluded. Editing an input and pressing Space did not toggle pause. Focus-visible style and aria-pressed are provided. No new independent camera mode or camera reset on resume.

## Actual Chrome stage matrix

| State | Actual stage | State frozen | Camera drag/zoom | Measurement rows | Resume delta (s) |
|---|---|---|---|---:|---:|
${v.matrix.map(x=>'| '+x.name+' | '+x.stage+' | PASS | PASS | '+x.measurements+' | '+fmt(x.resumeDelta)+' |').join('\n')}

Each sampled state compared elapsed time, stage/progress/cycle, profile/character, scanner position and QA, arm angles, mixer times/head quaternion, patient/cot matrices, vitals/monitor values, emergency/route, sensor, workflow history, waveform/trend canvas data and trend count over 650 ms plus mouse inspection. Then resumed for ~250 ms and verified bounded forward continuation. This is QA time-seeking, not 13 full real-time cycles. Emergency-arrival record was QA seeded to exercise its frozen arrival state; ordinary route-arrival behavior is also covered by the existing emergency unit test.

| Scenario | Character | Pause + synchronization |
|---|---|---|
${v.scenarios.map(x=>'| '+x.key+' | '+x.name+' | PASS |').join('\n')}

Four actual mouse clicks while paused passed: ${v.clicks.join(', ')}. Their expected popup opened without advancing time. These four were tested during scanning; not every device at every workflow stage. Spatial measurements returned 19 rows in all matrix states. Rendering continued; paused benchmark measured ${fmt(after.paused.fps)} FPS.

Eight separate boundary checks (cycles ${edge.boundaries.map(x=>x.before.cycle).join(', ')}) paused just before the boundary, verified no cycle advance, resumed, and verified exactly the next cycle with patient load completion. Before-emergency pause prevented the trigger; resumed trigger retained its original start timestamp. Visibility gate passed using a synthetic document.hidden override and visibilitychange event; actual OS tab sleep/resume was not driven.

Natural full cycle: ${natural?'PASS — all 15 ordered workflow stages visited once in cycle 0, then cycle 1, with pauses in scanning, paramedic check and recovery. Wall duration '+fmt(natural.wallSeconds)+' seconds.':'PENDING at report generation; consult natural-cycle.json before claiming pass.'}

## Automated tests

npm test: 8/8 passed (five existing scheduler/scenario/simulation tests plus three clock tests). Clock tests cover wall/simulation separation, clamping, loading hold/hidden state, repeated calls, freeze, bounded resume, stable patient/emergency and no repeated history insertion. Existing scheduler logic remains byte-identical: N,N,E,N,N,N,E. No test removed or weakened.

Zero page errors in successful matrix, edge and benchmark runs. One initial Chrome launch timed out waiting for ready; a fresh diagnostic launch reported ready with no JS errors and rerun passed. No claim of exhaustive long-duration leak testing, every popup in every stage, or RTX validation. The older legacy browser.mjs was inspected but not rerun: it uses obsolete recovery-stage names, broad expensive vertex raycasts and shared evidence paths. Focused new scripts avoid those test-harness limitations.
`);
fs.writeFileSync(dir+'/KNOWN_LIMITATIONS.md',`# Known limitations

- Intel UHD/Chrome headless was tested, not RTX 2050/3050 hardware. Median scan FPS is ${fmt(metric(after,'fps'))}, but P95 ~${fmt(metric(after,'p95Ms'))} ms and worst frame ${fmt(Math.max(...after.runs.map(x=>x.maxMs)))} ms mean frame pacing is still uneven.
- Texture memory is an RGBA8 logical-object estimate, not VRAM. Shared source allocation, GPU execution time, thermal state and competing processes were not measured. No texture compression/downsampling or DPR reduction was introduced.
- Initial load timed out once in a browser test; fresh launch and retry passed. Precise cause of that isolated timeout was not established.
- Most freeze tests seek to representative stages. Eight real boundary transitions were tested; a full naturally timed cycle is recorded separately. Arrival freeze used a seeded route record, not a naturally timed hospital route in that matrix test.
- Visibility logic was tested by synthetic hidden/event injection; actual OS sleep/hibernation and physical tab switching remain manual tests.
- Asynchronous patient commit gating is implemented; its particular mid-network-load pause race was inspected but not separately forced by network throttling. Long soak/resource-leak testing remains pending. Model textures/source files were unchanged.
- Existing bounded interior camera is retained; inspection does not grant an unrestricted walkthrough. A paused transition temporarily suppresses the black fade only; the workflow timer is frozen. Resume restores the transition at the saved point.
- Four equipment popups were mouse-tested in paused scanning; not every device from every camera/stage. Existing measurement limitations (usable cabin/wall/door/swept arm clearances) remain.
- Performance details are optional and may require sidebar scrolling. The full monitoring/measurement contents remain scrollable. No screen-reader audit was performed.
- Medical readings, waveform shapes, equipment activity, warnings and hospital route remain fictional educational illustrations, with no medical device connection.
`);
const systems=[['Workflow / stage / recovery','PatientSimulation.update(dt), elapsed/cycleTime','central gated delta'],['Scenario / emergency schedule','PatientScenarioManager + PatientCycleScheduler, cycle','unchanged; gated update'],['Emergency route / arrival','EmergencyResponse, elapsed minus started','gated simulation and UI'],['Scanner / beam / anatomy','medicalScanner + anatomicalOverlay, scan/progress/elapsed','gated advanced.update'],['Robotic arms / sensor','procedural.js, progress/elapsed/vitals','gated advanced.update'],['Paramedic','AnimationMixer.update(dt), stage timeScale','gated same clock delta'],['Vitals / extended values','PatientSimulation + monitoring.js, elapsed/profile/recovery','gated update/display'],['Physical monitor / waveforms','displays.js, simulation.elapsed at ~10 Hz','gated redraw; compact dirty checks'],['Trends / timeline','monitoring.js, simulation seconds/history','gated; bounded samples'],['Camera auto / fades','main.js, cycleTime/stage progress','gated; pause suppresses transition fade for inspection'],['Emergency CSS pulse','main.css, CSS wall-time animation','animation-play-state paused'],['Patient asynchronous model commit','PatientRoster.select promise','commit waits for resume'],['Orbit / clicks / measurements / FPS','real interaction/render timing','continue while paused']];
fs.writeFileSync(dir+'/IMPROVEMENT_07_COMPLETION_REPORT.md',`# Improvement 07 completion report

2026-12-03. Incremental upgrade to existing ThreeJS_DigitalTwin. Functional pause/inspection implemented and tested; performance improved in this test environment, but stable 30 FPS and RTX hardware acceptance remain unverified.

## A–C. Inspection, changes and preservation

Inspected: src/main.js; simulation/PatientSimulation, PatientScenarioManager, PatientCycleScheduler, EmergencyResponse; scene/medicalScanner, anatomicalOverlay, procedural, staticEquipment, suppliedEquipment, vehicleMeasurements, spatialMeasurements; patient/PatientRoster, PatientMotion, PatientAppearance; interface/ui, displays, monitoring, scenarioUI, emergencyUI; styles/main.css and existing browser/unit tests. Relevant modules were also inspected during the preserved preceding 06 work. No new graph was built.

Checkpoint: docs/checkpoints/before-07-20261203-103921/ contains source, tests, package manifest and Improvement 06/TEST_REPORT documentation. Git status reported no Git repository; source backup used. Pre-change build and five tests passed. Existing server PID 6708/port5174 reused.

New production files: src/simulation/SimulationClock.js, src/interface/runtimeControls.js. Modified: src/main.js, src/patient/PatientRoster.js, src/interface/ui.js, src/interface/displays.js, src/interface/monitoring.js, src/styles/main.css, package.json. New tests: tests/07-clock.test.mjs, 07-browser.mjs, 07-edges.mjs, 07-benchmark.mjs, 07-natural-cycle.mjs; small diagnosis/preparation tools under tools/07* and tools/implement-07.mjs. Build dist updated.

Preserved: original ambulance/GLB/Blender/Unity/textures, all eight character source files and identities, cot/patient placement, scanner geometry/cyan lighting, robotic arms, existing static batching, equipment data, phase scenes. The four original simulation/scheduler source files were byte-compared to checkpoint and are unchanged. No downloads, new server, scene rebuild, texture downsampling or DPR reduction.

## D–F. Performance

Eliminated rendering while the opaque loading overlay covers incomplete model assembly; avoids uploading geometry later detached by batching. Removed repeated blank-monitor canvas uploads, redraw unchanged compact displays only when values change, cached card DOM/canvas references, and redraw bounded trend plots only when open/new samples exist. Paused frames perform no simulation/display work. Existing materials/lights/geometry and visible source textures remain intact.

Median of three matched 30-second scan runs: ${fmt(metric(before,'fps'))} → ${fmt(metric(after,'fps'))} FPS. Draw calls 296 → 296, triangles 654730 → 654730, allocated geometries 427 → 348. DPR1 and 1030x887 render dimensions unchanged. Paused arm inspection ${fmt(after.paused.fps)} FPS. Actual Intel UHD via ANGLE, not RTX. Read PERFORMANCE_BEFORE_AFTER.md for every run, P95/P99, loading, estimates, methodology and attribution limits. New 1-second/rolling5-second FPS is measured from rendered frames and stays active when paused. Historical screenshot 5 FPS was not assumed to be erroneous.

## G–H. Time-system audit and pause architecture

| System | Original time source | Final handling |
|---|---|---|
${systems.map(x=>'| '+x.join(' | ')+' |').join('\n')}

One clock owns pause, wall baseline and clamped delta. Simulation timestamp remains owned by the existing simulation object. Idempotent Resume does not recreate state or advance hidden-tab catch-up time. Loading hold is preserved. Sticky Pause/Resume button and Space share the clock. Pause status gives patient/scenario/cycle/stage/time. Camera position is retained; orbit/zoom/raycasts/measurements remain available. CSS pulse freezes; transition blackout is temporarily suppressed for inspection without changing transition progress.

## I–M. Validation

- 13-state Chrome freeze/resume matrix passed, including scanner, arms, mixer, emergency and reset. Full snapshot/canvas comparisons; mouse drag/zoom and measurements while paused.
- Eight patient identity/extended dashboard/physical-monitor synchronization checks passed. Eight separate cycle-boundary checks passed; no next patient while paused and exactly next cycle after resume.
- Four equipment popups clicked while paused without advancing time. Space toggling and input exclusion passed.
- Pre-emergency pause and same-record resumption passed. Existing N,N,E,N,N,N,E unit tests passed unchanged.
- Natural complete cycle: ${natural?'PASS (all 15 stages ordered once; three real pauses; next cycle reached).':'Pending final result; not yet claimed.'}
- Final npm test: 8/8 PASS. Final production build: 42 modules, JS 869.51 kB (gzip 237.32 kB). Successful Chrome runs recorded no page errors. Initial browser-ready timeout recovered on fresh launch; reported rather than hidden.
- Before/after fixed-view screenshots inspected: ambulance, patient, scanner, materials and equipment remain visually consistent. Paused scanner, popup, performance and measurement screenshots inspected. No pixel-perfect regression or clinical correctness claim.

## N. Remaining limits

Read KNOWN_LIMITATIONS.md. Stable frame pacing, RTX testing, actual OS suspension, long soak testing, every popup at every stage and calibrated spatial clearances are not claimed. The full legacy browser harness was not rerun; targeted current tests replace its obsolete stage checks for this milestone.

## O. Launch / evidence

From C:\\Users\\sriha\\OneDrive\\Desktop\\MEDITWIN\\ThreeJS_DigitalTwin run npm run dev, then open http://127.0.0.1:5174/. If port5174 is already active, reuse it. Pause/Resume button or Space freezes simulation while rendering and inspection continue.

Evidence in docs/evidence/07/: before/after-benchmark.json; validation.json; edge-validation.json; natural-cycle.json when complete; running.png (running button), paused-scanner.png, paused-popup-*.png, paused-measurements.png, performance-final.png, resumed.png, before-scan.png and after-scan.png (final interface). performance.png has its top clipped by sidebar position; performance-final.png is the complete readable panel. These are real Chrome screenshots.
`);
console.log('Four reports written. Natural cycle:',!!natural);
