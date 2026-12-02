/**
 * Bake coastlines for the SVG maps from Natural Earth land polygons
 * (public domain):
 *  - ne_50m_land -> the polar aurora-oval view (north of 38°N)
 *  - ne_10m_land + ne_10m_lakes -> each destination's local sky map
 *
 * Run manually: pnpm build:maps
 * Downloads are cached in .cache/ (gitignored); the output JSON is
 * committed at src/data/generated/map-geometry.json.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
// @ts-expect-error mapshaper ships no type declarations
import mapshaper from 'mapshaper';
import { DESTINATIONS } from '../src/data/destinations';
import { mapBoundsFor } from '../src/lib/maps/grid';
import {
  densifyRing,
  localProject,
  localSize,
  polarProject,
  ringsToLines,
  ringsToPath,
  type LonLat,
} from '../src/lib/maps/projection';
import { ARCTIC_LAND_SRC, LOCAL_MAP_WIDTH, type MapGeometry } from '../src/lib/maps/geometry';
import { POLAR_SIZE } from '../src/lib/maps/projection';

const NE_URL = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson';
const CACHE_DIR = '.cache';
const OUT_FILE = 'src/data/generated/map-geometry.json';
const ARCTIC_LAND_FILE = `public${ARCTIC_LAND_SRC}`;
/** Baked colours: an external SVG can't read CSS variables. Keep in sync
 *  with --night-600 (land) and --ice-faint (coast) in src/styles/tokens.css. */
const LAND_FILL = '#313c63';
const COAST_STROKE = '#808ca8';
/** Clip below the disc rim (45°N) so clip edges never show. */
const POLAR_CLIP_LAT = 38;
const POLAR_SIMPLIFY_M = 15000;
/** Islands smaller than this (m², ~Hiiumaa) vanish at polar scale anyway. */
const POLAR_MIN_ISLAND_M2 = 1.5e9;
const LOCAL_SIMPLIFY_M = 120;
/** Clip a little outside the map so coast edges run off the frame. */
const LOCAL_CLIP_PAD_DEG = 0.1;
const DENSIFY_STEP_DEG = 2;

async function landGeoJson(name: string): Promise<string> {
  const path = `${CACHE_DIR}/${name}.geojson`;
  if (!existsSync(path)) {
    await mkdir(CACHE_DIR, { recursive: true });
    const res = await fetch(`${NE_URL}/${name}.geojson`);
    if (!res.ok) throw new Error(`Natural Earth ${name}: HTTP ${res.status}`);
    await writeFile(path, await res.text());
  }
  return readFile(path, 'utf8');
}

interface Geometry {
  type: 'Polygon' | 'MultiPolygon';
  coordinates: LonLat[][] | LonLat[][][];
}

async function clippedRings(source: string, bbox: number[], simplifyM: number, extra = ''): Promise<LonLat[][]> {
  const out = await mapshaper.applyCommands(
    `-i in.json -clip bbox=${bbox.join(',')} ${extra} -simplify interval=${simplifyM} keep-shapes -o out.json format=geojson geojson-type=FeatureCollection precision=0.0001`,
    { 'in.json': source },
  );
  const fc = JSON.parse(String(out['out.json'])) as { features: { geometry: Geometry | null }[] };
  return fc.features.flatMap(({ geometry }) => {
    if (!geometry) return [];
    const polygons = geometry.type === 'Polygon' ? [geometry.coordinates as LonLat[][]] : (geometry.coordinates as LonLat[][][]);
    return polygons.flat();
  });
}

async function main() {
  const [land50, land10, lakes10] = await Promise.all([
    landGeoJson('ne_50m_land'),
    landGeoJson('ne_10m_land'),
    landGeoJson('ne_10m_lakes'),
  ]);

  const polarRings = await clippedRings(
    land50,
    [-180, POLAR_CLIP_LAT, 180, 90],
    POLAR_SIMPLIFY_M,
    `-filter-islands min-area=${POLAR_MIN_ISLAND_M2}`,
  );
  const polarDense = polarRings.map((r) => densifyRing(r, DENSIFY_STEP_DEG));
  const polarXY = ([lon, lat]: LonLat) => polarProject({ lat, lon });
  const arctic = ringsToPath(polarDense, polarXY);
  // Outline real coast only: skip edges the clip or the ±180° split created.
  const onSeam = (v: number, edge: number) => Math.abs(Math.abs(v) - edge) < 1e-6;
  const arcticCoast = ringsToLines(
    polarDense,
    polarXY,
    (a, b) => !(onSeam(a[0], 180) && onSeam(b[0], 180)) && !(onSeam(a[1], POLAR_CLIP_LAT) && onSeam(b[1], POLAR_CLIP_LAT)),
  );

  const local: MapGeometry['local'] = {};
  for (const destination of DESTINATIONS) {
    const bounds = mapBoundsFor(destination);
    const p = LOCAL_CLIP_PAD_DEG;
    const bbox = [bounds.west - p, bounds.south - p, bounds.east + p, bounds.north + p];
    const project = ([lon, lat]: LonLat) => localProject({ lat, lon }, bounds, LOCAL_MAP_WIDTH);
    const [landRings, lakeRings] = await Promise.all([
      clippedRings(land10, bbox, LOCAL_SIMPLIFY_M),
      clippedRings(lakes10, bbox, LOCAL_SIMPLIFY_M),
    ]);
    const { width, height } = localSize(bounds, LOCAL_MAP_WIDTH);
    local[destination.slug] = {
      bounds,
      width,
      height: Math.round(height * 10) / 10,
      d: ringsToPath(landRings, project),
      lakes: ringsToPath(lakeRings, project),
    };
    console.log(`${destination.slug}: ${landRings.length} land, ${lakeRings.length} lake rings`);
  }

  const geometry: MapGeometry = { local };
  await writeFile(OUT_FILE, `${JSON.stringify(geometry)}\n`);

  const arcticSvg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${POLAR_SIZE} ${POLAR_SIZE}">` +
    `<path d="${arctic}" fill="${LAND_FILL}"/>` +
    `<path d="${arcticCoast}" fill="none" stroke="${COAST_STROKE}" stroke-opacity="0.45" stroke-width="1.2" stroke-linejoin="round"/>` +
    `</svg>\n`;
  await mkdir(ARCTIC_LAND_FILE.slice(0, ARCTIC_LAND_FILE.lastIndexOf('/')), { recursive: true });
  await writeFile(ARCTIC_LAND_FILE, arcticSvg);
  console.log(`local -> ${OUT_FILE}; arctic land (${arcticSvg.length} B) -> ${ARCTIC_LAND_FILE}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
