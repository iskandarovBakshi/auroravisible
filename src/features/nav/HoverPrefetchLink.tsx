'use client';

import Link from 'next/link';
import { useState, type ComponentProps } from 'react';

type HoverPrefetchLinkProps = Omit<ComponentProps<typeof Link>, 'prefetch'>;

/**
 * A Link that prefetches only once the visitor shows intent (hover, touch or
 * focus). For site-wide chrome links that would otherwise all prefetch on
 * every page load.
 */
export function HoverPrefetchLink({
  onMouseEnter,
  onTouchStart,
  onFocus,
  ...props
}: HoverPrefetchLinkProps) {
  const [isActive, setIsActive] = useState(false);

  return (
    <Link
      {...props}
      prefetch={isActive ? null : false}
      onMouseEnter={(e) => {
        setIsActive(true);
        onMouseEnter?.(e);
      }}
      onTouchStart={(e) => {
        setIsActive(true);
        onTouchStart?.(e);
      }}
      onFocus={(e) => {
        setIsActive(true);
        onFocus?.(e);
      }}
    />
  );
}
