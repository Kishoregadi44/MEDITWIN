# Known limitations

- Intel UHD/Chrome headless was tested, not RTX 2050/3050 hardware. Median scan FPS is 29.96, but P95 ~99.90 ms and worst frame 266.50 ms mean frame pacing is still uneven.
- Texture memory is an RGBA8 logical-object estimate, not VRAM. Shared source allocation, GPU execution time, thermal state and competing processes were not measured. No texture compression/downsampling or DPR reduction was introduced.
- Initial load timed out once in a browser test; fresh launch and retry passed. Precise cause of that isolated timeout was not established.
- Most freeze tests seek to representative stages. Eight real boundary transitions were tested; a full naturally timed cycle is recorded separately. Arrival freeze used a seeded route record, not a naturally timed hospital route in that matrix test.
- Visibility logic was tested by synthetic hidden/event injection; actual OS sleep/hibernation and physical tab switching remain manual tests.
- Asynchronous patient commit gating is implemented; its particular mid-network-load pause race was inspected but not separately forced by network throttling. Long soak/resource-leak testing remains pending. Model textures/source files were unchanged.
- Existing bounded interior camera is retained; inspection does not grant an unrestricted walkthrough. A paused transition temporarily suppresses the black fade only; the workflow timer is frozen. Resume restores the transition at the saved point.
- Four equipment popups were mouse-tested in paused scanning; not every device from every camera/stage. Existing measurement limitations (usable cabin/wall/door/swept arm clearances) remain.
- Performance details are optional and may require sidebar scrolling. The full monitoring/measurement contents remain scrollable. No screen-reader audit was performed.
- Medical readings, waveform shapes, equipment activity, warnings and hospital route remain fictional educational illustrations, with no medical device connection.
