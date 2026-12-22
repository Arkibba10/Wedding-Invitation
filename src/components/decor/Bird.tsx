import { forwardRef, useId } from 'react';
import type { Ref } from 'react';
import { cn } from '../../lib/cn';
import { Jasmine, Leaf } from './primitives';

/* -------------------------------------------------------------------------- */
/*  Bird — illustrated songbird with a long tail, facing right                */
/*  The wing lives in its own <g> so GSAP can flap it around the shoulder.    */
/*  Mirroring is done inside the SVG so outer transforms stay untouched.      */
/* -------------------------------------------------------------------------- */

export interface BirdProps {
  className?: string;
  wingRef?: Ref<SVGGElement>;
  mirrored?: boolean;
}

export const Bird = forwardRef<SVGSVGElement, BirdProps>(function Bird(
  { className, wingRef, mirrored = false },
  ref,
) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const bodyId = `bird-body-${uid}`;

  return (
    <svg
      ref={ref}
      viewBox="0 0 180 200"
      className={cn('overflow-visible', className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bodyId} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#93465F" />
          <stop offset="50%" stopColor="#702C42" />
          <stop offset="100%" stopColor="#4E1B2D" />
        </linearGradient>
      </defs>

      <g transform={mirrored ? 'translate(180 0) scale(-1 1)' : undefined}>
        {/* tail feathers */}
        <g strokeLinejoin="round">
          <path
            d="M74 122 C 52 138 30 158 6 180 C 28 176 50 162 70 144 Z"
            fill="#4E1B2D"
            stroke="var(--color-gold)"
            strokeWidth="1"
          />
          <path
            d="M78 128 C 60 148 44 168 26 192 C 46 182 64 166 82 146 Z"
            fill="#702C42"
            stroke="var(--color-gold)"
            strokeWidth="1"
          />
          <path
            d="M84 130 C 74 152 64 174 54 196 C 68 184 80 166 90 146 Z"
            fill="#8A3E56"
            stroke="var(--color-gold)"
            strokeWidth="1"
          />
        </g>

        {/* body */}
        <path
          d="M62 86 C 78 68 108 66 124 84 C 138 100 138 128 120 146 C 104 162 76 158 62 138 C 52 122 50 100 62 86 Z"
          fill={`url(#${bodyId})`}
          stroke="var(--color-gold)"
          strokeWidth="1.3"
        />

        {/* breast */}
        <path
          d="M104 110 C 122 116 130 132 120 146 C 112 156 96 156 86 148 C 98 140 104 126 104 110 Z"
          fill="var(--color-rose-soft)"
          opacity="0.95"
        />
        <g fill="none" stroke="var(--color-gold)" strokeWidth="0.9" opacity="0.85">
          <path d="M100 124 q 5 5 10 0" />
          <path d="M108 134 q 5 5 10 0" />
          <path d="M94 136 q 5 5 10 0" />
          <path d="M102 144 q 5 5 10 0" />
        </g>

        {/* head + crest */}
        <circle
          cx="118"
          cy="72"
          r="24"
          fill={`url(#${bodyId})`}
          stroke="var(--color-gold)"
          strokeWidth="1.3"
        />
        <g fill="#702C42" stroke="var(--color-gold)" strokeWidth="1" strokeLinejoin="round">
          <path d="M108 52 C 100 38 88 28 72 22 C 84 34 92 46 98 60 Z" />
          <path d="M114 50 C 110 34 102 22 90 12 C 98 28 102 42 104 56 Z" />
          <path d="M120 50 C 120 36 118 24 112 12 C 114 28 114 42 112 54 Z" />
        </g>

        {/* beak */}
        <path
          d="M140 68 C 152 68 162 74 170 82 C 160 82 150 82 140 82 Z"
          fill="var(--color-gold)"
          stroke="var(--color-gold-ink)"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <path
          d="M141 79 C 150 80 158 81 166 82"
          fill="none"
          stroke="var(--color-gold-ink)"
          strokeWidth="0.8"
        />

        {/* eye */}
        <circle cx="126" cy="70" r="5" fill="var(--color-cream)" stroke="var(--color-gold)" strokeWidth="1" />
        <circle cx="127" cy="70" r="2.8" fill="var(--color-charcoal)" />
        <circle cx="128" cy="69" r="0.9" fill="var(--color-cream)" />

        {/* wing — animated separately */}
        <g ref={wingRef}>
          <path
            d="M90 92 C 110 90 124 104 120 124 C 116 142 96 150 76 144 C 86 132 92 116 86 100 Z"
            fill="#4E1B2D"
            stroke="var(--color-gold)"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M92 94 C 100 94 108 100 108 108 C 100 108 92 104 88 98 Z"
            fill="var(--color-gold-light)"
            opacity="0.9"
          />
          <g fill="none" stroke="var(--color-gold-light)" strokeWidth="1" strokeLinecap="round">
            <path d="M98 104 C 108 112 112 124 108 136" />
            <path d="M92 108 C 100 118 102 130 98 140" />
            <path d="M86 114 C 92 124 92 134 88 142" />
          </g>
        </g>

        {/* legs */}
        <g fill="none" stroke="var(--color-gold-ink)" strokeWidth="2" strokeLinecap="round">
          <path d="M84 156 L84 170 M84 170 L78 175 M84 170 L90 175" />
          <path d="M98 154 L98 168 M98 168 L92 173 M98 168 L104 173" />
        </g>
      </g>
    </svg>
  );
});

/* -------------------------------------------------------------------------- */
/*  Perch — a curved flowering branch                                         */
/* -------------------------------------------------------------------------- */

export function Perch({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 110" className={cn('overflow-visible', className)} aria-hidden="true">
      <path
        d="M2 78 C 60 86 120 72 176 58 C 204 50 232 44 258 40"
        fill="none"
        stroke="#8A6D45"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M6 75 C 62 82 120 69 176 55 C 204 47 230 41 256 37"
        fill="none"
        stroke="var(--color-gold-light)"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.8"
      />

      <Leaf length={46} width={10} transform="translate(196 52) rotate(-34)" className="text-leaf" />
      <Leaf length={40} width={9} transform="translate(214 48) rotate(-8)" className="text-leaf-deep" />
      <Leaf length={42} width={10} transform="translate(34 78) rotate(30)" className="text-leaf" />
      <Leaf length={34} width={8} transform="translate(56 80) rotate(58)" className="text-leaf-deep" />
      <Leaf length={38} width={9} transform="translate(20 76) rotate(-40)" className="text-leaf" />
      <Leaf length={36} width={8} transform="translate(150 62) rotate(52)" className="text-leaf" />

      <g transform="translate(232 46) scale(0.72)">
        <Jasmine />
      </g>
      <g transform="translate(28 68) scale(0.62)">
        <Jasmine />
      </g>
      <circle cx="168" cy="46" r="3.4" className="fill-rose stroke-gold" strokeWidth="0.6" />
      <circle cx="180" cy="40" r="2.4" className="fill-gold" />
      <circle cx="62" cy="60" r="2.6" className="fill-gold" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  BirdScene — perch + bird, ready for GSAP fly-in / fly-away                */
/* -------------------------------------------------------------------------- */

export function BirdScene({
  className,
  mirrored = false,
  birdRef,
  wingRef,
}: {
  className?: string;
  mirrored?: boolean;
  birdRef?: Ref<SVGSVGElement>;
  wingRef?: Ref<SVGGElement>;
}) {
  return (
    <div
      className={cn('pointer-events-none relative aspect-[6/5] w-full', className)}
      aria-hidden="true"
    >
      <Perch className={cn('absolute inset-x-0 bottom-0 w-full', mirrored && '-scale-x-100')} />
      <Bird
        ref={birdRef}
        wingRef={wingRef}
        mirrored={mirrored}
        className={cn(
          'absolute bottom-[6%] w-[54%]',
          mirrored ? 'right-[17%]' : 'left-[17%]',
        )}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  BirdPair — two birds facing each other on a shared flowering branch       */
/* -------------------------------------------------------------------------- */

export function BirdPair({ className }: { className?: string }) {
  return (
    <div
      className={cn('pointer-events-none relative aspect-[7/4] w-full', className)}
      aria-hidden="true"
    >
      <Perch className="absolute inset-x-0 bottom-[6%] w-full" />
      <Bird className="absolute bottom-[26%] left-[4%] w-[38%]" />
      <Bird mirrored className="absolute bottom-[26%] right-[4%] w-[38%]" />
    </div>
  );
}
