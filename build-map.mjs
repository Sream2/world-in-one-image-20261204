// Rasterize Natural Earth country outlines (countries.geo.json) into a dotted
// world map and inject it as inline SVG into index.html, with story pins.
// Usage: node build-map.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const gj = JSON.parse(readFileSync(join(here, 'countries.geo.json'), 'utf8'));

const polys = [];
for (const f of gj.features) {
  const g = f.geometry;
  if (!g) continue;
  if (g.type === 'Polygon') polys.push(g.coordinates);
  else if (g.type === 'MultiPolygon') for (const p of g.coordinates) polys.push(p);
}

function inRing(x, y, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function inPoly(x, y, poly) {
  if (!inRing(x, y, poly[0])) return false;
  for (let k = 1; k < poly.length; k++) if (inRing(x, y, poly[k])) return false;
  return true;
}

// Equirectangular grid, cropped to the inhabited latitudes.
const COLS = 96, ROWS = 26, LON0 = -180, LON1 = 180, LAT1 = 72, LAT0 = -36;
const dots = [];
for (let r = 0; r < ROWS; r++) {
  const lat = LAT1 - (r + 0.5) * (LAT1 - LAT0) / ROWS;
  for (let c = 0; c < COLS; c++) {
    const lon = LON0 + (c + 0.5) * (LON1 - LON0) / COLS;
    if (polys.some(p => inPoly(lon, lat, p))) dots.push([c, r]);
  }
}

const X = lon => (lon - LON0) / (LON1 - LON0) * COLS;
const Y = lat => (LAT1 - lat) / (LAT1 - LAT0) * ROWS;

let svg = `<svg viewBox="0 0 ${COLS} ${ROWS}" width="100%" xmlns="http://www.w3.org/2000/svg">`;
for (const [c, r] of dots) svg += `<circle cx="${c + 0.5}" cy="${r + 0.5}" r="0.44" fill="#93865f"/>`;

// [name, lon, lat, label dx, label dy, text-anchor]
const pins = [
  ['KYIV', 30.5, 50.4, -1.2, -2.0, 'end'],
  ['GENEVA', 6.1, 46.2, -1.2, 0.6, 'end'],
  ['GAZA', 34.3, 31.4, -1.2, 1.6, 'end'],
  ['HORMUZ', 56.5, 26.5, 1.4, 0.6, 'start'],
  ['SUDAN', 32.5, 15.5, 0, 2.9, 'middle'],
  ['WASHINGTON', -77, 38.9, 0, 3.1, 'middle'],
  ['TIANJIN', 117.2, 39.1, 1.4, -1.6, 'start'],
];
for (const [name, lon, lat, dx, dy, anchor] of pins) {
  const x = X(lon), y = Y(lat);
  svg += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.15" fill="#b91c1c" stroke="#f6f1e5" stroke-width="0.35"/>`;
  svg += `<text x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" font-size="2.3" font-weight="700" fill="#171512" text-anchor="${anchor}" font-family="Noto Sans, sans-serif">${name}</text>`;
}
svg += '</svg>';

const htmlPath = join(here, 'index.html');
const html = readFileSync(htmlPath, 'utf8');
if (!/<div id="map">[\s\S]*?<\/div>/.test(html)) throw new Error('map div not found in index.html');
writeFileSync(htmlPath, html.replace(/<div id="map">[\s\S]*?<\/div>/, `<div id="map">${svg}</div>`));
console.log(`map: ${dots.length} dots, ${pins.length} pins -> index.html`);
