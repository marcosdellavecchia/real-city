export const TYPEFACES = {
  sans: 'Arial, sans-serif',
  grotesk: '"Real Grotesk", Arial, sans-serif',
  condensed: '"Real Condensed", Arial, sans-serif',
  mono: '"Real Mono", monospace',
  serif: '"Real Serif", Georgia, serif',
};
export function typeface(settings) {
  return settings.typeface === 'sans' && settings.letterFont === 'mono' ? TYPEFACES.mono : TYPEFACES[settings.typeface] || TYPEFACES.sans;
}
export function screenAspect(sign) {
  return sign.mount === 'wrap' ? wrapDimensions(sign).perimeter / sign.height : sign.width / sign.height;
}
export function wrapDimensions(sign) {
  const width = sign.width + 2 * sign.offset + .12;
  const depth = sign.wrapDepth + 2 * sign.offset + .12;
  return { width, depth, perimeter: 2 * (width + depth) };
}
export function wrapMediaLayout(sign, sourceAspect = sign.mediaAspect) {
  const { perimeter } = wrapDimensions(sign);
  const tileWidth = sign.height * sourceAspect;
  const repeats = perimeter / tileWidth;
  return { perimeter, tileWidth, repeats, offset: (sign.wrapOffset || 0) * tileWidth };
}
export function fitWrapMedia(sign, copies = 1) {
  return { height: Math.max(4, Math.min(220, wrapDimensions(sign).perimeter / (sign.mediaAspect * copies))), wrapOffset: 0, lockAspect: false };
}
// A single scale in both axes. Remaining circumference repeats the same frame;
// only the last copy is cut at the rear corner, never stretched to close the loop.
export function paintWrapMedia(context, source, sign, width, height) {
  const sourceWidth = source.videoWidth || source.naturalWidth || source.width;
  const sourceHeight = source.videoHeight || source.naturalHeight || source.height;
  if (!sourceWidth || !sourceHeight) return;
  const layout = wrapMediaLayout(sign, sourceWidth / sourceHeight);
  const pixelsPerMetre = width / layout.perimeter;
  const tileWidth = layout.tileWidth * pixelsPerMetre;
  const tileHeight = sign.height * pixelsPerMetre;
  for (let x = -layout.offset * pixelsPerMetre; x < width; x += tileWidth) {
    context.drawImage(source, x, (height - tileHeight) / 2, tileWidth, tileHeight);
  }
}
export function proportionPatch(sign, field, value) {
  const patch = { [field]: value };
  if (sign.mount === 'wrap') return field === 'aspectPreset' && value === 'source' ? fitWrapMedia(sign) : patch;
  let ratio = sign.aspectRatio || sign.width / sign.height;
  if (field === 'aspectPreset') {
    if (value === 'free') return { aspectPreset: value, lockAspect: false };
    ratio = value === 'source' ? sign.mediaAspect || ratio : Number(value);
    return { aspectPreset: value, aspectRatio: ratio, lockAspect: true, height: sign.width / ratio };
  }
  if (field === 'lockAspect' && value) return { ...patch, aspectRatio: sign.width / sign.height, aspectPreset: 'custom' };
  if (sign.lockAspect && field === 'width') patch.height = value / ratio;
  if (sign.lockAspect && field === 'height') { patch.width = value * ratio; patch.fitWidth = false; }
  return patch;
}
export function rasterAmount(settings, time) {
  if (settings.mode === 'raster') return 1;
  if (settings.mode === 'original') return 0;
  const t = Math.min(1, Math.max(0, (time - settings.delay) / Math.max(.05, settings.duration)));
  return 1 - t * t * (3 - 2 * t);
}
export const DEFAULT_GRID = { mode: 'intro', delay: 4, duration: 2, ink: '#004eea', paper: '#010116', pitch: 8.5, shape: 'mixed', contrast: 1.87, brightness: .19, markSize: .98 };
// Same number of cells along the short edge at any aspect ratio, DPR or quality.
export const GRID_REFERENCE = 1080;
export function gridPixelPitch(settings, width, height) {
  return settings.pitch * Math.min(width, height) / GRID_REFERENCE;
}
export function gridSettings(value = {}) {
  const grid = { ...DEFAULT_GRID, ...value };
  if (!['intro', 'raster', 'original'].includes(grid.mode)) grid.mode = 'intro';
  for (const [key, min, max] of [['delay',0,30],['duration',.1,10],['pitch',2,24]]) {
    grid[key] = Math.min(max, Math.max(min, Number.isFinite(grid[key]) ? grid[key] : DEFAULT_GRID[key]));
  }
  return grid;
}
