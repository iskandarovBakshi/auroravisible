import { describe, test, expect } from 'vitest';
import { SHIPPED_LOCALES } from '@/i18n/locales';
import { getMessages } from '@/i18n';
import { NOT_FOUND_COPY } from '@/i18n/notFoundCopy';

describe('NOT_FOUND_COPY', () => {
  // The 404 boundary is a client component and must not import the full
  // catalogs; this keeps the standalone copy in sync with them.
  test.each([...SHIPPED_LOCALES])('%s matches the catalog notFound strings', (locale) => {
    expect(NOT_FOUND_COPY[locale]).toEqual(getMessages(locale).notFound);
  });
});
