'use client';

/** Last-resort boundary: replaces the root layout, so it owns <html>/<body>. */
export default function GlobalError() {
  return (
    <html lang="en">
      <body style={{ background: '#0f1426', color: '#e9eef8', fontFamily: 'sans-serif' }}>
        <main style={{ maxWidth: '36rem', margin: '20vh auto 0', padding: '0 1.5rem' }}>
          <h1>Something went wrong</h1>
          <p>
            Try reloading, or come back shortly;{' '}
            <a href="/" style={{ color: '#5ef0a8' }}>
              the tonight board
            </a>{' '}
            usually recovers first.
          </p>
        </main>
      </body>
    </html>
  );
}
