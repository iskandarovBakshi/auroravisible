'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import styles from './DestinationBoard.module.css';

/** A slide counts as current once this much of it is in view. */
const VISIBLE_THRESHOLD = 0.6;

interface BoardCarouselProps {
  count: number;
  labels: { prev: string; next: string };
  children: ReactNode;
}

/**
 * Mobile swipe wrapper for the board's <ol>: CSS does the scrolling and
 * snapping; this tracks the slide in view for the "1/8" counter and gives
 * swipe a button alternative.
 */
export function BoardCarousel({ count, labels, children }: BoardCarouselProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const list = ref.current?.querySelector('ol');
    if (!list) return;
    const slides = Array.from(list.children);
    const observer = new IntersectionObserver(
      (records) => {
        const current = records.find((record) => record.isIntersecting);
        if (current) setIndex(slides.indexOf(current.target));
      },
      { root: list, threshold: VISIBLE_THRESHOLD },
    );
    slides.forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, []);

  const goTo = (target: number) => {
    const slide = ref.current?.querySelector('ol')?.children[target];
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    slide?.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'nearest', inline: 'start' });
  };

  return (
    <div ref={ref} className={styles.carousel}>
      {children}
      <div className={styles.pager}>
        <button
          type="button"
          className={styles.pagerButton}
          aria-label={labels.prev}
          disabled={index === 0}
          onClick={() => goTo(index - 1)}
        >
          <span aria-hidden="true" className="flip-rtl">‹</span>
        </button>
        <p className={styles.counter} aria-hidden="true" data-testid="board-counter">
          {index + 1}/{count}
        </p>
        <button
          type="button"
          className={styles.pagerButton}
          aria-label={labels.next}
          disabled={index === count - 1}
          onClick={() => goTo(index + 1)}
        >
          <span aria-hidden="true" className="flip-rtl">›</span>
        </button>
      </div>
    </div>
  );
}
