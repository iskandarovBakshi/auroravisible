import { describe, test, expect } from 'vitest';
import { withAffiliate } from '@/lib/affiliates';

describe('withAffiliate', () => {
  test('tags GetYourGuide links with the partner id and campaign', () => {
    const url = withAffiliate(
      'https://www.getyourguide.com/tromso-l32/northern-lights-tours-tc172/',
      'getyourguide',
    );
    expect(url).toContain('partner_id=FFVETYQ');
    expect(url).toContain('utm_medium=online_publisher');
    expect(url).toContain('cmp=auroravisible');
  });

  test('tags Viator links with pid, mcid and medium', () => {
    const url = withAffiliate(
      'https://www.viator.com/Tromso-tours/Northern-Lights-Tours/d4350-g12-c15828',
      'viator',
    );
    expect(url).toContain('pid=P00324986');
    expect(url).toContain('mcid=42383');
    expect(url).toContain('medium=link');
  });

  test('preserves existing query parameters', () => {
    const url = withAffiliate('https://www.viator.com/tours/x?foo=bar', 'viator');
    expect(url).toContain('foo=bar');
    expect(url).toContain('pid=P00324986');
    expect(url.match(/\?/g)).toHaveLength(1);
  });

  test('passes klook links through unchanged (no program yet)', () => {
    const url = 'https://www.klook.com/activity/151451-2-nights-aurora-viewing/';
    expect(withAffiliate(url, 'klook')).toBe(url);
  });
});
