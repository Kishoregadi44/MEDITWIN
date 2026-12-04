import fs from 'node:fs';
const path='src/scene/staticEquipment.js';
fs.writeFileSync(path,`import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
// Batch only rigid equipment meshes with identical opaque materials/attributes.
// Vehicle, characters, cot and animated equipment are deliberately excluded.
export function batchStaticEquipment(root){
 root.updateMatrixWorld(true);const inverse=root.matrixWorld.clone().invert(),groups=new Map();
 root.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||!o.visible||Array.isArray(o.material)||o.material.transparent||Object.keys(o.geometry.morphAttributes).length)return;
 const g=o.geometry,key=o.material.uuid+'|'+!!g.index+'|'+Object.entries(g.attributes).map(([k,a])=>k+':'+a.itemSize+':'+a.normalized+':'+a.array.constructor.name).sort().join(',');
 if(!groups.has(key))groups.set(key,[]);groups.get(key).push(o);});
 let saved=0;for(const meshes of groups.values()){if(meshes.length<2)continue;
 const geometries=meshes.map(m=>m.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,m.matrixWorld)));
 const merged=mergeGeometries(geometries,false);geometries.forEach(g=>g.dispose());if(!merged)continue;
 merged.computeBoundingBox();merged.computeBoundingSphere();const mesh=new T.Mesh(merged,meshes[0].material);mesh.name=root.name+' static material batch';root.add(mesh);for(const original of meshes)original.removeFromParent();saved+=meshes.length-1;
 }root.userData.batchedDrawCalls=saved;return saved;
}
`);
let s=fs.readFileSync('src/main.js','utf8');s="import {batchStaticEquipment} from './scene/staticEquipment.js';\n"+s;s=s.replace('await prepareExterior();for','await prepareExterior();for(const [key,root]of objects)if(![\'Ambulance\',\'Patient\',\'Paramedic\',\'StationaryStretcher\'].includes(key))batchStaticEquipment(root);for');fs.writeFileSync('src/main.js',s);
s=fs.readFileSync('src/patient/PatientAppearance.js','utf8').replace("ctx.fillStyle='#d3cab7'","ctx.fillStyle='#e2dccc'").replace("ctx.strokeStyle='#9e9686'","ctx.strokeStyle='#b7b1a2'").replace('246,246,28','246,246,48').replace("hi[2]-L*.07,.105,.05","hi[2]-L*.07,.115,.065").replace(".045,.115)",".040,.105)");fs.writeFileSync('src/patient/PatientAppearance.js',s);
