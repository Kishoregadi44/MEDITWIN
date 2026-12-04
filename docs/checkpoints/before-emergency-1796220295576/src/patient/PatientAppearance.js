import * as T from 'three';
export class PatientAppearance {
 constructor(model){this.model=model;this.key=null;this.records=[];this.materials=[];model.traverse(o=>{if(o.isMesh){o.material=Array.isArray(o.material)?o.material.map(m=>m.clone()):o.material.clone();for(const m of Array.isArray(o.material)?o.material:[o.material])this.materials.push(m);}});this.details=new T.Group();this.details.name='Scenario dressings and support';model.add(this.details);
 // Reuse original fabric texture details, lifting luminance so eight tint variants remain distinguishable.
 for(const m of this.materials)if(/tailored/.test(m.name)&&m.map){const c=document.createElement('canvas');c.width=m.map.image.width;c.height=m.map.image.height;const x=c.getContext('2d');x.drawImage(m.map.image,0,0);const im=x.getImageData(0,0,c.width,c.height);for(let i=0;i<im.data.length;i+=4){const l=.2126*im.data[i]+.7152*im.data[i+1]+.0722*im.data[i+2];im.data[i]=im.data[i+1]=im.data[i+2]=Math.min(255,100+l*.65);}x.putImageData(im,0,0);const tex=new T.CanvasTexture(c);tex.flipY=m.map.flipY;tex.colorSpace=T.SRGBColorSpace;tex.wrapS=m.map.wrapS;tex.wrapT=m.map.wrapT;m.map=tex;m.needsUpdate=true;}
 }
 attach(name,x,z,w,h){this.model.updateMatrixWorld(true);const meshes=[];this.model.traverse(o=>{if(o.isSkinnedMesh)meshes.push(o);});const ray=new T.Raycaster(new T.Vector3(x,2.4,z),new T.Vector3(0,-1,0));const hit=ray.intersectObjects(meshes,false)[0];if(!hit){this.records.push({name,attached:false});return;}const geometry=new T.PlaneGeometry(w,h,16,16),a=geometry.attributes.position;let samples=0;for(let i=0;i<a.count;i++){const px=x+a.getX(i),pz=z+a.getY(i);ray.set(new T.Vector3(px,2.4,pz),new T.Vector3(0,-1,0));const surface=ray.intersectObjects(meshes,false)[0];const point=surface?surface.point.clone():hit.point.clone();if(surface)samples++;point.y+=.004;this.model.worldToLocal(point);a.setXYZ(i,point.x,point.y,point.z);}geometry.computeVertexNormals();const patch=new T.Mesh(geometry,new T.MeshStandardMaterial({color:0x928774,roughness:1,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1}));patch.name=name;this.details.add(patch);this.records.push({name,attached:true,surface:hit.object.name,point:hit.point.toArray(),surfaceSamples:samples,totalSamples:a.count});}
 update(p){if(this.key===p.id)return;this.key=p.id;for(const o of [...this.details.children]){this.details.remove(o);o.geometry.dispose();o.material.dispose();}this.records=[];for(const m of this.materials){if(/tailored/.test(m.name))m.color.set(p.appearance.color);if(/hair|scalp/i.test(m.name))m.color.set(p.appearance.hair);}
 if(p.key==='road'){this.attach('Forehead dressing',-.18,-1.84,.065,.025);this.attach('Forearm dressing',-.365,-2.37,.035,.065);}
 if(p.key==='fall')this.attach('Left knee padded support',-.32,-2.95,.11,.12);
 this.model.userData.variant=p.key;
 }
}


