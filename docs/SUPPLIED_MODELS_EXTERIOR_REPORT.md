# Supplied medical models and exterior lettering

Validated 2026-12-03. Existing ThreeJS_DigitalTwin application; no Unity or Blender production edits.

## Results

- First aid cabinet: integrated on the interior wall, original scale, facing the cabin. Its exposed surface was clicked successfully in actual Chrome; centre clicks are obscured by the existing monitor. Placement bounds do not overlap patient, stretcher, scanner or robotic arms at the sampled scanning stage.
- Blood line: supplied GLB loaded successfully with MeshoptDecoder. The original floor stand was obscured and unsuitable for the available space. Only the original bloodBag_01 and bloodBag_02 subassemblies are retained at runtime, including their tubing, uniformly scaled 0.30 and positioned near the monitoring equipment. The source GLB is unchanged. It is a compact illustrative accessory, not a full-size installed transfusion system. Diagnostic Chrome render inspected; no measured bounds overlap with patient/stretcher/scanner/arms. Information popup registered, but a successful click from the default rear camera was NOT verified; small/partly occluded geometry remains a usability limitation.
- Utility cart: downloaded and successfully loaded/inspected, but EXCLUDED from the live scene. Even a 0.60-scale test placement overlapped the stationary stretcher bounds and occupied the restricted rear workspace. No forced placement or placeholder substitution. The GLB is retained for future placement after a suitable area is available.
- FIRE RESCUE: removed from both exterior sides. Fresh actual Phase 1 scene renders were captured in Chrome and visually inspected. Other markings, paint, geometry, doors, lights and original model files retained.

## Asset verification and attribution

No matching GLB was found in the project search before downloading. The previously downloaded blood_line_a01 USD package existed and was not downloaded again or altered. Only these three requested GLBs were fetched:

| Asset | Bytes | Runtime result |
|---|---:|---|
| cart_medical_utility_a01 | 4,275,164 | Loaded; excluded after clearance failure |
| blood_line_a01 | 3,795,460 | Bag/tubing subassemblies retained |
| safety_firstAidCabinet_wallMounted_a01 | 375,896 | Wall-mounted cabinet retained |

Local files: public/models/supplied/. GLB headers verified; actual Chrome GLTFLoader with the locally bundled three/addons/libs/meshopt_decoder.module.js successfully decoded all three. Source bounds: cart about 0.753 x 1.457 x 0.906 m; blood-line assembly about 0.722 x 1.819 x 0.571 m; cabinet about 0.180 x 0.468 x 0.371 m. Embedded source materials retained; environment-map intensity adjusted for the scene. Physics metadata is not an active clinical or physics connection.

Attribution: NVIDIA SimReady assets, converted to GLB by CodePawl, CC BY 4.0 as stated by the [dataset card](https://huggingface.co/datasets/codepawl/simready-glb). [License](https://creativecommons.org/licenses/by/4.0/).

- [Cart source](https://huggingface.co/datasets/codepawl/simready-glb/resolve/main/glb/cart_medical_utility_a01.glb)
- [Blood-line source](https://huggingface.co/datasets/codepawl/simready-glb/resolve/main/glb/blood_line_a01.glb)
- [Cabinet source](https://huggingface.co/datasets/codepawl/simready-glb/resolve/main/glb/safety_firstAidCabinet_wallMounted_a01.glb)

Changes: runtime scale/placement, selective blood-bag subassembly use; no source GLB overwrite. Panels explicitly state illustrative, no clinical connectivity and no treatment.

## Exterior correction

FIRE RESCUE was baked into Ambulance_Body.002's base-colour texture and packed material map. It was not separate geometry. Colour-only removal initially left a reflective ghost, found by actual exterior render inspection; the matching material-map regions were also corrected.

Derived files:
- public/textures/derived/ambulance-body-no-fire-rescue.png
- public/textures/derived/ambulance-body-orm-no-fire-rescue.png

Image-generated red/material patches were composited only inside two tightly bounded regions of the original 1024-square textures: x137..338/y301..326 and x239..441/y700..727. Original pixels outside those rectangles were restored exactly; original normal map is unchanged. Runtime body material clones use these derived textures; original embedded textures and all original GLBs remain intact. No ambulance mesh was removed, reshaped or recoloured wholesale.

## Validation

- Actual Chrome loading: all requested GLBs decoded, no page errors in final accessory validation.
- Final production build passed, 35 modules, JS 804.46 kB / gzip 213.88 kB.
- Five existing simulation tests passed. No scheduler/patient-cycle changes made. A new twelve-cycle test was not performed for this targeted accessory/texture change.
- Actual exterior side renders inspected: evidence/accessories/exterior-left.png and exterior-right.png. These use diagnostic side cameras in the actual Phase 1 scene, not a substitute isolated model viewer.
- Interior and scanner images: evidence/accessories/interior.png and scanner-active.png.
- Diagnostic close-ups: detail-First-aid-cabinet.png and detail-Illustrative-blood-line.png. These use diagnostic cameras, beyond the default user viewpoint.
- Bounds and failed centre-point clicks: evidence/accessories/validation.json. Successful exposed cabinet click: final-clicks.json. Failed centre clicks are not reported as passed.
- Clearance is a sampled AABB check, not exhaustive triangle collision or full-cycle swept-volume validation. The cart was removed after a demonstrated conflict. Patient access is not certified by these tests.

## Preservation and files

Checkpoint: docs/checkpoints/before-accessories-20261203-000408/.
Production code: src/scene/suppliedEquipment.js (new), src/main.js (integration calls). Added requested local GLBs, two derived textures, preparation scripts under tools/, browser checks under tests/ and evidence under docs/evidence/accessories/. Existing original ambulance, character, Unity and Blender assets are unchanged.

## Remaining limitations

The requested three-model integration is PARTIAL: cart deliberately not installed; blood-line popup usability from the default rear view remains unverified. Cabinet visibility is partly blocked by existing equipment. No promise of real device functionality, medical suitability or complete physical-clearance certification. Existing detached source stretcher visible outside the ambulance was not altered by this lettering-only exterior correction.

Launch: open http://127.0.0.1:5174/ while the existing server runs, or run npm run dev from this application folder.
