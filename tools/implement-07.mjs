import fs from 'node:fs';
fs.copyFileSync('tools/07-clock-source.txt','src/simulation/SimulationClock.js');fs.copyFileSync('tools/07-runtime-source.txt','src/interface/runtimeControls.js');
let s=fs.readFileSync('src/main.js','utf8');s="import {SimulationClock} from './simulation/SimulationClock.js';\nimport {createRuntimeControls,createPerformancePanel} from './interface/runtimeControls.js';\n"+s;
s=s.replace('const simulation=new PatientSimulation();','const simulation=new PatientSimulation();const clock=new SimulationClock(simulation);const runtimeControls=createRuntimeControls(clock,simulation,()=>objects.get(\'Patient\')?.userData.character?.name||\'Loading patient\');const performancePanel=createPerformancePanel(renderer,scene);clock.onChange=()=>{cameraTouched=true;appearance?.setPaused(clock.paused);runtimeControls.refresh();};document.addEventListener(\'visibilitychange\',()=>clock.suspend());');
s=s.replace('window.__meditwin={measureInterior','window.__meditwin={clock,performancePanel,measureInterior');s=s.replace('snapshot:()=>({...simulation.snapshot(),','snapshot:()=>({...simulation.snapshot(),clock:clock.snapshot(),mixerTimes:mixers.map(m=>m.mixer.time),');
const a=s.indexOf('renderer.setAnimationLoop('),b=s.indexOf("renderer.domElement.addEventListener('webglcontextlost'",a);
s=s.slice(0,a)+`// Rendering/interaction remain live; one central gate owns all simulation-dependent updates.
renderer.setAnimationLoop(now=>{
 const dt=clock.tick(now,{hidden:document.hidden,held:!ready||appearance?.pending});
 const updateStart=performance.now();
 if(ready){
  if(!clock.paused&&!document.hidden){
   simulation.update(dt);appearance.update(simulation.profile);
   const transition=simulation.stage==='PHASE_TRANSITION',reset=simulation.stage==='RESET';
   const inside=simulation.interior||(transition&&simulation.progress>=.5)||(reset&&simulation.progress<.5);
   setView(inside);fade.style.opacity=transition||reset?String(Math.sin(Math.PI*simulation.progress)**2):'0';
   exterior.visible=!inside;scene.environmentIntensity=inside?.70:1;exterior.userData.sun.intensity=inside?.25:2;scene.background.setHex(inside?0x142c37:0xb9d7e8);
   if(!inside&&!cameraTouched&&simulation.index<2){const a=.785+(simulation.cycleTime/7)*1.55;camera.position.set(exteriorTarget.x+9.9*Math.sin(a),exteriorTarget.y+3.4,exteriorTarget.z+9.9*Math.cos(a));}
   advanced.update(simulation);for(const m of mixers){m.mixer.timeScale=simulation.stage==='PARAMEDIC_CHECK'?1:0;m.mixer.update(dt);}
   indicators.forEach(l=>{l.visible=simulation.dataVisible;const used=simulation.active&&simulation.profile.equipment.includes(l.userData.device);l.material.color.setHex(used?(simulation.alert?0xffb65a:0x36e4bd):0x365463);});
   emergencyUI.update(simulation);
   if(now-lastUI>100||uiStage!==simulation.stage||uiCycle!==simulation.cycle){
    uiStage=simulation.stage;uiCycle=simulation.cycle;
    for(const d of [mainDisplay,anatomy,...compactDisplays.map(x=>x.display)]){if(!simulation.dataVisible&&!d.blanked){d.ctx.fillStyle='#06151c';d.ctx.fillRect(0,0,1024,640);d.texture.needsUpdate=true;d.values=null;d.monitorValues=null;d.blanked=true;d.drawKey=null;}}
    if(simulation.dataVisible){for(const d of [mainDisplay,anatomy,...compactDisplays.map(x=>x.display)])d.blanked=false;drawVitals(mainDisplay,simulation);drawAnatomy(anatomy,simulation);compactDisplays.forEach(x=>drawCompact(x.display,simulation,x.kind));}
    ui.update(simulation,fps);scenarioUI.update(simulation,measurements,ui,objects.get('Patient'));runtimeControls.refresh();lastUI=now;
   }
  }
  controls.update();if(viewMode){camera.position.x=T.MathUtils.clamp(camera.position.x,-.35,.35);camera.position.y=T.MathUtils.clamp(camera.position.y,1.50,2.36);camera.position.z=T.MathUtils.clamp(camera.position.z,-6.4,-3.75);camera.lookAt(controls.target);}
  const updateMs=performance.now()-updateStart,renderStart=performance.now();renderer.render(scene,camera);performancePanel.frame(now,updateMs,performance.now()-renderStart);fps=performancePanel.stats.currentFPS||0;
 }
});
`+s.slice(b);fs.writeFileSync('src/main.js',s);
s=fs.readFileSync('src/patient/PatientRoster.js','utf8').replace("async select(profile)","setPaused(value){this.paused=value;if(!value&&this.releaseCommit){this.releaseCommit();this.releaseCommit=null;}}\n async select(profile)");s=s.replace("model=g.scene;model.name", "model=g.scene;if(this.paused)await new Promise(resolve=>this.releaseCommit=resolve);model.name");fs.writeFileSync('src/patient/PatientRoster.js',s);
s=fs.readFileSync('src/interface/ui.js','utf8').replace("document.querySelector('#fps').textContent=Math.round(fps)+' FPS';",'');fs.writeFileSync('src/interface/ui.js',s);
s=fs.readFileSync('src/interface/displays.js','utf8').replace("export function drawCompact(d,s,kind){const c=d.ctx;","export function drawCompact(d,s,kind){const key=kind==='BP'?s.vitals.systolic+'/'+s.vitals.diastolic:String(s.vitals.spo2);d.values={...s.vitals};if(d.drawKey===key)return;d.drawKey=key;const c=d.ctx;");fs.writeFileSync('src/interface/displays.js',s);
s=fs.readFileSync('src/interface/monitoring.js','utf8');s=s.replace("let cycle=-1,history=[],stamp=-1,stage='';", "let cycle=-1,history=[],stamp=-1,stage='',trendStamp=-1;const cells=new Map(vitalSpecs.map(([k])=>{const e=host.querySelector('[data-key=\"'+k+'\"]');return [k,{el:e,value:e.querySelector('strong'),trend:e.querySelector('.trend')}];}));const waveformContext=panels.querySelector('canvas').getContext('2d'),historyContext=panels.querySelector('.history-chart').getContext('2d');");s=s.replace("stage='';}if(!v)","stage='';trendStamp=-1;}if(!v)");s=s.replace("const el=host.querySelector('[data-key=\"'+k+'\"]');el.querySelector('strong').textContent=", "const {el,value,trend}=cells.get(k);value.textContent=");s=s.replace("el.querySelector('.trend').textContent=","trend.textContent=");s=s.replace("const c=panels.querySelector('canvas').getContext('2d');","const c=waveformContext;");s=s.replace("const h=panels.querySelector('.history-chart').getContext('2d');","if(panels.querySelector('details').open&&trendStamp!==stamp){trendStamp=stamp;const h=historyContext;");s=s.replace("if(stage!==s.stage){","}host.dataset.trendSamples=String(history.length);if(stage!==s.stage){");fs.writeFileSync('src/interface/monitoring.js',s);
fs.appendFileSync('src/styles/main.css',`\n#simulation-controls{position:sticky;top:-18px;z-index:6;background:#0b1b25;padding:10px 0;border-bottom:1px solid #31535d}#pause-simulation{width:100%;padding:11px;background:#13434c;color:#b6fff1;border:1px solid #40cdb9;border-radius:6px;font-weight:700;cursor:pointer}#pause-simulation:focus-visible{outline:3px solid #ffda91;outline-offset:2px}#pause-status{font-size:10px;line-height:1.6;color:#acd8d5;margin:7px 0}#simulation-controls small{font-size:9px;color:#8faeba}.simulation-paused #pause-status{color:#ffe2a6}.simulation-paused .emergency-card{animation-play-state:paused}.simulation-paused .progress i{transition:none}#performance-panel{margin-top:14px;border:1px solid #31535d;padding:10px;font-size:11px}#performance-panel pre{white-space:pre-wrap;font-size:11px;line-height:1.7;color:#a4efdb}#performance-panel small{color:#98b5c1;font-size:9px}\n`);
