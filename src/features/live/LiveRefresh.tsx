'use client';

import { startTransition, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { shouldRefresh, type RefreshCheck } from './refreshPolicy';

/** How often the refresh policy is consulted. */
const TICK_MS = 60_000;

/**
 * Keeps a data page current without a reload: re-fetches its server
 * components in place (client state such as sliders survives). Renders
 * nothing; mount once on pages whose data revalidates.
 */
export function LiveRefresh() {
  const router = useRouter();
  const lastMs = useRef(Date.now());

  useEffect(() => {
    const check = (reason: RefreshCheck['reason']) => {
      const nowMs = Date.now();
      const due = shouldRefresh({
        nowMs,
        lastMs: lastMs.current,
        visible: document.visibilityState === 'visible',
        online: navigator.onLine,
        reason,
      });
      if (!due) return;
      lastMs.current = nowMs;
      startTransition(() => router.refresh());
    };
    const onTick = () => check('interval');
    const onReturn = () => check('return');

    const timer = window.setInterval(onTick, TICK_MS);
    document.addEventListener('visibilitychange', onReturn);
    window.addEventListener('online', onReturn);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onReturn);
      window.removeEventListener('online', onReturn);
    };
  }, [router]);

  return null;
}
