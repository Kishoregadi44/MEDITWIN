// One index = one completed patient workflow, never an equipment or camera stage.
export const EMERGENCY_PROFILES=[
 {key:'road',reason:'Scheduled severe fictional road-trauma presentation; illustrative priority observation and transport.',initial:{hr:124,spo2:91,systolic:96,diastolic:64,rr:27}},
 {key:'cardiac',reason:'Scheduled severe fictional chest-pain presentation; illustrative priority cardiac observation, not a confirmed diagnosis.',initial:{hr:126,spo2:94,systolic:102,diastolic:68,rr:26}},
 {key:'respiratory',reason:'Scheduled severe fictional breathing presentation; existing simulated-reading warning supports this routing demonstration.',initial:{hr:122,spo2:86,systolic:110,diastolic:72,rr:32}}
];
export class PatientCycleScheduler {
 select(completedCycles){if(!Number.isInteger(completedCycles)||completedCycles<0)throw new Error('Expected completed patient-cycle count');const block=Math.floor(completedCycles/7),slot=completedCycles%7;const emergencyBefore=block*2+(slot>2?1:0);const emergency=slot===2||slot===6;return {cycle:completedCycles,completedCycles,emergency,mode:emergency?'EMERGENCY':'NORMAL',normalIndex:completedCycles-emergencyBefore,emergencyIndex:emergencyBefore,normalInterval:slot<=2?2:3,emergencyProfile:emergency?EMERGENCY_PROFILES[emergencyBefore%EMERGENCY_PROFILES.length]:null};}
}
