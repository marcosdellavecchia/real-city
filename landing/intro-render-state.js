// Keep camera travel, raster fade and resolution changes on one visible clock.
export function rasterElapsed(elapsed, delta, routeTime = null) {
  if (Number.isFinite(routeTime)) return Math.max(0, routeTime);
  return Math.max(0, elapsed || 0) + Math.max(0, Number.isFinite(delta) ? delta : 0);
}

export function createResolutionMonitor({enabled = true, maxFps = 0, renderScale = 1} = {}) {
  let start = null, frames = 0, done = !enabled;
  return {
    reset() { start = null; frames = 0; },
    sample(now, pixelRatio, introActive) {
      if (done) return null;
      // Measuring a moving intro also counts shader/decoder warmup. Never
      // reallocate the full-screen buffers while the raster is fading.
      if (introActive) { this.reset(); return null; }
      if (start === null) start = now;
      frames++;
      if (now - start < 3000) return null;
      done = true;
      const fps = (frames - 1) * 1000 / (now - start);
      const next = fps < (maxFps ? maxFps * .8 : 40)
        ? Math.min(pixelRatio, Math.max(.5 * renderScale, pixelRatio * .75))
        : pixelRatio;
      return {fps, pixelRatio: next};
    }
  };
}
