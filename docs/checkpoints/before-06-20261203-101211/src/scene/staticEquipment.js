import * as T from 'three';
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
