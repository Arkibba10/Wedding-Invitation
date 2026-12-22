import { useEffect, useState } from 'react';

/**
 * Resolves once the web fonts are ready (or after a safety timeout), never
 * earlier than `minDelay` ms so the opening never flashes.
 */
export function useFontsReady(minDelay = 700, timeout = 2800): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const startedAt = performance.now();

    const finish = () => {
      if (cancelled) return;
      const elapsed = performance.now() - startedAt;
      const wait = Math.max(0, minDelay - elapsed);
      window.setTimeout(() => {
        if (!cancelled) setReady(true);
      }, wait);
    };

    const safety = window.setTimeout(finish, timeout);

    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => {
        window.clearTimeout(safety);
        finish();
      });
    } else {
      window.clearTimeout(safety);
      finish();
    }

    return () => {
      cancelled = true;
      window.clearTimeout(safety);
    };
  }, [minDelay, timeout]);

  return ready;
}
