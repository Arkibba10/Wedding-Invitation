import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { brideShortName, groomShortName } from '../config/wedding';
import { Monogram } from './decor/primitives';

/** Brief ivory curtain while the web fonts settle, so the opening never flashes. */
export function Preloader({ done, onHidden }: { done: boolean; onHidden: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const hiddenRef = useRef(false);

  useEffect(() => {
    if (!done) return;
    const root = rootRef.current;
    if (!root) return;

    const tween = gsap.to(root, {
      opacity: 0,
      duration: 0.65,
      ease: 'power2.inOut',
      onComplete: () => {
        if (hiddenRef.current) return;
        hiddenRef.current = true;
        onHidden();
      },
    });

    return () => {
      tween.kill();
    };
  }, [done, onHidden]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ivory"
      role="status"
      aria-live="polite"
      aria-label="Preparing your invitation"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#FFFDF9_0%,#FAF7F2_55%,#EFE3D2_100%)]" />
      <div className="relative flex flex-col items-center px-6 text-center">
        <div className="relative flex h-24 w-24 items-center justify-center">
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full animate-spin text-gold [animation-duration:2.4s] motion-reduce:animate-none"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="50" cy="50" r="46" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
            <circle
              cx="50"
              cy="50"
              r="46"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="60 230"
            />
          </svg>
          <Monogram className="h-14 w-14 text-lg" />
        </div>
        <p className="mt-6 font-script text-3xl text-burgundy sm:text-4xl">
          {brideShortName}{' '}
          <span className="font-display text-2xl italic text-gold-ink sm:text-3xl">&amp;</span>{' '}
          {groomShortName}
        </p>
        <p className="mt-2 font-label text-[0.6rem] font-medium uppercase tracking-[0.34em] text-gold-ink">
          Preparing your invitation
        </p>
      </div>
    </div>
  );
}
