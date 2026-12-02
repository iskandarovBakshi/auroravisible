import { describe, test, expect } from 'vitest';
import robots from '@/app/robots';

describe('robots', () => {
  test('keeps crawlers off RSC prefetch payloads', () => {
    const { rules } = robots();
    const rule = Array.isArray(rules) ? rules[0] : rules;
    expect(rule.allow).toBe('/');
    expect(rule.disallow).toContain('/*?_rsc=');
    expect(rule.disallow).toContain('/*&_rsc=');
  });
});
