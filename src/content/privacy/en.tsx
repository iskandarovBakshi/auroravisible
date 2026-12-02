import { TOURS_VISIBLE } from '@/lib/config';

export const META_EN = {
  title: 'Privacy Policy',
  description: 'What data Aurora Visible collects (very little), and how it is used.',
};

export function PrivacyEn() {
  return (
    <section aria-labelledby="privacy-heading">
      <h1 id="privacy-heading">Privacy policy</h1>
      <p>
        <em>Effective 16 October 2026.</em> This site is built to need as little of your data as
        possible: there are no accounts, no sign-up forms, and the site itself sets no cookies.
      </p>

      <h2>What we collect</h2>
      <p>
        <strong>Anonymous usage statistics.</strong> We use Plausible Analytics, a cookieless,
        privacy-focused service. It records aggregate page views and referrers without cookies,
        without persistent identifiers, and without tracking you across sites. We cannot identify
        you from it.
      </p>
      <p>
        <strong>Server logs.</strong> The site is served by Cloudflare, which processes IP
        addresses and request metadata to deliver pages and protect against abuse, as any host
        does.
      </p>

      <h2>Third-party content</h2>
      <p>
        Some destination pages embed live webcams via YouTube&apos;s privacy-enhanced player
        (youtube-nocookie.com). If you play an embedded stream, YouTube may process data under{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">
          Google&apos;s privacy policy
        </a>
        .
      </p>
      {TOURS_VISIBLE && (
        <p>
          Links to tour operators (such as Viator or GetYourGuide) carry a partner tag so those
          platforms know the visit came from this site. Once you leave, their own privacy policies
          apply. See also the <a href="/terms">terms of use</a> for how affiliate links work.
        </p>
      )}

      <h2>What we do not do</h2>
      <p>
        We do not sell or share personal data, run advertising trackers, set cookies, profile
        visitors, or collect any information beyond what is described above.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy: <a href="mailto:privacy@auroravisible.com">privacy@auroravisible.com</a>.
      </p>
      <p>
        If this policy changes, the new version will be posted here with an updated effective
        date.
      </p>
    </section>
  );
}
