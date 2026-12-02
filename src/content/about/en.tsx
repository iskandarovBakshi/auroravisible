import { TOURS_VISIBLE } from '@/lib/config';

export const META_EN = {
  title: 'About',
  description: 'Who runs Aurora Visible, and why it exists.',
};

export function AboutEn() {
  return (
    <section aria-labelledby="about-heading">
      <h1 id="about-heading">About this site</h1>
      <p>
        Aurora apps are built for space-weather enthusiasts: Kp indexes, solar wind speeds,
        magnetometer plots. Travelers ask a simpler question: <em>will I actually see it?</em>
        The answer depends as much on clouds, darkness and the moon as on the sun.
        This site exists to answer that one question plainly, for the places people actually fly
        to.
      </p>
      <p>
        It is built and run by one person. The scores are computed from public NOAA, GFZ and
        Open-Meteo data using a formula documented in full on the{' '}
        <a href="/methodology">methodology page</a>.
        {TOURS_VISIBLE &&
          ' Some tour links may earn a commission; they are chosen for reviews and usefulness, and they never move a score.'}
      </p>
      <p>
        Found a night where the score and the sky disagreed? That feedback improves the
        calibration, because the formula&apos;s constants are public and get tuned against real nights.
      </p>
    </section>
  );
}
