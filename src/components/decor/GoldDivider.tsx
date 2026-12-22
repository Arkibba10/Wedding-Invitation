import { useId, useLayoutEffect, useRef } from 'react';
import type { SVGProps } from 'react';
import { gsap } from '../../lib/gsap';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { cn } from '../../lib/cn';

interface GoldDividerProps extends SVGProps<SVGSVGElement> {
  /** Draws the divider when it scrolls into view. */
  draw?: boolean;
  /** Uses a wine centre fill so the diamond reads on dark panels. */
  onDark?: boolean;
}

/**
 * Ornamental gold-foil divider with a central diamond and curled flourishes.
 * When `draw` is set, the strokes are drawn on scroll via stroke-dashoffset.
 */
export function GoldDivider({ className, draw = false, onDark = false, ...props }: GoldDividerProps) {
  const ref = useRef<SVGSVGElement>(null);
  const reduced = usePrefersReducedMotion();
  const gradientId = `foil-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  useLayoutEffect(() => {
    if (!draw || reduced) return;
    const svg = ref.current;
    if (!svg) return;

    const ctx = gsap.context(() => {
      const paths = gsap.utils.toArray<SVGPathElement>('[data-divider-path]');
      const center = svg.querySelector('[data-divider-center]');
      const dots = gsap.utils.toArray<SVGCircleElement>('[data-divider-dot]');

      gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(center, { scale: 0, opacity: 0, transformOrigin: '50% 50%' });
      gsap.set(dots, { scale: 0, opacity: 0, transformOrigin: '50% 50%' });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: svg, start: 'top 90%', once: true },
      });

      tl.to(paths, { strokeDashoffset: 0, duration: 1.25, ease: 'power2.inOut', stagger: 0.09 })
        .to(center, { scale: 1, opacity: 1, duration: 0.75, ease: 'back.out(2.2)' }, 0.3)
        .to(dots, { scale: 1, opacity: 1, duration: 0.4, stagger: 0.06 }, 0.45);
    }, svg);

    return () => ctx.revert();
  }, [draw, reduced]);

  return (
    <svg
      ref={ref}
      viewBox="0 0 360 44"
      fill="none"
      className={cn('overflow-visible', className)}
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--color-gold)" />
          <stop offset="24%" stopColor="var(--color-gold-foil)" />
          <stop offset="50%" stopColor="var(--color-brass)" />
          <stop offset="76%" stopColor="var(--color-gold-foil)" />
          <stop offset="100%" stopColor="var(--color-gold)" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${gradientId})`} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <path data-divider-path pathLength={1} d="M14 22 H140" />
        <path data-divider-path pathLength={1} d="M220 22 H346" />
        <path data-divider-path pathLength={1} d="M140 22 C 146 12 158 11 157 19 C 156.4 24 150 24 150 20" />
        <path data-divider-path pathLength={1} d="M220 22 C 214 12 202 11 203 19 C 203.6 24 210 24 210 20" />
        <path data-divider-path pathLength={1} d="M154 22 C 157 17 162 17 163 22 C 162 27 157 27 154 22 Z" />
        <path data-divider-path pathLength={1} d="M206 22 C 203 17 198 17 197 22 C 198 27 203 27 206 22 Z" />
      </g>
      <g data-divider-center>
        <path
          d="M180 6 L194 22 L180 38 L166 22 Z"
          fill={onDark ? 'var(--color-wine)' : 'var(--color-cream)'}
          stroke={`url(#${gradientId})`}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="M180 14 L187 22 L180 30 L173 22 Z" fill={`url(#${gradientId})`} />
      </g>
      <circle data-divider-dot cx="14" cy="22" r="2.2" fill={`url(#${gradientId})`} />
      <circle data-divider-dot cx="346" cy="22" r="2.2" fill={`url(#${gradientId})`} />
      <circle data-divider-dot cx="132" cy="22" r="1.4" fill={`url(#${gradientId})`} />
      <circle data-divider-dot cx="228" cy="22" r="1.4" fill={`url(#${gradientId})`} />
    </svg>
  );
}
