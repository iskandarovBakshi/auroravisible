import { TOURS_VISIBLE } from '@/lib/config';

export const META_EN = {
  title: 'Terms of Use',
  description: 'The terms that apply when you use Aurora Visible.',
};

export function TermsEn() {
  return (
    <section aria-labelledby="terms-heading">
      <h1 id="terms-heading">Terms of use</h1>
      <p>
        <em>Effective 12 October 2026.</em> By using auroravisible.com you agree to these terms.
        They are short, because the site is simple: it shows aurora visibility estimates for
        travel destinations.
      </p>

      <h2>Forecasts are estimates, not promises</h2>
      <p>
        Every score, verdict and chart on this site is a probabilistic estimate computed from
        public space-weather and weather data. The aurora is inherently unpredictable: a high
        score does not guarantee you will see it, and a low score does not guarantee you
        won&apos;t. How the scores are computed is documented openly on the{' '}
        <a href="/methodology">methodology page</a>.
      </p>
      <p>
        Do not treat the forecasts as professional advice. Decisions you make based on them
        (booking trips, tours, or travel) are yours alone, and we accept no
        liability for costs, losses or disappointment arising from them. The site and its content
        are provided &quot;as is&quot;, without warranties of any kind, and may be inaccurate,
        delayed or unavailable at any time.
      </p>

      {TOURS_VISIBLE && (
        <>
          <h2>Affiliate links</h2>
          <p>
            Some links to tour operators may earn this site a commission at no extra cost to you.
            Tours are chosen for reviews and usefulness, and commissions never influence a score or a
            verdict. Bookings happen entirely on the operator&apos;s platform under their own terms.
          </p>
        </>
      )}

      <h2>Data sources</h2>
      <p>
        Space-weather data comes from NOAA SWPC and GFZ Potsdam; weather data from Open-Meteo.
        This site is not affiliated with or endorsed by any of them, and their data remains
        subject to their own terms.
      </p>

      <h2>Content</h2>
      <p>
        The site&apos;s text, design and scoring presentation belong to the site operator. You may
        link to any page and quote reasonable excerpts with attribution; please do not republish
        whole pages or scrape the site at a disruptive rate.
      </p>

      <h2>Changes and contact</h2>
      <p>
        These terms may be updated; the current version always lives at this address. Questions:{' '}
        <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>. See also the{' '}
        <a href="/privacy">privacy policy</a>.
      </p>
    </section>
  );
}
