import * as T from 'three';
const smooth=x=>x*x*(3-2*x);
export class PatientMotion {
 constructor(model,scene){this.group=new T.Group();this.group.name='Patient motion root';scene.add(this.group);this.group.add(model);this.model=model;this.foot=new T.Vector3(-.18,1.57,-3.43);this.bones=[];model.traverse(o=>{if(o.isBone)this.bones.push({o,q:o.quaternion.clone()});});this.identity=new T.Matrix4();this.stationaryMatrix=model.matrix.clone();}
 update(s){let p=1,walk=false,dist=0;if(s.index===0){p=0;dist=.45;}else if(s.stage==='PATIENT_ENTRY'){p=0;walk=true;dist=.45*(1-s.progress);}else if(s.stage==='PATIENT_POSITIONING')p=smooth(s.progress);else if(s.stage==='RESET'){p=1;}
 for(const b of this.bones)b.o.quaternion.copy(b.q);
 if(walk){const swing=Math.sin(s.stageTime*6)*.22;for(const b of this.bones){if(/upperleg|thigh|upperarm/i.test(b.o.name)){const sign=/_l|Left/i.test(b.o.name)?1:-1;b.o.quaternion.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),swing*sign));}if(/lowerleg|calf/i.test(b.o.name)){b.o.quaternion.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.max(0,swing)*.5));}}}
 if(s.index<=2){const angle=-Math.PI/2*(1-p);const height=Math.min(.704+(.866*p)+.4*Math.sin(Math.PI*p),2.39-1.66*Math.sin(-angle)-.10*Math.cos(angle));const at=new T.Vector3(-.18,height,-3.95-dist+.52*p-.7*Math.sin(Math.PI*p));const turn=Math.PI*(1-smooth(Math.min(1,p*2)));const m=new T.Matrix4().makeTranslation(...at.toArray()).multiply(new T.Matrix4().makeRotationY(turn)).multiply(new T.Matrix4().makeRotationX(angle)).multiply(new T.Matrix4().makeTranslation(-this.foot.x,-this.foot.y,-this.foot.z));m.decompose(this.group.position,this.group.quaternion,this.group.scale);}else{this.group.position.set(0,0,0);this.group.quaternion.identity();this.group.scale.setScalar(1);}
 // Dissolve at reset only; entry/positioning remain continuously visible.
 const opacity=s.stage==='RESET'?1-smooth(Math.max(0,(s.progress-.35)/.65)):s.stage==='IDLE'?Math.min(1,s.progress*3):1;this.model.traverse(o=>{if(o.isMesh)for(const m of Array.isArray(o.material)?o.material:[o.material]){if(m.userData.originalOpacity===undefined)m.userData.originalOpacity=m.opacity;m.opacity=m.userData.originalOpacity*opacity;m.transparent=m.opacity<1||m.userData.originalOpacity<1;}});
 this.group.updateMatrixWorld(true);
 }
}

