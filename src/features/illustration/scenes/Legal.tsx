import { FAR, NEAR, Ridge } from '../primitives';

const LOW = [[0, 270], [400, 252], [800, 262], [1200, 248], [1600, 266]] as const;
const SHORE = [[0, 322], [800, 312], [1600, 324]] as const;

/** A quiet sky over a low ridge, for the fine print. */
export function Legal() {
  return (
    <>
      <Ridge points={LOW} fill={FAR} smooth />
      <Ridge points={SHORE} fill={NEAR} smooth />
    </>
  );
}
