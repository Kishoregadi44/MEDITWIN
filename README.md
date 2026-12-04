# MEDITWIN

### Interactive 3D Ambulance Digital Twin and Emergency Patient Monitoring Simulation

![Three.js](https://img.shields.io/badge/Three.js-0.187.0-000000?style=flat-square&logo=threedotjs)
![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-F7DF1E?style=flat-square&logo=javascript&logoColor=000000)
![Vite](https://img.shields.io/badge/Vite-8.4.0-646CFF?style=flat-square&logo=vite&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-CSS3-E34F26?style=flat-square&logo=html5&logoColor=white)
![3D Assets](https://img.shields.io/badge/3D%20Assets-Blender%20%2F%20GLB-F5792A?style=flat-square&logo=blender&logoColor=white)

---

## Table of Contents

- [Project Overview](#project-overview)
- [Project Objectives](#project-objectives)
- [Key Features](#key-features)
- [Patient Scenarios](#patient-scenarios)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Installation and Setup](#installation-and-setup)
- [Production Build](#production-build)
- [Testing](#testing)
- [Screenshots and Demonstration](#screenshots-and-demonstration)
- [Performance](#performance)
- [Important Limitations](#important-limitations)
- [Future Scope](#future-scope)
- [Project Team and Guide](#project-team-and-guide)
- [License](#license)

---

## Project Overview

**MEDITWIN** is an interactive, browser-based 3D ambulance digital twin simulation built with Three.js and Vite. It transforms static ambulance demonstrations into a unified 3D software environment where users can inspect the ambulance exterior and medical cabin interior, observe repeating fictional emergency patient scenarios, view procedural overhead scanning and illustrative anatomical overlays, monitor synchronized synthetic vital signs, interact with onboard medical equipment, and inspect approximate spatial bounds.

The application is designed strictly for **interactive 3D visualization, academic review, and educational demonstration**. All patient profiles, physiological waveforms, equipment telemetry, and schematic hospital routing are generated deterministically in client-side JavaScript without external backends or live clinical hardware.

---

## Project Objectives

1. **3D Ambulance Exterior and Interior Visualization:** Present a detailed 3D ambulance vehicle, roadside surroundings, and rear medical cabin with smooth exterior-to-interior camera transitions and interactive orbit/zoom controls.
2. **Virtual Patient Scenarios:** Support eight fictional patient profiles with distinct scenario metadata, clothing color variants, and external injury representations on a stationary stretcher.
3. **Scanner and Illustrative Anatomical Visualization:** Demonstrate a procedural overhead scanner carriage with a moving cyan/turquoise beam, localized illumination, and scenario-specific anatomical region highlights.
4. **Synthetic Patient Monitoring:** Display seven vital-sign categories alongside illustrative ECG, plethysmography, and respiratory waveforms, trend history, and a synchronized 3D physical cabin monitor.
5. **Interactive Equipment Exploration:** Enable raycasted clicking on visible interior medical equipment to open contextual information popups.
6. **Simulation Control and Spatial Measurement:** Provide Pause/Resume controls (button and Spacebar shortcut), a runtime FPS telemetry panel, and world-space bounding-box (AABB) spatial measurements.

---

## Key Features

- **3D Ambulance Exterior & Interior:** Full exterior vehicle presentation with approximate vehicle bounds, followed by automated and interactive exploration inside the medical compartment.
- **Eight Fictional Patient Scenarios:** Deterministic round-robin scenario cycling across eight authored demonstration profiles, each assigned a unique `SIM-XXXX` cycle identifier.
- **Automatic Scenario Rotation & Emergency Schedule:** Runs a 15-stage, 56-simulation-second cycle per patient (`N, N, E, N, N, N, E` normal/emergency pattern — emergencies on cycles 3, 7, 10, 14, etc.).
- **Procedural Overhead Scanner:** Roof-mounted scanner bridge (`MEDITWIN / SCAN`) with a moving aperture, cyan/turquoise scanning beam, and localized cabin illumination.
- **Illustrative Anatomical Overlay:** Translucent body-region graphic and scenario-specific highlighted zones displayed during scanning and completion stages.
- **Synthetic Vital-Sign Dashboard:** Displays seven monitoring categories:
  - Heart Rate (`HR`, bpm)
  - Oxygen Saturation (`SpO₂`, %)
  - Systolic / Diastolic Blood Pressure (`SYS/DIA`, mmHg)
  - Mean Arterial Pressure (`MAP`, mmHg)
  - Respiratory Rate (`RR`, /min)
  - Body Temperature (`°C`)
  - Blood Glucose (`mg/dL`) and End-Tidal CO₂ (`EtCO₂`, mmHg)
- **Illustrative Waveforms, Trends & Timeline:** Real-time canvas-rendered ECG, plethysmography (`PLETH`), and respiratory (`RESP`) traces, collapsible trend history, and a 15-stage demonstration timeline.
- **Synchronized 3D Physical Monitor:** The in-cabin 3D monitor texture updates from the same central `PatientSimulation` state as the HTML sidebar dashboard.
- **Medical Equipment Information Popups:** Clickable 3D models (including the compact patient scanner, patient monitor, wall-mounted first-aid cabinet, blood bag and tubing accessory, oxygen, ventilator, defibrillator, and infusion pump) open detailed popups dismissible via `Esc`.
- **Emergency Simulation & Schematic Map:** During scheduled emergency cycles, displays an alert banner, warning-highlighted vitals, and an 18-second animated route marker along a fictional 4.35 km schematic grid.
- **Pause / Resume Inspection Mode:** Sticky top-right `PAUSE SIMULATION` / `RESUME SIMULATION` button and `Space` key shortcut backed by a central `SimulationClock` that freezes workflow time while keeping camera orbit, equipment popups, and measurements active.
- **Approximate Spatial Measurements:** Collapsible panel reporting world-space AABB dimensions (`length`, `width`, `height`) and orthographic Top (`Z/X`) and Side (`Z/Y`) schematic envelope diagrams.
- **Runtime FPS Indicator:** Live footer FPS counter (`rendered / 1s`) plus an expandable performance telemetry panel (`1s` FPS, rolling `5s` FPS, median/P95 frame ms, draw calls, triangles, geometries, and textures).

---

## Patient Scenarios

All eight scenarios use fictional patient profiles defined in `src/simulation/PatientScenarioManager.js`:

| # | Patient | Scenario | Fictional Age | Visual / Assessment Focus |
|---|---|---|---|---|
| 1 | **Daniel** | Road accident | 34 | Head and forearm trauma observation (forehead & forearm dressings) |
| 2 | **Carlos** | Cardiac | 58 | Chest pain / suspected cardiac presentation |
| 3 | **Marcus** | Respiratory | 43 | Breathing difficulty / lung region highlight |
| 4 | **Margaret** | Fall | 66 | Limb injury observation (left knee padded support, elbow abrasion dressing) |
| 5 | **Priya** | Unconscious | 47 | Neurological and airway observation |
| 6 | **Imani** | Allergy | 29 | Reported allergen exposure / systemic observation |
| 7 | **Kenji** | Fever | 39 | High fever / temperature trend illustration |
| 8 | **MeiLin** | Stroke-like symptoms | 71 | Neurological assessment / head region highlight |

---

## Technology Stack

Verified from `package.json` and the project codebase:

| Technology | Version / Format | Role in MEDITWIN |
|---|---|---|
| **Three.js** | `0.187.0` | WebGL 3D rendering, scene graph, lighting, `OrbitControls`, `Raycaster`, `GLTFLoader` / `MeshoptDecoder`, `FBXLoader` |
| **JavaScript** | ES Modules (Node 22.12+ / 24.x) | Central simulation clock, 15-stage state machine, scenario scheduler, procedural animations, UI logic |
| **HTML5 / CSS3** | Native DOM & CSS | Responsive dashboard sidebar, equipment popups, schematic SVG map, measurement panels |
| **Vite** | `8.4.0` | Local development server (`127.0.0.1:5174`) and production bundler |
| **Blender** | Offline asset authoring | Preparation of 3D ambulance, stretcher, interior, and patient models |
| **GLB / GLTF** | Binary 3D models (`public/models/`) | Runtime 3D vehicle, medical devices, and eight patient character variants |
| **Build & Test Tooling** | `playwright`, `sharp`, `@gltf-transform/core`, `node:test` | Asset texture sizing (`prepare-assets.mjs`), unit tests, and automated Chrome verification |

---

## System Architecture

MEDITWIN runs entirely inside the browser with a single central state owner (`PatientSimulation`) gated by `SimulationClock`:

```text
+-----------------------------------------------------------------------------+
|                        USER INTERFACE & INTERACTION                         |
|  OrbitControls (Zoom/Orbit) | 7-Card Vital Dashboard & Waveforms            |
|  Equipment Info Popups      | Schematic Emergency Map | Spatial & FPS Panel |
+--------------------------------------+--------------------------------------+
                                       |
                                       v
+-----------------------------------------------------------------------------+
|                           CORE SIMULATION MODULES                           |
|  - SimulationClock (Pause/Resume, Spacebar, hidden-tab & loading holds)     |
|  - PatientSimulation (15-stage 56 s cycle, centralized synthetic vitals)    |
|  - PatientScenarioManager & PatientCycleScheduler (8 profiles, N/N/E cycle) |
|  - EmergencyResponse (Scheduled warning & 18 s local schematic route)       |
|  - MedicalScanner & AnatomicalOverlay (Moving carriage, cyan beam, regions) |
|  - Procedural & Supplied Equipment (Robotic arms, paramedic, cabinet, IV)   |
|  - SpatialMeasurements & VehicleMeasurements (World-space AABB envelopes)   |
+--------------------------------------+--------------------------------------+
                                       |
                                       v
+-----------------------------------------------------------------------------+
|                           TECHNOLOGY & ASSET LAYER                          |
|  Three.js WebGL Renderer  |  Vite Bundler  |  GLB/FBX Models (public/models)|
+-----------------------------------------------------------------------------+
```

### Repository Structure

```text
ThreeJS_DigitalTwin/
├── index.html                  # Application entry HTML
├── package.json                # Project scripts and verified dependencies
├── vite.config.js              # Vite configuration (port 5174, chunk limits)
├── src/
│   ├── main.js                 # Scene initialization, asset loading, OrbitControls, raycasting, render loop
│   ├── interface/              # Sidebar UI, 3D physical monitor textures, waveforms, trends, emergency UI
│   ├── patient/                # Patient roster loading, appearance variants, procedural resting motion
│   ├── scene/                  # Scanner, anatomical overlay, equipment setup, spatial & vehicle AABB bounds
│   ├── simulation/             # SimulationClock, PatientSimulation, ScenarioManager, CycleScheduler, EmergencyResponse
│   └── styles/                 # Application styling and pause-aware CSS animations
├── public/models/              # Prepared GLB 3D models and texture derivatives
├── assets-source/patients04/   # Source patient GLBs and manifest
├── tests/                      # Node unit tests (*.test.mjs) and Playwright Chrome scripts
├── tools/                      # Asset preparation and diagnostic helper scripts
└── docs/                       # Simulation reports, test reports, and verification screenshots
```

---

## Installation and Setup

**Prerequisites:**
- **Node.js** `22.12+` (verified on Node `24.13.1`)
- Modern WebGL-capable browser (Chrome with hardware acceleration recommended)

Run the following commands in **Windows PowerShell**:

```powershell
git clone https://github.com/Kishoregadi44/MEDITWIN.git
cd MEDITWIN
npm install
npm run dev
```

Once Vite starts, open the exact local URL printed in the terminal:

```text
http://127.0.0.1:5174/
```

> **Note:** Do not open `index.html` directly via `file://`—serve it through Vite's HTTP server so ES modules and GLB assets load properly. If an optional asset preparation step is ever needed, run `npm run prepare:assets`.

---

## Production Build

Build the optimized static bundle into `dist/`:

```powershell
npm run build
```

To preview the production build locally (stop the dev server first since both use port `5174`):

```powershell
npm run preview
```

Verified `vite build` output transforms **42 modules** (`dist/index.html`, CSS bundle, and JS bundle).

---

## Testing

Run the automated Node unit test suite defined in `package.json`:

```powershell
npm test
```

This executes:
- `tests/simulation.test.mjs` — Sequence progression and centralized vital bounds
- `tests/scenarios.test.mjs` — Eight normal scenario profiles and per-cycle selection stability
- `tests/emergency.test.mjs` — `N, N, E, N, N, N, E` emergency cycle gating and route rules
- `tests/07-clock.test.mjs` — `SimulationClock` delta clamping, pause/resume idempotency, and hidden-tab holds

Additional Playwright-based Chrome integration scripts are located in `tests/` (for example `npm run test:browser` while the dev server is running).

---

## Screenshots and Demonstration

All screenshots below are genuine captures from the running MEDITWIN Chrome application stored under `docs/evidence/`.

### 1. Ambulance Exterior & Approximate Dimensions
![MEDITWIN Exterior View](docs/evidence/scenarios/01-exterior-dimensions.png)

### 2. Interior Cabin, Overhead Cyan Scanner & Synchronized Monitoring Dashboard
![MEDITWIN Interior Scanner and Dashboard](docs/evidence/07/after-scan.png)

### 3. Pause Inspection Mode & Interactive Equipment Information Popup
![MEDITWIN Paused Popup Inspection](docs/evidence/07/paused-popup-Compact-patient-scanner.png)

### 4. Spatial Measurement Panel (Top Z/X & Side Z/Y Bounding-Box Diagrams)
![MEDITWIN Spatial Measurements](docs/evidence/06/diagrams-top-side.png)

### 5. Simulated Emergency Response & Fictional Schematic Map
![MEDITWIN Emergency Simulation Map](docs/evidence/emergency/cardiac-route-progress.png)

---

## Performance

Rendering and pause-gating optimizations were benchmarked in a controlled test environment (**Chrome headless `1440×1000` viewport, DPR `1`, Intel(R) UHD Graphics via ANGLE D3D11**, fixed scanning stage across three consecutive 30-second measurement runs; see [PERFORMANCE_BEFORE_AFTER.md](docs/improvement-07/PERFORMANCE_BEFORE_AFTER.md)):

| Metric (Tested Environment) | Before | After |
|---|---|---|
| **Median FPS** | `12.60` | `29.96` |
| **Median Frame Time** | `83.4 ms` | `8.4 ms` |
| **P95 Frame Time** | `141.6 ms` | `99.9 ms` |
| **P99 Frame Time** | `150.0 ms` | `124.9 ms` |
| **Allocated Geometries / Textures** | `427` / `177` | `348` / `175` |

Key optimizations included deferring WebGL rendering until initial model loading/static batching completes, avoiding redundant blank-screen canvas uploads, dirty-checking compact 3D monitor updates, and skipping simulation/display work while paused.

> **Important Caveat:** Performance depends heavily on GPU, CPU, browser version, and driver scheduling. Frame pacing remains uneven at P95/P99 (`99.9 ms` / `124.9 ms` in the tested Intel UHD setup), and **no universal FPS (such as a guaranteed 30 FPS) is claimed across all computers**.

---

## Important Limitations

- **Synthetic Patient Data:** All vital signs, trend plots, warning thresholds, and ECG/Pleth/Respiratory waveforms are centrally generated synthetic simulation values—not real medical sensor readings.
- **Illustrative Scanner & Anatomy:** The overhead scanner carriage, cyan beam, and anatomical overlay are visual 3D simulations, not actual CT, MRI, or X-ray imaging, and perform **no clinical diagnosis**.
- **Schematic Emergency Map:** The emergency route panel displays a local fictional 4.35 km grid and animated marker; it does **not** provide live GPS tracking, traffic data, real hospital dispatch, or real ambulance routing.
- **Approximate Spatial Measurements:** Reported dimensions use world-space axis-aligned bounding boxes (AABB) of 3D model envelopes and are **not** certified physical clearances, usable cabin volume figures, or collision-verified tolerances.
- **Software-Only Scope:** No real medical devices, IoT hardware, AI diagnostic engines, clinical validation, or hospital API integrations are implemented. Also note that the patient remains stationary on the stretcher (procedural patient-entry transfer is not implemented as a validated animation).

---

## Future Scope

The following enhancements represent proposed future directions and are **not currently implemented**:

1. **AI-Assisted Decision Support:** Researching validated triage and decision-support overlays on top of structured patient telemetry.
2. **Real GPS and Traffic Integration:** Replacing the fictional schematic map with live geospatial routing, ETA modeling, and traffic-aware dispatch visualization.
3. **Real Sensor and IoT Integration:** Connecting physical patient monitoring hardware and medical telemetry streams, subject to safety and clinical validation.
4. **Vehicle Health Monitoring:** Adding synthetic or sensor-backed vehicle diagnostics and predictive maintenance telemetry for the ambulance chassis.
5. **Hospital Dashboard and Patient Handoff:** Extending the simulation to an interactive hospital receiving view and pre-arrival handoff workflow, subject to clinical and regulatory approvals.

---

## Project Team and Guide

**Project Guide:**  
Dr. Ch. V. V. Ramana  
Associate Professor  
Department of BS&H  

**Team Members:**
- **A. Vagdevi** — `24L31A5413`
- **M. Chandu Naik** — `24L31A5425`
- **G. Kishore** — `24L31A5446`
- **G. Tharakesh** — `24L31A5447`
- **J. Jeevan Surya** — `24L31A5461`

---

## License

No license has been specified for this repository. All project rights remain with the project authors and institution unless a separate license file is added.
