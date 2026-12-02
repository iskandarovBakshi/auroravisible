import { FAR, MID, NEAR, Ridge } from '../primitives';
import type { Point } from '../sky';

const MOUNTAINS = [
  [0, 200], [160, 170], [300, 195], [460, 150], [620, 185], [760, 160], [900, 190], [1050, 145],
  [1200, 180], [1360, 155], [1600, 190],
] as const;
const VALLEY = [[0, 262], [350, 240], [700, 255], [1000, 238], [1350, 258], [1600, 245]] as const;
const KNOLL = [[0, 330], [500, 315], [760, 292], [880, 290], [1100, 312], [1600, 330]] as const;

/** Mountains, a valley and a foreground knoll whose summit sits near x 820, y 291. */
export function Horizon({ knoll = KNOLL }: { knoll?: readonly Point[] }) {
  return (
    <>
      <Ridge points={MOUNTAINS} fill={FAR} />
      <Ridge points={VALLEY} fill={MID} smooth />
      <Ridge points={knoll} fill={NEAR} smooth />
    </>
  );
}

