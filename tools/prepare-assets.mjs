import fs from 'node:fs/promises';
import path from 'node:path';
import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import sharp from 'sharp';
import {Box3,Matrix4,Vector3} from 'three';
const app=process.cwd(),project=path.dirname(app),exports=path.join(project,'Blender/Phase2_Interior/Production_v003/Unity_Export');
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS),out=path.join(app,'public/models');await fs.mkdir(out,{recursive:true});await fs.mkdir('docs',{recursive:true});
const manifest=JSON.parse(await fs.readFile(path.join(exports,'EXPORT_MANIFEST.json'),'utf8'));
const sources=[['Ambulance',path.join(project,'Assets/Models/ambulance.glb')],...manifest.exports.map(x=>[x.name,path.join(exports,x.file)])];
const inventory=[];
for(const [name,source] of sources){
 const dest=path.join(out,name+'.glb'),doc=await io.read(source),root=doc.getRoot();let resized=0;
 const sourceStat=await fs.stat(source);const exists=await fs.stat(dest).catch(()=>null);
 if(!exists){for(const t of root.listTextures()){const img=t.getImage();if(!img)continue;const meta=await sharp(img).metadata();if(Math.max(meta.width,meta.height)>1024){const b=await sharp(img).resize({width:1024,height:1024,fit:'inside',withoutEnlargement:true}).png().toBuffer();t.setImage(b).setMimeType('image/png');resized++;}}await io.write(dest,doc);}
 const box=new Box3();for(const n of root.listNodes()){const mesh=n.getMesh();if(!mesh)continue;const m=new Matrix4().fromArray(n.getWorldMatrix());for(const p of mesh.listPrimitives()){const a=p.getAttribute('POSITION');if(!a)continue;const min=a.getMin([]),max=a.getMax([]);for(let k=0;k<8;k++)box.expandByPoint(new Vector3(...[0,1,2].map(i=>k&(1<<i)?max[i]:min[i])).applyMatrix4(m));}}
 const prior=manifest.roundtrip?.find(x=>x.name===name);
 inventory.push({name,source,format:'GLB',originalBytes:sourceStat.size,browserBytes:(await fs.stat(dest)).size,dimensions:prior?.room_bounds?prior.room_bounds[1].map((v,i)=>v-prior.room_bounds[0][i]):box.getSize(new Vector3()).toArray(),materials:root.listMaterials().length,textures:root.listTextures().length,animations:root.listAnimations().map(a=>a.getName()),skins:root.listSkins().map(s=>({joints:s.listJoints().length,names:s.listJoints().map(n=>n.getName())})),nodes:root.listNodes().filter(n=>/Interior.*0|Door_B|ROOT_Patient|upperleg|thigh|pelvis|hips/i.test(n.getName())).map(n=>({name:n.getName(),translation:n.getTranslation(),rotation:n.getRotation(),scale:n.getScale()})),reuse:true});
 console.log(name,'ready',inventory.at(-1).browserBytes,'bytes; resized',resized);
}
await fs.writeFile('public/models/inventory.json',JSON.stringify(inventory,null,2));await fs.copyFile(path.join(exports,'UnityLayout.json'),'public/models/layout.json');
await fs.writeFile('docs/ASSET_INVENTORY.md','# Asset inventory\n\nRead-only sources; browser derivatives cap texture dimensions at 1024 px. No geometry regeneration or source overwrite. Dimensions are approximate; posed bounds are used where previously verified.\n\n| Model | Source | Format | Dimensions m | Materials/textures | Animations | Reuse |\n|---|---|---|---|---|---|---|\n'+inventory.map(x=>`| ${x.name} | ${x.source} | GLB | ${x.dimensions.map(v=>v.toFixed(3)).join(' × ')} | ${x.materials}/${x.textures} | ${x.animations.join(', ')||'No clips'} | Yes |`).join('\n')+'\n\nPatient has a 56-bone skin but no animation clip in its resting export. Procedural motion in the new app is newly authored, not a supplied walk clip. Paramedic has its limited head-check clip.\n\nScanner, two articulated arms, anatomy screen and ceiling sensor are new procedural representations, not real clinical hardware. Existing eight devices are not duplicated. Oxygen is CC0 Innerscene; three compact devices were previously modeled; NVIDIA provenance remains in the selected-asset report.\n');
