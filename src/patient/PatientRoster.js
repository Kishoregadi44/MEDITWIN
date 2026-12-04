import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {PatientAppearance} from './PatientAppearance.js';
export const PATIENT_CHARACTERS={road:'Daniel',cardiac:'Carlos',respiratory:'Marcus',fall:'Margaret',unconscious:'Priya',allergy:'Imani',fever:'Kenji',stroke:'MeiLin'};
// One decoded character at a time. HTTP cache retains compressed GLBs; GPU resources are released.
export class PatientRoster{
 constructor(root){this.model=root;this.loader=new GLTFLoader();this.pending=false;this.current=null;this.request=null;this.records=[];}
 setPaused(value){this.paused=value;if(!value&&this.releaseCommit){this.releaseCommit();this.releaseCommit=null;}}
 async select(profile){if(this.current===profile.key){this.detail.update(profile);this.records=this.detail.records;return;}if(this.pending)return this.request;this.pending=true;this.model.visible=false;
 this.request=(async()=>{const name=PATIENT_CHARACTERS[profile.key],g=await this.loader.loadAsync('./models/patients04/'+name+'.glb'),model=g.scene;if(this.paused)await new Promise(resolve=>this.releaseCommit=resolve);model.name='Character '+name;model.rotation.y=Math.PI;model.updateMatrixWorld(true);let b=new T.Box3().setFromObject(model),size=b.getSize(new T.Vector3());const scale=Math.min(1,.70/size.x,1.70/size.z);model.scale.setScalar(scale);model.updateMatrixWorld(true);b.setFromObject(model);model.position.set(-.18-(b.min.x+b.max.x)/2,1.55-b.min.y,-1.75-b.max.z);model.updateMatrixWorld(true);b.setFromObject(model);
 model.traverse(o=>{if(o.isMesh){o.frustumCulled=false;for(const m of Array.isArray(o.material)?o.material:[o.material]){m.envMapIntensity=.25;if(/skin/i.test(m.name)){m.roughness=.9;m.metalness=0;m.envMapIntensity=.12;m.color.multiplyScalar(.72);} }}});
 if(this.detail)this.detail.dispose();if(this.body){this.model.remove(this.body);const mats=new Set(),tex=new Set(),geo=new Set();this.body.traverse(o=>{if(o.isMesh){geo.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material]){mats.add(m);for(const v of Object.values(m))if(v?.isTexture)tex.add(v);}}});geo.forEach(x=>x.dispose());mats.forEach(x=>x.dispose());tex.forEach(x=>{x.dispose();x.image?.close?.();});}
 this.body=model;this.model.add(model);this.current=profile.key;this.model.userData.character={name,scenario:profile.key,scale,bounds:{min:b.min.toArray(),max:b.max.toArray()},skins:0,clips:g.animations.map(a=>a.name),staticRest:true};this.model.userData.body=model;this.detail=new PatientAppearance(this.model);this.detail.update(profile);this.records=this.detail.records;this.model.visible=true;})().finally(()=>this.pending=false);return this.request;}
 update(p){if(this.current===p.key&&!this.pending){this.detail.update(p);this.records=this.detail.records;return;}if(!this.pending)this.select(p).catch(e=>{this.error=e.message;console.error('Patient load failed',e);});}
}
