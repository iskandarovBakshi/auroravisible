import { describe, test, expect } from 'vitest';
import { NextRequest } from 'next/server';
import { middleware } from '@/middleware';

function run(url: string) {
  return middleware(new NextRequest(url, { headers: { host: new URL(url).host } }));
}

describe('middleware host canonicalization', () => {
  test('redirects www to the apex domain, keeping path and query', () => {
    const res = run('https://www.auroravisible.com/de/abisko?x=1');
    expect(res.status).toBe(308);
    expect(res.headers.get('location')).toBe('https://auroravisible.com/de/abisko?x=1');
  });

  test('uses the Host header, not the internal request URL', () => {
    const req = new NextRequest('http://localhost:3000/abisko', {
      headers: { host: 'www.auroravisible.com' },
    });
    const res = middleware(req);
    expect(res.status).toBe(308);
    expect(res.headers.get('location')).toBe('http://auroravisible.com/abisko');
  });

  test('leaves apex requests to the locale routing', () => {
    const res = run('https://auroravisible.com/abisko');
    expect(res.status).toBe(200);
    expect(res.headers.get('x-middleware-rewrite')).toBe('https://auroravisible.com/en/abisko');
  });
});
