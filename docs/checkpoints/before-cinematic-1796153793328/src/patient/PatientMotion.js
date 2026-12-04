import * as T from 'three';
const clamp=T.MathUtils.clamp, mix=T.MathUtils.lerp;
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};
const Y=new T.Vector3(0,1,0);
export class PatientMotion {
 constructor(model,scene){
  this.group=new T.Group();this.group.name='Patient motion root';scene.add(this.group);this.group.add(model);this.model=model;this.bones=[];this.materials=new Set();
  model.traverse(o=>{if(o.isBone)this.bones.push({o,q:o.quaternion.clone(),p:o.position.clone()});if(o.isMesh)for(const m of Array.isArray(o.material)?o.material:[o.material])this.materials.add(m);});
  scene.updateMatrixWorld(true);this.hip=model.getObjectByName('pelvis').getWorldPosition(new T.Vector3());
  this.legs=['l','r'].map(side=>{const thigh=model.getObjectByName('thigh_'+side),calf=model.getObjectByName('calf_'+side),foot=model.getObjectByName('foot_'+side);const h=thigh.getWorldPosition(new T.Vector3()),k=calf.getWorldPosition(new T.Vector3()),a=foot.getWorldPosition(new T.Vector3());return {thigh,calf,foot,rest:a,worldQ:foot.getWorldQuaternion(new T.Quaternion()),l1:h.distanceTo(k),l2:k.distanceTo(a)};});
  for(const m of this.materials)m.userData.motionOriginal={opacity:m.opacity,transparent:m.transparent,depthWrite:m.depthWrite};
 }
 aim(bone,direction){const current=new T.Vector3().setFromMatrixColumn(bone.matrixWorld,1).normalize();const delta=new T.Quaternion().setFromUnitVectors(current,direction.clone().normalize());const world=bone.getWorldQuaternion(new T.Quaternion()).premultiply(delta);const parent=bone.parent.getWorldQuaternion(new T.Quaternion()).invert();bone.quaternion.copy(parent.multiply(world));bone.updateWorldMatrix(false,true);}
 solve(leg,target,bend){const h=leg.thigh.getWorldPosition(new T.Vector3()),d=target.clone().sub(h);const length=clamp(d.length(),Math.abs(leg.l1-leg.l2)+.005,leg.l1+leg.l2-.001);d.normalize();const a=(leg.l1**2-leg.l2**2+length**2)/(2*length),height=Math.sqrt(Math.max(0,leg.l1**2-a*a));const side=bend.clone().addScaledVector(d,-bend.dot(d)).normalize();const knee=h.clone().addScaledVector(d,a).addScaledVector(side,height);const ankle=h.clone().addScaledVector(d,length);this.aim(leg.thigh,knee.clone().sub(h));const k=leg.calf.getWorldPosition(new T.Vector3());this.aim(leg.calf,ankle.clone().sub(k));leg.foot.position.copy(leg.foot.parent.worldToLocal(ankle));leg.foot.updateWorldMatrix(false,true);}
 update(s){
  for(const b of this.bones){b.o.quaternion.copy(b.q);b.o.position.copy(b.p);}
  let yaw=0,roll=0,hip=this.hip.clone(),transfer=false,u=0;
  if(s.index<=1){yaw=Math.PI;roll=-Math.PI/2;const v=s.index===1?s.progress:0;hip.set(-.18,1.28+.27*smooth((v-.70)/.30),-4.60+.64*v);}
  if(s.stage==='PATIENT_POSITIONING'){
   transfer=true;u=s.progress;yaw=Math.PI*(1-smooth(u/.25));const recline=smooth((u-.25)/.30);roll=-Math.PI/2*(1-recline);
   const slide=smooth((u-.55)/.25);hip.z=mix(-3.96,this.hip.z,slide);
   const clearanceHeight=mix(1.55,1.98,recline);hip.y=Math.min(clearanceHeight,2.39-.80*Math.sin(-roll)-.18*Math.cos(roll));
   if(u>.55)hip.y=mix(1.98,this.hip.y,smooth((u-.80)/.20));
  }
  if(s.index<=2){const matrix=new T.Matrix4().makeTranslation(...hip.toArray()).multiply(new T.Matrix4().makeRotationY(yaw)).multiply(new T.Matrix4().makeRotationX(roll)).multiply(new T.Matrix4().makeTranslation(-this.hip.x,-this.hip.y,-this.hip.z));matrix.decompose(this.group.position,this.group.quaternion,this.group.scale);}else{this.group.position.set(0,0,0);this.group.quaternion.identity();this.group.scale.setScalar(1);}
  this.group.updateMatrixWorld(true);
  if(s.stage==='PATIENT_ENTRY'){
   for(let i=0;i<2;i++){const leg=this.legs[i],a=leg.foot.getWorldPosition(new T.Vector3());const phase=clamp(s.progress*2-i,0,1),advance=.64*smooth(phase);a.z+=advance-.64*s.progress;a.y=.75+.035*Math.sin(Math.PI*phase);this.solve(leg,a,new T.Vector3(0,0,1));}
   const swing=.10*Math.sin(s.progress*Math.PI*2);for(const b of this.bones)if(/^upperarm_/.test(b.o.name))b.o.quaternion.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),swing*(b.o.name.endsWith('_l')?1:-1)));
  }
  if(transfer&&u>.25){const recline=smooth((u-.25)/.30);for(const leg of this.legs){const a=leg.foot.getWorldPosition(new T.Vector3());const foldedZ=hip.z-(this.hip.z-leg.rest.z);const footHeight=mix(2.015,leg.rest.y,smooth((u-.80)/.20));a.z=mix(a.z,foldedZ,recline);a.y=mix(a.y,footHeight,recline);this.solve(leg,a,new T.Vector3(0,recline,-(1-recline)));}
   const restore=smooth((u-.90)/.10);if(restore>0)for(const b of this.bones){b.o.quaternion.slerp(b.q,restore);b.o.position.lerp(b.p,restore);}
  }
  if(s.index<=2){const release=transfer?smooth((u-.80)/.20):0;for(const leg of this.legs){const flat=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),yaw).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-Math.PI/3*(1-release))).multiply(leg.worldQ);leg.foot.quaternion.copy(leg.foot.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(flat));}if(s.index===0){for(const leg of this.legs){const a=leg.foot.getWorldPosition(new T.Vector3());a.y=.75;this.solve(leg,a,new T.Vector3(0,0,1));}}} const opacity=s.stage==='RESET'?1-smooth((s.progress-.35)/.65):s.stage==='IDLE'?Math.min(1,s.progress*3):1;
  for(const m of this.materials){const original=m.userData.motionOriginal;m.opacity=original.opacity*opacity;const transparent=original.transparent||opacity<.999;if(m.transparent!==transparent){m.transparent=transparent;m.needsUpdate=true;}m.depthWrite=original.depthWrite&&opacity>.98;}
  this.group.updateMatrixWorld(true);
 }
}

