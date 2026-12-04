import * as T from 'three';
export class PatientAppearance {
 constructor(model){this.model=model;this.key=null;this.records=[];this.materials=[];const c=document.createElement('canvas');c.width=256;c.height=256;const ctx=c.getContext('2d');ctx.fillStyle='#d3cab7';ctx.fillRect(0,0,256,256);ctx.strokeStyle='#9e9686';ctx.lineWidth=1;for(let i=0;i<256;i+=8){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,256);ctx.moveTo(0,i);ctx.lineTo(256,i);ctx.stroke();}ctx.fillStyle='#76505a';ctx.beginPath();ctx.ellipse(130,125,25,13,.3,0,Math.PI*2);ctx.fill();this.dressingTexture=new T.CanvasTexture(c);this.dressingTexture.colorSpace=T.SRGBColorSpace;this.details=new T.Group();this.details.name='Scenario dressings and support';model.add(this.details);
 }
 attach(name,x,z,w,h){this.model.updateMatrixWorld(true);const meshes=[];(this.model.userData.body||this.model).traverse(o=>{if(o.isMesh)meshes.push(o);});const ray=new T.Raycaster(new T.Vector3(x,2.4,z),new T.Vector3(0,-1,0));const hit=ray.intersectObjects(meshes,false)[0];if(!hit){this.records.push({name,attached:false});return;}const geometry=new T.PlaneGeometry(w,h,16,16),a=geometry.attributes.position;let samples=0;for(let i=0;i<a.count;i++){const px=x+a.getX(i),pz=z+a.getY(i);ray.set(new T.Vector3(px,2.4,pz),new T.Vector3(0,-1,0));const surface=ray.intersectObjects(meshes,false)[0];const point=surface?surface.point.clone():hit.point.clone();if(surface)samples++;point.y+=.0015;this.model.worldToLocal(point);a.setXYZ(i,point.x,point.y,point.z);}geometry.computeVertexNormals();const patch=new T.Mesh(geometry,new T.MeshStandardMaterial({color:0xffffff,map:this.dressingTexture,roughness:1,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1}));patch.name=name;this.details.add(patch);this.records.push({name,attached:true,surface:hit.object.name,point:hit.point.toArray(),surfaceSamples:samples,totalSamples:a.count});}
 dispose(){for(const o of this.details.children){o.geometry.dispose();o.material.dispose();}this.model.remove(this.details);this.dressingTexture.dispose();}
 update(p){if(this.key===p.id)return;this.key=p.id;for(const o of [...this.details.children]){this.details.remove(o);o.geometry.dispose();o.material.dispose();}this.records=[];for(const m of this.materials){if(/tailored/.test(m.name))m.color.set(p.appearance.color);if(/hair|scalp/i.test(m.name))m.color.set(p.appearance.hair);}
 const b=this.model.userData.character.bounds,lo=b.min,hi=b.max,L=hi[2]-lo[2],cx=(hi[0]+lo[0])/2;
 if(p.key==='road'){this.attach('Forehead dressing',cx,hi[2]-L*.06,.105,.055);this.attach('Forearm dressing',lo[0]+.065,hi[2]-L*.40,.075,.16);}
 if(p.key==='fall'){this.attach('Left knee padded support',cx-.095,hi[2]-L*.72,.14,.19);this.attach('Elbow abrasion dressing',lo[0]+.065,hi[2]-L*.36,.075,.12);}
 this.model.userData.variant=p.key;
 }
}


