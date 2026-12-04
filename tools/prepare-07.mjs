import fs from 'node:fs';
// Prepare only; execute after the baseline Chrome run finishes.
fs.writeFileSync('tools/07-clock-source.txt',`export class SimulationClock {
 constructor(simulation){this.simulation=simulation;this.paused=false;this.last=null;this.realElapsed=0;this.onChange=()=>{};}
 tick(now,{hidden=false,held=false}={}){if(this.last===null){this.last=now;return 0;}const raw=Math.max(0,(now-this.last)/1000);this.last=now;this.realElapsed+=raw;return this.paused||hidden||held?0:Math.min(raw,.1);}
 pause(){if(this.paused)return false;this.paused=true;this.onChange(true);return true;}
 resume(){if(!this.paused)return false;this.paused=false;this.last=null;this.onChange(false);return true;}
 toggle(){return this.paused?this.resume():this.pause();}
 suspend(){this.last=null;}
 snapshot(){const s=this.simulation;return{paused:this.paused,realElapsed:this.realElapsed,simulationElapsed:s.elapsed,stage:s.stage,cycle:s.cycle,scenario:s.profile.key,emergency:s.response.snapshot()};}
}
`);
