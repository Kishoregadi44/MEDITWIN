export const STAGES=[['PHASE_1_EXTERIOR',2],['EXTERIOR_PRESENTATION',5],['PHASE_TRANSITION',3],['PHASE_2_INTERIOR',2],['PATIENT_ALREADY_POSITIONED',2],['PATIENT_DATA_INITIALISATION',2],['SCANNER_POWER_ON',2],['SCANNING',8],['SCAN_COMPLETE',2],['DATA_SYNCHRONISATION',2],['EQUIPMENT_ACTIVATION',3],['ROBOTIC_ARM_ACTIVITY',7],['PARAMEDIC_CHECK',5],['RECOVERY_DEMONSTRATION',8],['RESET',3]];
export const DURATION=STAGES.reduce((n,s)=>n+s[1],0);
export class PatientSimulation {
 constructor(){this.elapsed=0;this.cycle=0;this.history=[];this.update(0);}
 update(dt){this.elapsed+=Math.max(0,Math.min(dt,.1));this.cycle=Math.floor(this.elapsed/DURATION);let t=this.elapsed%DURATION;this.cycleTime=t;let index=0;while(t>=STAGES[index][1]&&index<STAGES.length-1){t-=STAGES[index++][1];}this.index=index;this.stage=STAGES[index][0];this.progress=t/STAGES[index][1];this.stageTime=t;
 if(this.history.at(-1)?.stage!==this.stage)this.history.push({stage:this.stage,cycle:this.cycle,time:this.elapsed});if(this.history.length>100)this.history.shift();
 const emergency=this.stage==='EQUIPMENT_ACTIVATION'?Math.sin(Math.PI*this.progress):this.stage==='ROBOTIC_ARM_ACTIVITY'||this.stage==='PARAMEDIC_CHECK'?0.25:this.stage==='RECOVERY_DEMONSTRATION'?.25*(1-this.progress):0;
 const e=this.elapsed;this.dataVisible=index>=5&&index<14;this.interior=index>=3&&index<14;this.vitals=this.dataVisible?{hr:Math.round(77+44*emergency+2*Math.sin(e*.6)),spo2:Math.round(98-10*emergency+.4*Math.sin(e*.3)),systolic:Math.round(120-29*emergency+3*Math.sin(e*.37)),diastolic:Math.round(79-20*emergency+2*Math.sin(e*.31)),rr:Math.round(16+13*emergency+Math.sin(e*.4)),temperature:+(36.8+.7*emergency+.12*Math.sin(e*.17)).toFixed(1)}:null;
 this.alert=!!this.vitals&&(this.vitals.spo2<93||this.vitals.hr>110);this.scan=index<7?0:index===7?this.progress:index<14?1:0;this.active=index>=10&&index<14;return this;
 }
 snapshot(){return {stage:this.stage,index:this.index,progress:this.progress,cycle:this.cycle,elapsed:this.elapsed,scan:this.scan,alert:this.alert,active:this.active,dataVisible:this.dataVisible,interior:this.interior,vitals:this.vitals?{...this.vitals}:null};}
}

