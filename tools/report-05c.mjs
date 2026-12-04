import fs from 'node:fs';
import assert from 'node:assert/strict';
const d='docs/evidence/05C/',cp='docs/checkpoints/before-05C-20261203-015817/';
const s=JSON.parse(fs.readFileSync(d+'scenarios.json')),i=JSON.parse(fs.readFileSync(d+'interactions.json')),c=JSON.parse(fs.readFileSync(d+'clearance.json'));
const expected={road:'Daniel',cardiac:'Carlos',respiratory:'Marcus',fall:'Margaret',unconscious:'Priya',allergy:'Imani',fever:'Kenji',stroke:'MeiLin'};
assert.equal(s.results.length,8);assert.equal(s.errors.length,0);
for(const r of s.results){assert.equal(r.character.name,expected[r.profile.key]);assert.equal(r.scanCheck.character,r.character.name);assert.equal(r.scanCheck.scanner.beamVisible,true);assert.deepEqual(r.scanCheck.main,r.scanCheck.anatomy);assert.deepEqual(r.bed,s.results[0].bed);}
assert.equal(i.errors.length,0);assert.ok(i.actions.every(a=>a.name===a.selected&&a.continued));assert.equal(c.overlaps.length,0);
const simulationUnchanged=Object.fromEntries(['PatientSimulation','PatientScenarioManager','PatientCycleScheduler','EmergencyResponse'].map(n=>[n,fs.readFileSync('src/simulation/'+n+'.js').equals(fs.readFileSync(cp+'src/simulation/'+n+'.js'))]));assert.ok(Object.values(simulationUnchanged).every(Boolean));
const summary={scenarios:8,identities:Object.values(expected),sharedMonitorData:true,stationaryCot:true,clicks:i.actions,clearanceSamples:c.sampledTimes.length,simulationUnchanged,errors:s.errors.concat(i.errors),scope:'QA stage selection and recorded screenshots; not 12 naturally timed cycles'};fs.writeFileSync(d+'summary.json',JSON.stringify(summary,null,2));console.log(summary);
const report=`# Improvement 05C — final interior refinement

2026-12-03. Targeted changes to the existing application; no downloads or source-model edits. Functional checks pass. Performance and fine dressing quality remain partial.

## Checkpoint and changes

Checkpoint: \`${cp}\` (source, tests, package manifest).

Production files changed:
- \`src/scene/medicalScanner.js\`: electric cyan/turquoise LEDs and visible scan sheet/line; untone-mapped emission, restrained transparency. Reuses the two existing point lights at intensity 0.12 during scanning. No new lights, bloom, scanner geometry or animation changes. Cabin lighting stays unchanged, neutral/cool white. Actual Chrome images show cyan light on the patient/cot while the surrounding cabin stays white.
- \`src/scene/suppliedEquipment.js\`: existing blood bag/tubing group moved to X -0.76, bottom Y 1.91, Z -3.10, opposite the monitor beside the cot. Click target moved with it. Scale and existing illustrative/no-clinical-connection information preserved. Cabinet remains above the monitor at its previously verified wall position; unchanged.
- \`src/patient/PatientAppearance.js\`: lighter gauze, softer weave contrast, rounded alpha corners; narrower elbow patch and anatomically repositioned forehead strip. Screenshot review rejected an oversized intermediate patch and a hairline placement. Final strip lies on the forehead, above the eyes. Existing non-gory coloration retained. No new bruising decals; source skin materials and eight character GLBs preserved.
- \`src/scene/staticEquipment.js\` (new) and \`src/main.js\`: batch compatible opaque rigid equipment meshes by identical material/attribute layout, baking their transforms into runtime geometry. Vehicle, characters, cot and animated scanner/arms excluded. UVs/materials and root information panels retained. No GLB rewritten.

## Verified tests

- Production build PASS: 38 modules; JS 855.51 kB, gzip 231.50 kB. Final build rerun after dressing correction.
- Five existing unit tests PASS, including 2/3-normal-cycle scheduling, routing exclusion and repeated shared-vital simulation.
- Installed Chrome, headless, 1440x1000: all eight scenarios loaded their correct characters; character identity persisted into scan; active beam in all eight; main/anatomy readings matched. Cot world matrix identical across scenarios. Browser page errors: none. Scenarios were selected through the QA interface, not run as eight uninterrupted cycles.
- Cabinet, blood line, monitor and scanner were clicked from the normal camera. Each opened its expected information panel while simulation time continued. Mouse drag/scroll changed the camera. No final interaction page errors. One intermediate test was interrupted by Vite reloading an edited module; rerun passed.
- Nine scanner/arm time samples (18,20,22,24,25.9,33,35,37,39.9 s): no accessory/target bounding-box overlaps with patient, cot, paramedic, monitor, scanner or arms. This is sampled AABB checking, not exhaustive collision certification.
- Actual normal, oblique and eight scenario screenshots inspected. Final road/fall detail images inspected after dressing correction. Forehead attached to skin with 625/625 samples; forearm 609/625, knee 581/625, elbow 537/625. Fine elbow edge clipping remains; forehead remains small from the distant rear camera.
- All four simulation/scheduler/scenario/emergency source files are byte-identical to checkpoint. No simulation logic changed, so no new 12-cycle run was required or claimed. Unit scheduling checks passed.

## Cart

Original downloaded cart measured 0.7533 x 1.4569 x 0.9058 m. Eight candidate side/front/rear positions conflicted with cot, paramedic, door-access zone or front partition. Remains excluded; source file retained. No forced placement.

## Performance

Same protocol as saved 05B benchmark: Chrome headless, 1440x1000, DPR 1, fixed normal camera, scan time held at 22 s, 3 s warmup and 12 s animation-frame sampling.

| Metric | Historical 05B final | 05C measurement |
|---|---:|---:|
| Mean FPS | 25.01 | 24.81 |
| p95 frame time | 108.3 ms | 108.3 ms |
| Draw calls | 356 | 299 |
| Triangles | 654,592 | 655,393 |
| Geometries / textures | 413 / 177 | 433 / 177 |

Draw calls reduced 16%; no demonstrated FPS improvement. Runtime geometry batching creates additional geometry buffers and changes culling granularity. Texture count unchanged; existing throttled UI/display updates retained. Scanner fidelity and light count preserved. Measurement preceded only final dressing position/width corrections. This is not a hardware GPU benchmark; GPU/driver timing was not profiled. The 30+ FPS aim remains unmet.

## Evidence and limitations

\`docs/evidence/05C/\`: \`normal-interior.png\`, \`oblique.png\`, \`scanner-active.png\`, four \`popup-*.png\`, eight \`*-interior.png\` / \`*-overhead.png\`, final \`road-final-*.png\` / \`fall-final-*.png\`, and JSON results for scenarios, interactions, clearance, injuries, performance and assertions. The \`*-final-*\` trauma images supersede earlier scenario trauma detail images. Five \`tests/05c-*.mjs\` scripts capture these checks; two one-off \`tools/refine-05c*.mjs\` scripts recorded patch operations.

Some existing high white/paramedic highlights and stylized injury surfaces remain. No new skin/white-surface material changes were justified from the reviewed views; prior 05B settings preserved. Blood tubing remains thin and illustrative, without physical clinical connectivity. Not every equipment panel or every possible camera/door state was retested. Original ambulance, Blender, Unity and character assets remain untouched.

Open http://127.0.0.1:5174/ while the local server runs; otherwise run \`npm run dev\` in ThreeJS_DigitalTwin. No backend or API key required.
`;
fs.writeFileSync('docs/IMPROVEMENT_05C_REPORT.md',report);
const test='docs/TEST_REPORT.md';fs.writeFileSync(test,'# Latest validation: Improvement 05C — 2026-12-03\n\nBuild and 5/5 unit tests passed. Eight Chrome scenario checks, four equipment clicks, camera input and sampled accessory clearance passed. Cyan scanner and relocated blood line visually inspected. Cart deliberately excluded. Draw calls 356 → 299; measured 24.81 FPS, so performance target remains unmet. Fine elbow dressing edge clipping remains. Simulation source unchanged; no new 12-cycle run claimed. See [05C report](IMPROVEMENT_05C_REPORT.md) and evidence/05C/summary.json.\n\n---\n\n'+fs.readFileSync(test,'utf8'));
