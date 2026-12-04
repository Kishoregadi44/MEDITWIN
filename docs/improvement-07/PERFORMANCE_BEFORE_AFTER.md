# Performance before / after — 2026-12-03

## Reproduction

Run npm run dev in ThreeJS_DigitalTwin, then node tests/07-benchmark.mjs after. Before measurements were taken before edits and are immutable evidence in docs/evidence/07/before-benchmark.json. To repeat the old implementation use the saved source checkpoint separately; do not overwrite current work.

Both runs: same computer, Chrome 158 headless, 1440x1000 viewport, device scale 1, actual renderer DPR 1 and drawing buffer 1030x887; Daniel, SCANNING at simulation time 22 s, camera [0,2.2,-4.25]. Five-second warmup, three consecutive 30-second RAF measurement periods, no screenshots during measurement. The harness holds simulation time constant to compare the identical rendered stage; it still invokes the running update/render path. Separate 10-second arm-stage and paused samples are not three-run benchmarks. Initial rendering sampled 5 seconds after ready. No second Vite server was started. Power, thermal load and other system processes were not controlled.

Actual WebGL renderer: ANGLE (Intel, Intel(R) UHD Graphics (0x0000A78B) Direct3D11 vs_5_0 ps_5_0, D3D11). These are Intel UHD results, NOT RTX 2050/3050 results.

| Run | FPS | Median frame ms | P95 ms | P99 ms | Longest ms |
|---|---:|---:|---:|---:|---:|
| Before 1 | 14.26 | 66.60 | 124.90 | 126.60 | 133.30 |
| Before 2 | 11.79 | 83.40 | 166.50 | 191.60 | 208.20 |
| Before 3 | 12.60 | 94.60 | 141.60 | 150.00 | 166.50 |
| After 1 | 29.85 | 8.40 | 100.00 | 125.00 | 149.90 |
| After 2 | 29.96 | 8.40 | 99.90 | 124.90 | 158.20 |
| After 3 | 31.33 | 8.40 | 91.70 | 108.30 | 266.50 |

| Median of three runs | Before | After |
|---|---:|---:|
| fps | 12.60 | 29.96 |
| medianMs | 83.40 | 8.40 |
| p95Ms | 141.60 | 99.90 |
| p99Ms | 150.00 | 124.90 |
| maxMs | 166.50 | 158.20 |
| renderSubmissionMs | 6.35 | 2.78 |
| drawCalls | 296.00 | 296.00 |
| triangles | 654730.00 | 654730.00 |
| Allocated geometries | 427 | 348 |
| Allocated textures | 177 | 175 |
| Logical texture estimate, MiB | 1970.37 | 1970.37 |

Logical texture estimate counts unique texture UUIDs, assumes RGBA8 and 4/3 mip overhead. It is NOT measured VRAM: 390 referenced texture objects (365 at 1024x1024, 7 at 512x512, 1 at 256x256, 10 at 64x64, 2 at 128x128, 4 at 1024x640, 1 at 512x128) share sources and renderer allocations; actual GPU texture count is much lower. Compression, shared images and render targets make this only an indicative upper estimate. No textures were downscaled or recompressed.

| Separate sample | Before | After |
|---|---:|---:|
| Navigation to ready, ms | 22349 | 10089 |
| First 5 seconds FPS | 18.92 | 87.95 |
| Arm activity FPS (time held at 35 s) | 11.97 | 34.02 |
| Paused arm inspection FPS | Not available before | 42.42 |
| Paused P95 frame ms | Not available before | 25.20 |

Loading timings include differing cache/system conditions and are not a controlled download-speed comparison. Fixed-stage simulationUpdateMs values in the benchmark JSON are zero because the fixed-time harness replaces that wrapper; they are NOT proof simulation has zero CPU cost. Initial simulation-only CPU timing was 0.02 ms before and 0.02 ms after. New runtime telemetry measures the full update block separately: paused edge test 0.04 ms update and 4.29 ms render submission. CPU submission is not GPU execution; no GPU timer-query profiling was performed.

## FPS discrepancy and findings

The previous screenshot's 5 FPS was a short-window UI reading, whereas 25.45 FPS came from a warmed, held-stage benchmark. The old counter counted actual render-loop callbacks including partially loaded scenes, and displayed the preceding completed ~1-second sample. Startup, texture upload/compilation, patient changes and expensive diagnostic/raycast operations can cause genuine stalls. The exact historical 5-FPS event cannot be reconstructed; it is not dismissed as a display error. In this session the old held-stage median was 12.60 FPS, demonstrating real machine/run variability. New counter excludes non-rendered loading frames, labels a 1-second rendered-frame estimate, and exposes a rolling 5-second distribution. A screenshot still can legitimately show a poor recent sample after intensive QA.

Source inspection found rendering during sequential loading uploaded meshes later removed by static batching/derived-material setup. Deferring rendering until ready reduced observed allocations 427→348 geometries and 177→175 textures. Redundant blank-screen uploads and unchanged compact-monitor repaints were removed; trend plots redraw only when open and their sample changes. Both causes are supported by source inspection and allocation counts, but the experiment does not isolate each optimization's independent FPS contribution.

The median improved to 29.96 FPS with identical visible geometry/light quality and render dimensions. P95 remains about 99.90 ms, and the worst after frame was 266.50 ms. Stable 30 FPS / smooth pacing is NOT achieved. Render submission cost is only part of frame time; GPU/driver scheduling, texture-upload cost and resource pressure remain candidates, not proven sole bottlenecks. No adaptive resolution or automatic quality degradation was introduced.
