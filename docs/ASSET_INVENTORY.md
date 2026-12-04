# Asset inventory

Read-only sources; browser derivatives cap texture dimensions at 1024 px. No geometry regeneration or source overwrite. Dimensions are approximate; posed bounds are used where previously verified.

| Model | Source | Format | Dimensions m | Materials/textures | Animations | Reuse |
|---|---|---|---|---|---|---|
| Ambulance | C:\Users\sriha\OneDrive\Desktop\MEDITWIN\Assets\Models\ambulance.glb | GLB | 6.617 × 3.153 × 7.082 | 7/27 | No clips | Yes |
| Patient | C:\Users\sriha\OneDrive\Desktop\MEDITWIN\Blender\Phase2_Interior\Production_v003\Unity_Export\Patient.glb | GLB | 0.489 × 1.681 × 0.327 | 10/10 | No clips | Yes |
| Paramedic | C:\Users\sriha\OneDrive\Desktop\MEDITWIN\Blender\Phase2_Interior\Production_v003\Unity_Export\Paramedic.glb | GLB | 0.336 × 0.773 × 1.739 | 13/13 | Animation | Yes |
| StationaryStretcher | C:\Users\sriha\OneDrive\Desktop\MEDITWIN\Blender\Phase2_Interior\Production_v003\Unity_Export\StationaryStretcher.glb | GLB | 0.770 × 2.100 × 1.181 | 6/6 | No clips | Yes |
| monitor_surgical_a01 | C:\Users\sriha\OneDrive\Desktop\MEDITWIN\Blender\Phase2_Interior\Production_v003\Unity_Export\monitor_surgical_a01.glb | GLB | 0.144 × 0.780 × 1.187 | 5/12 | No clips | Yes |
| defibrillator_a01 | C:\Users\sriha\OneDrive\Desktop\MEDITWIN\Blender\Phase2_Interior\Production_v003\Unity_Export\defibrillator_a01.glb | GLB | 0.216 × 0.268 × 0.444 | 29/24 | No clips | Yes |
| lung_ventilation_artificial_a01 | C:\Users\sriha\OneDrive\Desktop\MEDITWIN\Blender\Phase2_Interior\Production_v003\Unity_Export\lung_ventilation_artificial_a01.glb | GLB | 0.407 × 0.665 × 0.561 | 30/17 | No clips | Yes |
| pump_infusion_a01 | C:\Users\sriha\OneDrive\Desktop\MEDITWIN\Blender\Phase2_Interior\Production_v003\Unity_Export\pump_infusion_a01.glb | GLB | 0.207 × 0.144 × 0.352 | 16/30 | No clips | Yes |
| Suction | C:\Users\sriha\OneDrive\Desktop\MEDITWIN\Blender\Phase2_Interior\Production_v003\Unity_Export\Suction.glb | GLB | 0.312 × 0.556 × 0.360 | 5/0 | No clips | Yes |
| BloodPressure | C:\Users\sriha\OneDrive\Desktop\MEDITWIN\Blender\Phase2_Interior\Production_v003\Unity_Export\BloodPressure.glb | GLB | 0.312 × 0.280 × 0.360 | 5/0 | No clips | Yes |
| PulseOximeter | C:\Users\sriha\OneDrive\Desktop\MEDITWIN\Blender\Phase2_Interior\Production_v003\Unity_Export\PulseOximeter.glb | GLB | 0.312 × 0.232 × 0.360 | 5/0 | No clips | Yes |
| Mounts | C:\Users\sriha\OneDrive\Desktop\MEDITWIN\Blender\Phase2_Interior\Production_v003\Unity_Export\Mounts.glb | GLB | 1.238 × 0.669 × 3.270 | 1/0 | No clips | Yes |
| Oxygen | C:\Users\sriha\OneDrive\Desktop\MEDITWIN\Blender\Phase2_Interior\Production_v003\Unity_Export\Oxygen.glb | GLB | 0.202 × 0.909 × 0.216 | 13/9 | No clips | Yes |
| Accessories | C:\Users\sriha\OneDrive\Desktop\MEDITWIN\Blender\Phase2_Interior\Production_v003\Unity_Export\Accessories.glb | GLB | 1.464 × 1.059 × 2.229 | 9/0 | No clips | Yes |

Patient has a 56-bone skin but no animation clip in its resting export. The active application contains no walking or transfer animation; the exported resting pose is preserved. Paramedic has its limited head-check clip.

Scanner, two articulated arms, anatomy screen and ceiling sensor are new procedural representations, not real clinical hardware. Existing eight devices are not duplicated. Oxygen is CC0 Innerscene; three compact devices were previously modeled; NVIDIA provenance remains in the selected-asset report.


## Improvement 01 — verified scenario assets (2026-12-02)

Only one compatible posed, rigged patient is used. Harper_Rigged.glb has one skin and an Idle_Standing clip; the existing Patient.glb derivative supplies the validated resting pose. Nora_Patient.glb was inspected: 20 meshes, zero skins, zero animation clips, and chair components. It was not substituted onto the stretcher. No character download or source overwrite occurred.

Eight runtime clothing colour variants reuse the original fabric texture detail, mesh, skeleton and resting pose. Hair-root materials receive controlled tint changes; no new hairstyles, faces, ages or body shapes are modelled. Profile ages are fictional metadata, not eight age-specific character meshes.

Road trauma adds surface-conforming forehead and forearm dressing representations; fall adds a knee padded-support representation over clothing. These are new restrained procedural overlays, not downloaded medical assets or animated treatment procedures. Final overlays each have 289/289 sampled vertices fitted to existing patient surfaces, offset by 4 mm to avoid z-fighting. They are children of the stationary patient root. No external injury is added to the other six scenarios.

### Corrected exterior dimension interpretation

The earlier asset-table dimensions describe unnormalised export bounds and must not be used as vehicle specifications. The runtime uses exact transformed vertices of the ambulance root in its normalized frame (X width, Y height, Z length), not the road or equipment. Body excludes separately named doors and source cot: **6.537 × 2.254 × 2.566 m** (L × W × H). Open-door vehicle, excluding cot: **6.795 × 3.103 × 2.566 m**. Entire source asset including cot: **8.226 × 3.875 × 2.566 m**, not shown as vehicle size. The figures are approximate 3D model measurements, not certified manufacturer dimensions.

## Improvement 03 additions
Procedural scanner gantry/rails/LED emitters, illustrative anatomical overlay and generated reusable gauze CanvasTexture. No downloaded models added; one compatible patient character remains. Eight scenario colour variants are not distinct characters. See IMPROVEMENT_03_REPORT.md.

## Improvement 04 current patient roster
Eight separate CC0 Innerscene static resting characters replace the single runtime patient: Daniel, Carlos, Marcus, Margaret, Priya, Imani, Kenji, MeiLin. Zero skins/clips. Original Patient.glb retained. Sources, hashes, sizes and limitations: assets-source/patients04/manifest.json and IMPROVEMENT_04_REPORT.md.
