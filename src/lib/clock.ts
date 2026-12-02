/** "Now" for page rendering. FIXED_NOW (ISO) pins the clock for deterministic e2e runs. */
export function currentTime(): Date {
  const fixed = process.env.FIXED_NOW;
  return fixed ? new Date(fixed) : new Date();
}
