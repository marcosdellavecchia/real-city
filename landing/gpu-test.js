// Before the intro, behind the loader: can this desktop render the live city
// smoothly? It renders the city at full quality from a few views (camera poses)
// and times each frame all the way through the GPU (a one-pixel read waits for
// the frame). The slowest view counts. Past MAX_FRAME_MS the recording (30 fps)
// plays smoother than the live city, so the launcher plays it instead.
// This is the only check: once the city runs, nothing measures it or lowers its quality.
const MAX_FRAME_MS = 33;

// A view is slow when two of its three frames are: a single slow frame is a hitch
// (garbage collection, the GPU process busy). A slow view ends the test, so a slow
// GPU reaches the video after two frames. It yields before each frame so the page
// keeps loading and responding.
export async function testCityGpu(engine, {views = [() => {}], cancelled = () => false} = {}) {
  const gl = engine.renderer.getContext(), pixel = new Uint8Array(4), began = performance.now();
  const finish = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
  let frameMs = 0;
  for (const view of views) {
    view(); // moves the camera and renders once, so uploads for the new view aren't timed
    const times = [];
    while (times.length < 3 && times.filter(ms => ms > MAX_FRAME_MS).length < 2) {
      await new Promise(resolve => setTimeout(resolve, 0));
      if (cancelled()) return null;
      finish();
      const start = performance.now();
      engine.renderPreviewFrame();
      finish();
      times.push(performance.now() - start);
    }
    frameMs = Math.max(frameMs, times.sort((a, b) => a - b)[1]); // the median of three, or the slower of two slow frames
    if (frameMs > MAX_FRAME_MS) break;
  }
  return {frameMs, ms: performance.now() - began, slow: frameMs > MAX_FRAME_MS};
}
