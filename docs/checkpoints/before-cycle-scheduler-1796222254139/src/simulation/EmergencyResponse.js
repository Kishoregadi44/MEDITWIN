// Explicit demonstration choices, not clinical triage criteria. Reuses PatientSimulation.alert.
export const EMERGENCY_RULES={
 road:{required:true,reason:'This fictional road-collision profile is configured for a priority observation and transport demonstration.'},
 cardiac:{required:true,reason:'This fictional chest-pain profile is configured for priority cardiac observation; no diagnosis is confirmed.'},
 respiratory:{onExistingAlert:true,reason:'The existing simulated-reading warning is active for this respiratory profile, which is configured for an emergency routing demonstration.'}
};
export const ROUTE={origin:'Simulated ambulance location · Demo district A',hospital:'MEDITWIN Demonstration Hospital — FICTIONAL',unitsPerMeter:.1,points:[[55,240],[115,240],[115,165],[245,165],[245,80],[330,80]],duration:18};
const segments=ROUTE.points.slice(1).map((p,i)=>Math.hypot(p[0]-ROUTE.points[i][0],p[1]-ROUTE.points[i][1]));
export const ROUTE_LENGTH=segments.reduce((a,b)=>a+b,0);
export function routePoint(progress){let d=Math.min(1,Math.max(0,progress))*ROUTE_LENGTH;for(let i=0;i<segments.length;i++){if(d<=segments[i]){const t=d/segments[i],a=ROUTE.points[i],b=ROUTE.points[i+1];return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];}d-=segments[i];}return [...ROUTE.points.at(-1)];}
export class EmergencyResponse {
 constructor(){this.cycle=-1;this.record=null;}
 update(s){if(this.cycle!==s.cycle){this.cycle=s.cycle;this.record=null;}if(!s.dataVisible||s.stage==='RESET'){this.record=null;return;}
 const rule=s.profile.emergency;
 if(!this.record&&rule&&(rule.required||(rule.onExistingAlert&&s.alert))){this.record={patientId:s.profile.id,scenario:s.profile.name,reason:rule.reason,started:s.elapsed,progress:0,overlay:true,status:'SIMULATED EMERGENCY',alertActive:true};}
 if(this.record){const e=s.elapsed-this.record.started;this.record.progress=Math.min(1,Math.max(0,e/ROUTE.duration));this.record.overlay=e<3.5&&s.stage!=='RECOVERY_DEMONSTRATION';this.record.alertActive=s.stage!=='RECOVERY_DEMONSTRATION';this.record.status=s.stage==='RECOVERY_DEMONSTRATION'?'RECOVERY DEMONSTRATION · ARRIVAL RECORDED':this.record.progress===1?'ARRIVED · FICTIONAL HOSPITAL':'SIMULATED EMERGENCY · ROUTE IN PROGRESS';this.record.marker=routePoint(this.record.progress);}
 }
 snapshot(){return this.record?{...this.record,marker:[...this.record.marker],hospital:ROUTE.hospital,distanceMeters:ROUTE_LENGTH/ROUTE.unitsPerMeter}:null;}
}
