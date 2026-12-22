import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap';

/** Hairline gold progress bar along the top of the viewport. */
export function ScrollProgress({ active }: { active: boolean }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;
    const bar = barRef.current;
    if (!bar) return;

    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => gsap.set(bar, { scaleX: self.progress }),
    });

    return () => {
      trigger.kill();
    };
  }, [active]);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[44] h-[2px] origin-left scale-x-0 bg-gradient-to-r from-gold via-burgundy to-gold"
    />
  );
}
