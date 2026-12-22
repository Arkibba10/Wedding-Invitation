import type { SVGProps } from 'react';
import { cn } from '../../lib/cn';
import { leafPath, petalPath } from '../../lib/geometry';
import { brideInitial, groomInitial } from '../../config/wedding';

type SvgProps = SVGProps<SVGSVGElement>;
type GProps = SVGProps<SVGGElement>;

/* -------------------------------------------------------------------------- */
/*  Alpana mandala — rice-paste inspired concentric lotus line art            */
/* -------------------------------------------------------------------------- */

export function AlpanaMandala({ className, ...props }: SvgProps) {
  const rings = [
    { count: 36, outer: 179, inner: 171, width: 5 },
    { count: 16, outer: 166, inner: 122, width: 24 },
    { count: 16, outer: 158, inner: 132, width: 8 },
    { count: 8, outer: 114, inner: 64, width: 26 },
  ];

  return (
    <svg
      viewBox="-200 -200 400 400"
      fill="none"
      stroke="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <circle r="192" strokeWidth="1" strokeDasharray="0.5 7.5" strokeLinecap="round" />
      <circle r="185" strokeWidth="1.1" />
      {rings.map((ring, ringIndex) => (
        <g key={ringIndex}>
          {Array.from({ length: ring.count }).map((_, i) => (
            <path
              key={i}
              d={petalPath(ring.outer, ring.inner, ring.width)}
              transform={`rotate(${(360 / ring.count) * i})`}
              strokeWidth="1.1"
            />
          ))}
        </g>
      ))}
      {Array.from({ length: 16 }).map((_, i) => (
        <circle
          key={i}
          cx="0"
          cy="-84"
          r="2.1"
          fill="currentColor"
          stroke="none"
          transform={`rotate(${i * 22.5 + 11.25})`}
        />
      ))}
      <circle r="58" strokeWidth="1.2" />
      <circle r="52" strokeWidth="0.8" strokeDasharray="2 5" />
      {Array.from({ length: 8 }).map((_, i) => (
        <path key={i} d={petalPath(46, 14, 13)} transform={`rotate(${i * 45})`} strokeWidth="1.2" />
      ))}
      <circle r="6" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Lotus                                                                     */
/* -------------------------------------------------------------------------- */

export function Lotus({ className, ...props }: SvgProps) {
  return (
    <svg viewBox="0 0 160 104" className={className} aria-hidden="true" {...props}>
      <g stroke="var(--color-gold)" strokeWidth="1.1" strokeLinejoin="round">
        <path d="M80 86 C 56 82 34 68 26 44 C 48 46 70 60 80 82 Z" fill="var(--color-rose-soft)" />
        <path d="M80 86 C 104 82 126 68 134 44 C 112 46 90 60 80 82 Z" fill="var(--color-rose-soft)" />
        <path d="M80 86 C 64 76 50 60 48 40 C 64 48 76 62 80 82 Z" fill="var(--color-rose)" />
        <path d="M80 86 C 96 76 110 60 112 40 C 96 48 84 62 80 82 Z" fill="var(--color-rose)" />
        <path d="M80 86 C 66 66 66 34 80 8 C 94 34 94 66 80 86 Z" fill="var(--color-cream)" />
        <path d="M80 84 C 74 66 76 42 80 22" fill="none" strokeWidth="0.8" opacity="0.7" />
      </g>
      <path d="M44 89 C 62 99 98 99 116 89" fill="none" stroke="var(--color-gold)" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="80" cy="95" r="2.2" fill="var(--color-gold)" />
      <circle cx="61" cy="94" r="1.4" fill="var(--color-gold)" />
      <circle cx="99" cy="94" r="1.4" fill="var(--color-gold)" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Group primitives (use inside an <svg>)                                    */
/* -------------------------------------------------------------------------- */

export function Bloom({
  tone = 'rose',
  className,
}: {
  tone?: 'rose' | 'cream' | 'gold';
  className?: string;
}) {
  const outer =
    tone === 'cream' ? 'fill-cream' : tone === 'gold' ? 'fill-gold-light' : 'fill-rose-soft';
  const inner =
    tone === 'cream' ? 'fill-rose-mist' : tone === 'gold' ? 'fill-gold' : 'fill-rose';

  return (
    <g className={className}>
      {Array.from({ length: 8 }).map((_, i) => (
        <path
          key={`o${i}`}
          d={petalPath(40, 11, 17)}
          transform={`rotate(${i * 45})`}
          className={cn(outer, 'stroke-gold')}
          strokeWidth={0.9}
        />
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <path
          key={`m${i}`}
          d={petalPath(26, 8, 11)}
          transform={`rotate(${i * 60 + 30})`}
          className={cn(inner, 'stroke-gold')}
          strokeWidth={0.8}
        />
      ))}
      <circle r={7.2} className="fill-gold-light stroke-gold" strokeWidth={0.9} />
      <path
        d="M-3.4 0.4 A 3.4 3.4 0 1 1 1.8 2.8"
        fill="none"
        className="stroke-gold-ink"
        strokeWidth={1}
        strokeLinecap="round"
      />
      <circle cx={1.4} cy={-1.2} r={1.1} className="fill-gold-ink" />
    </g>
  );
}

export function Jasmine({ className }: { className?: string }) {
  return (
    <g className={className}>
      {Array.from({ length: 5 }).map((_, i) => (
        <ellipse
          key={i}
          cx={0}
          cy={-10.5}
          rx={5}
          ry={10.5}
          transform={`rotate(${i * 72})`}
          className="fill-cream stroke-gold"
          strokeWidth={0.7}
        />
      ))}
      <circle r={3.2} className="fill-gold-light stroke-gold-ink" strokeWidth={0.6} />
      <circle r={1.1} className="fill-gold-ink" />
    </g>
  );
}

export function Marigold({ r = 9, className }: { r?: number; className?: string }) {
  return (
    <g className={className}>
      {Array.from({ length: 8 }).map((_, i) => (
        <circle
          key={i}
          cx={Math.cos((i * Math.PI) / 4) * r * 0.6}
          cy={Math.sin((i * Math.PI) / 4) * r * 0.6}
          r={r * 0.46}
          className="fill-gold-light stroke-gold"
          strokeWidth={0.5}
        />
      ))}
      <circle r={r * 0.56} className="fill-gold stroke-gold-ink/50" strokeWidth={0.5} />
      <circle r={r * 0.2} className="fill-gold-ink/60" />
    </g>
  );
}

export function Bud({ className }: { className?: string }) {
  return (
    <g className={className}>
      <path d="M0 0 C -7 -6 -7 -16 0 -24 C 7 -16 7 -6 0 0 Z" className="fill-rose stroke-gold" strokeWidth={0.8} />
      <path d="M0 -2 C -3 -8 -2 -15 0 -20" fill="none" className="stroke-gold-ink/50" strokeWidth={0.6} />
      <path d="M-5 -2 C -1 -6 1 -6 5 -2 C 3 3 -3 3 -5 -2 Z" className="fill-leaf stroke-gold-ink/40" strokeWidth={0.6} />
    </g>
  );
}

export function Leaf({
  length = 44,
  width = 11,
  className = 'text-leaf',
  ...props
}: GProps & { length?: number; width?: number }) {
  return (
    <g className={cn('fill-current', className)} {...props}>
      <path d={leafPath(length, width)} className="stroke-gold-ink/45" strokeWidth={0.6} />
      <path
        d={`M${length * 0.08} 0 Q ${length * 0.5} ${-width * 0.16} ${length * 0.9} 0`}
        fill="none"
        className="stroke-gold-ink/55"
        strokeWidth={0.7}
      />
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/*  Corner floral cluster — blooms, jasmine, leaves and berries               */
/*  Origin at the top-left corner of the 280 × 280 viewBox.                   */
/* -------------------------------------------------------------------------- */

export function CornerFloral({ className, ...props }: SvgProps) {
  return (
    <svg viewBox="0 0 280 280" className={className} aria-hidden="true" {...props}>
      {/* leaves fanning out of the corner */}
      <Leaf length={128} width={22} transform="translate(26 30) rotate(6)" className="text-leaf" />
      <Leaf length={112} width={20} transform="translate(22 44) rotate(24)" className="text-leaf-deep" />
      <Leaf length={122} width={21} transform="translate(32 24) rotate(52)" className="text-leaf" />
      <Leaf length={104} width={19} transform="translate(44 22) rotate(74)" className="text-leaf-deep" />
      <Leaf length={86} width={17} transform="translate(86 86) rotate(38)" className="text-leaf" />
      <Leaf length={78} width={15} transform="translate(80 96) rotate(62)" className="text-leaf-deep" />
      <Leaf length={70} width={14} transform="translate(150 60) rotate(8)" className="text-leaf" />
      <Leaf length={66} width={13} transform="translate(64 150) rotate(84)" className="text-leaf" />
      <Leaf length={58} width={12} transform="translate(196 128) rotate(-18)" className="text-leaf-deep" />
      <Leaf length={58} width={12} transform="translate(128 196) rotate(108)" className="text-leaf-deep" />

      {/* blooms */}
      <g transform="translate(64 64) scale(1.28)">
        <Bloom />
      </g>
      <g transform="translate(142 62) scale(0.8)">
        <Bloom tone="cream" />
      </g>
      <g transform="translate(62 142) scale(0.72)">
        <Bloom tone="rose" />
      </g>

      {/* jasmine */}
      <g transform="translate(112 112) scale(1.05)">
        <Jasmine />
      </g>
      <g transform="translate(186 108) scale(0.82)">
        <Jasmine />
      </g>
      <g transform="translate(108 186) scale(0.82)">
        <Jasmine />
      </g>
      <g transform="translate(216 168) scale(0.62)">
        <Jasmine />
      </g>

      {/* buds */}
      <g transform="translate(206 64) rotate(34) scale(0.9)">
        <Bud />
      </g>
      <g transform="translate(64 206) rotate(-56) scale(0.9)">
        <Bud />
      </g>

      {/* berries */}
      <g className="fill-gold">
        <circle cx="166" cy="148" r="3.2" />
        <circle cx="176" cy="158" r="2.4" />
        <circle cx="158" cy="160" r="2.2" />
        <circle cx="148" cy="176" r="3" />
        <circle cx="160" cy="186" r="2.2" />
        <circle cx="140" cy="196" r="2.4" />
        <circle cx="232" cy="140" r="2.6" />
        <circle cx="140" cy="232" r="2.6" />
      </g>
      <g className="fill-rose">
        <circle cx="196" cy="132" r="2.6" />
        <circle cx="206" cy="142" r="2" />
        <circle cx="132" cy="206" r="2.4" />
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Corner ornament — alpana-inspired frame corner                            */
/* -------------------------------------------------------------------------- */

export function CornerOrnament({ className, ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g strokeWidth="1.4" strokeLinecap="round">
        <path d="M2 98 V2 H98" />
        <path d="M9 74 V9 H74" strokeWidth="0.8" opacity="0.8" />
        <path d="M2 34 A 32 32 0 0 1 34 2" strokeWidth="0.9" />
        <path d="M2 46 A 44 44 0 0 1 46 2" strokeWidth="0.9" />
        <path d="M2 58 A 56 56 0 0 1 58 2" strokeWidth="0.9" />
      </g>
      <g transform="translate(10 10)" strokeWidth="1">
        {[22.5, 45, 67.5].map((angle) => (
          <path key={angle} d={petalPath(44, 15, 8)} transform={`rotate(${angle})`} />
        ))}
      </g>
      <circle cx="10" cy="10" r="3" fill="currentColor" />
      <circle cx="84" cy="9" r="1.8" fill="currentColor" />
      <circle cx="9" cy="84" r="1.8" fill="currentColor" />
      <path d="M66 9 H78 M9 66 V78" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Botanical sprig — horizontal accent                                       */
/* -------------------------------------------------------------------------- */

export function Sprig({ className, ...props }: SvgProps) {
  return (
    <svg viewBox="0 0 260 96" className={className} aria-hidden="true" {...props}>
      <path
        d="M6 76 C 62 34 150 26 252 44"
        fill="none"
        stroke="var(--color-gold-ink)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <Leaf length={44} width={10} transform="translate(52 54) rotate(-46)" className="text-leaf" />
      <Leaf length={40} width={9} transform="translate(88 40) rotate(18)" className="text-leaf-deep" />
      <Leaf length={42} width={9} transform="translate(126 32) rotate(-34)" className="text-leaf" />
      <Leaf length={38} width={9} transform="translate(166 32) rotate(22)" className="text-leaf-deep" />
      <Leaf length={36} width={8} transform="translate(206 38) rotate(-20)" className="text-leaf" />
      <g transform="translate(104 58) scale(0.92)">
        <Jasmine />
      </g>
      <g transform="translate(238 54) rotate(36) scale(0.8)">
        <Bud />
      </g>
      <g transform="translate(30 70) scale(0.5)">
        <Bloom tone="rose" />
      </g>
      <circle cx="70" cy="70" r="2.2" className="fill-gold" />
      <circle cx="148" cy="52" r="2" className="fill-gold" />
      <circle cx="188" cy="58" r="1.8" className="fill-rose" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Conch (shankha) & paisley motifs                                          */
/* -------------------------------------------------------------------------- */

export function Conch({ className, ...props }: SvgProps) {
  return (
    <svg viewBox="0 0 150 96" className={className} aria-hidden="true" {...props}>
      <g stroke="var(--color-gold)" strokeWidth="1.2" strokeLinejoin="round">
        <path
          d="M14 66 C 20 40 46 22 76 26 C 100 29 116 42 134 36 C 141 34 143 42 137 48 C 128 56 114 58 102 68 C 86 81 56 86 34 78 C 24 74 16 73 14 66 Z"
          fill="var(--color-cream)"
        />
        <path d="M46 32 C 42 48 46 64 58 78" fill="none" />
        <path d="M64 27 C 60 46 64 64 76 80" fill="none" />
        <path d="M82 27 C 78 44 82 60 92 76" fill="none" />
        <path d="M100 34 C 96 46 98 56 104 66" fill="none" />
        <path d="M14 66 C 24 54 40 52 48 62 C 44 74 24 76 14 66 Z" fill="var(--color-rose-soft)" />
        <path d="M118 44 C 110 42 104 46 104 52 C 104 58 112 60 118 56" fill="none" />
      </g>
      <circle cx="128" cy="43" r="2" fill="var(--color-gold)" />
      <circle cx="30" cy="30" r="1.8" fill="var(--color-gold)" />
      <circle cx="52" cy="20" r="1.4" fill="var(--color-gold)" />
    </svg>
  );
}

export function Paisley({ className, ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 90 120"
      fill="none"
      stroke="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g strokeWidth="1.3" strokeLinecap="round">
        <path d="M24 108 C 6 88 10 58 32 40 C 50 26 68 24 80 10 C 84 28 76 46 72 64 C 64 90 46 112 24 108 Z" />
        <path d="M30 96 C 18 80 22 60 38 48 C 52 38 64 34 72 24" strokeWidth="0.9" />
        <path d="M80 10 C 74 18 74 26 80 30" strokeWidth="0.9" />
      </g>
      <g fill="currentColor">
        <circle cx="44" cy="76" r="2.2" />
        <circle cx="54" cy="66" r="1.8" />
        <circle cx="38" cy="88" r="1.6" />
        <circle cx="60" cy="78" r="1.6" />
      </g>
      <g transform="translate(50 62) scale(0.34)" stroke="currentColor" strokeWidth="3">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <path key={angle} d={petalPath(30, 6, 12)} transform={`rotate(${angle})`} />
        ))}
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Monogram — initials inside a double gold ring                             */
/* -------------------------------------------------------------------------- */

export function Monogram({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center rounded-full border border-brass/70 bg-cream/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),inset_0_0_0_2px_rgba(201,164,106,0.18)]',
        className,
      )}
      aria-hidden="true"
    >
      <span className="absolute inset-[3px] rounded-full border border-gold/40" />
      <span className="font-display text-[0.9em] font-semibold leading-none tracking-tight text-burgundy">
        {brideInitial}
        <span className="foil-text mx-[0.06em] align-middle text-[0.78em] italic">&amp;</span>
        {groomInitial}
      </span>
    </span>
  );
}
