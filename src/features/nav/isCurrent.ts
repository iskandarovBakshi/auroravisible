/** Sections that belong to the Destinations tab besides its own list page. */
const DESTINATION_SECTIONS = ['/compare'];

const within = (path: string, base: string): boolean =>
  path === base || path.startsWith(`${base}/`);

/**
 * Whether a nav item is the current section for an (unprefixed) path.
 * Destination pages live at the root ("/tromso", "/tromso/march"), so the
 * Destinations tab takes the known slugs to claim them.
 */
export function isCurrent(path: string, itemPath: string, destinationSlugs: readonly string[]): boolean {
  if (itemPath === '/') return path === '/';
  if (itemPath === '/destinations') {
    return [itemPath, ...DESTINATION_SECTIONS, ...destinationSlugs.map((slug) => `/${slug}`)].some(
      (base) => within(path, base),
    );
  }
  return within(path, itemPath);
}
