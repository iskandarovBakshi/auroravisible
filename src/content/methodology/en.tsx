export const META_EN = {
  title: 'How the Scores Work',
  description:
    'The full formula behind every aurora visibility score on this site: darkness, geomagnetic activity, cloud cover and moonlight, with data sources and limits.',
};

export function MethodologyEn() {
  return (
    <>
      <section aria-labelledby="method-heading">
        <h1 id="method-heading">How the scores work</h1>
        <p>
          Every score on this site comes from one transparent formula: no machine learning, no
          hidden weights, nothing you could not recompute yourself. Four conditions have to
          cooperate for you to see the aurora, so the score multiplies four factors, each scaled
          0 to 1:
        </p>
        <h2>Dark sky</h2>
        <p>
          Full value when the sun is 10° or more below the horizon, zero when it is higher than
          4° below. During the midnight-sun months this factor is zero all night, which is why
          whole summer months score 0% whatever the sun is doing.
        </p>
        <h2>Solar activity</h2>
        <p>
          NOAA&apos;s forecast Kp index compared with each destination&apos;s threshold, the Kp
          at which the auroral oval typically reaches that latitude (Yellowknife needs about 0.5,
          Reykjavík about 2). The ramp is soft: a bit below threshold can still mean lights low on
          the northern horizon.
        </p>
        <h2>Clear sky</h2>
        <p>
          Hourly cloud forecasts, with low cloud blocking fully, mid-level cloud at 70% and thin
          cirrus at 30%. This factor kills more aurora nights than anything else.
        </p>
        <h2>Moonlight</h2>
        <p>
          A full moon above the horizon dims the score by up to a quarter. It never zeroes a
          night. Strong displays shine straight through moonlight.
        </p>
        <h2>The night score</h2>
        <p>
          Each 3-hour block of the night gets its own score; the night&apos;s headline number is
          the best block, because one good window is all you need. The weakest factor becomes the
          plain-language reason, because &quot;clouds are the problem&quot; beats a mystery number.
        </p>
      </section>
      <section aria-labelledby="monthly-heading">
        <h2 id="monthly-heading">Monthly odds</h2>
        <p>
          The best-time pages multiply two independent, destination-specific probabilities: the
          share of days each calendar month with geomagnetic activity above the local threshold
          (from GFZ Potsdam&apos;s Kp record, 1996–2025, about 2.7 solar cycles, so no single
          cycle phase skews a month), and the share of nights offering at least one dark hour
          under 40% cloud (hourly reanalysis, 2015–2024). Months without astronomical darkness
          are zero by definition.
        </p>
      </section>
      <section aria-labelledby="limits-heading">
        <h2 id="limits-heading">Honest limits</h2>
        <p>
          Kp forecasts are only detailed about three days out; nights four to seven lean on
          NOAA&apos;s rough 27-day outlook and are labelled accordingly. Substorms, the bursts
          that actually paint the sky, are not predictable hours ahead by anyone. Treat a high
          score as &quot;be outside and looking&quot;, not a guarantee, and a low score as
          &quot;sleep well&quot;, not a ban.
        </p>
        <h2>Data sources</h2>
        <p>
          Kp forecast and 27-day outlook: <a href="https://www.swpc.noaa.gov/" target="_blank" rel="noopener">NOAA Space Weather
          Prediction Center</a>. Historical Kp: <a href="https://kp.gfz.de/" target="_blank" rel="noopener">GFZ German Research
          Centre for Geosciences</a>. Cloud and weather, current and historical:{' '}
          <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>. Sun and moon positions are computed
          astronomically.
        </p>
      </section>
    </>
  );
}
