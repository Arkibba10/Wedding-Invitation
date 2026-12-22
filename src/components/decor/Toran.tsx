import { forwardRef } from 'react';
import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Bloom, Jasmine, Leaf, Marigold } from './primitives';

/* -------------------------------------------------------------------------- */
/*  Shared string decoration: leaves + flowers threaded down a cord           */
/* -------------------------------------------------------------------------- */

function StringDecor({
  x,
  from,
  to,
  seed,
  step = 23,
  leafLength = 30,
}: {
  x: number;
  from: number;
  to: number;
  seed: number;
  step?: number;
  leafLength?: number;
}) {
  const items: ReactNode[] = [];
  let i = 0;

  for (let y = from; y <= to; y += step, i++) {
    if (i % 2 === 0) {
      const side = (i / 2) % 2 === 0 ? 1 : -1;
      items.push(
        <g key={`l${i}`} transform={`translate(${x} ${y}) rotate(${90 + side * 40})`}>
          <Leaf length={leafLength} width={leafLength * 0.23} className={side === 1 ? 'text-leaf' : 'text-leaf-deep'} />
        </g>,
      );
    } else {
      const side = ((i - 1) / 2) % 2 === 0 ? 1 : -1;
      const kind = (i + seed) % 3;
      items.push(
        <g key={`f${i}`} transform={`translate(${x + side * 7} ${y})`}>
          {kind === 0 ? (
            <Marigold r={8.5} />
          ) : kind === 1 ? (
            <g transform="scale(0.82)">
              <Jasmine />
            </g>
          ) : (
            <g transform="scale(0.34)">
              <Bloom tone="rose" />
            </g>
          )}
        </g>,
      );
    }
  }

  return <>{items}</>;
}

/* -------------------------------------------------------------------------- */
/*  Toran — hanging floral garland strung across the top of a section         */
/* -------------------------------------------------------------------------- */

const STRANDS = [
  { x: 34, len: 128, seed: 0 },
  { x: 142, len: 170, seed: 1 },
  { x: 258, len: 140, seed: 2 },
  { x: 374, len: 188, seed: 0 },
  { x: 490, len: 154, seed: 1 },
  { x: 600, len: 196, seed: 2 },
  { x: 710, len: 154, seed: 0 },
  { x: 826, len: 188, seed: 1 },
  { x: 942, len: 140, seed: 2 },
  { x: 1058, len: 170, seed: 0 },
  { x: 1166, len: 128, seed: 1 },
];

function Strand({ x, len, seed, index }: { x: number; len: number; seed: number; index: number }) {
  return (
    <g
      className="toran-sway"
      style={{
        transformOrigin: `${x}px 8px`,
        animationDelay: `${(index % 5) * -1.15}s`,
        animationDuration: `${5.6 + (index % 4) * 0.7}s`,
      }}
    >
      <path
        d={`M${x} 8 C ${x + 4} ${len * 0.35} ${x - 4} ${len * 0.7} ${x} ${len}`}
        fill="none"
        stroke="var(--color-gold-ink)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <StringDecor x={x} from={30} to={len - 24} seed={seed} />
      <circle cx={x} cy={len + 4} r="4.6" className="fill-gold stroke-gold-ink/60" strokeWidth="0.7" />
      <path
        d={`M${x - 4} ${len + 11} L ${x - 6} ${len + 25} M${x} ${len + 11} L ${x} ${len + 28} M${x + 4} ${len + 11} L ${x + 6} ${len + 25}`}
        stroke="var(--color-gold-ink)"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </g>
  );
}

/**
 * Strand length sets for different placements:
 *  • hero — short strands so the names breathe
 *  • gate — full strands at the sides, a short centre strand so the card copy stays clear
 */
const VARIANT_LENGTHS: Record<'hero' | 'gate', number[]> = {
  hero: [104, 132, 96, 136, 100, 62, 100, 136, 96, 132, 104],
  gate: [128, 170, 140, 188, 154, 72, 154, 188, 140, 170, 128],
};

export const Toran = forwardRef<
  HTMLDivElement,
  { className?: string; variant?: 'full' | 'hero' | 'gate' }
>(function Toran({ className, variant = 'full' }, ref) {
  const lengths = variant === 'full' ? null : VARIANT_LENGTHS[variant];
  return (
    <div ref={ref} className={cn('pointer-events-none', className)} aria-hidden="true">
      <svg
        viewBox="0 0 1200 240"
        preserveAspectRatio="xMidYMin slice"
        className="h-full w-full overflow-visible"
      >
        <path
          d="M0 8 Q 75 22 150 10 T 300 10 T 450 10 T 600 10 T 750 10 T 900 10 T 1050 10 T 1200 10"
          fill="none"
          stroke="var(--color-gold-ink)"
          strokeWidth="2"
        />
        {[76, 200, 318, 438, 556, 676, 796, 916, 1038, 1124].map((x, i) => (
          <g key={x} transform={`translate(${x} 14) rotate(${i % 2 ? 150 : 30})`}>
            <Leaf length={26} width={6} className={i % 2 ? 'text-leaf-deep' : 'text-leaf'} />
          </g>
        ))}
        {STRANDS.map((strand, index) => (
          <Strand
            key={strand.x}
            x={strand.x}
            seed={strand.seed}
            len={lengths ? lengths[index] : strand.len}
            index={index}
          />
        ))}
      </svg>
    </div>
  );
  },
);

/* -------------------------------------------------------------------------- */
/*  Valance — scalloped maroon fabric swag with gold trim and tassels         */
/* -------------------------------------------------------------------------- */

export const Valance = forwardRef<HTMLDivElement, { className?: string }>(function Valance(
  { className },
  ref,
) {
  const swags = [0, 200, 400, 600, 800, 1000];

  return (
    <div ref={ref} className={cn('pointer-events-none', className)} aria-hidden="true">
      <svg viewBox="0 0 1200 150" preserveAspectRatio="xMidYMin slice" className="h-full w-full">
        <defs>
          <linearGradient id="valance-swag" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5A2035" />
            <stop offset="55%" stopColor="#7E3650" />
            <stop offset="100%" stopColor="#4E1B2D" />
          </linearGradient>
          <linearGradient id="valance-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DCC79E" />
            <stop offset="55%" stopColor="#B99A69" />
            <stop offset="100%" stopColor="#8A6D45" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1200" height="24" fill="#4E1B2D" />
        <rect x="0" y="18" width="1200" height="7" fill="url(#valance-gold)" />

        {swags.map((x) => (
          <g key={x}>
            <path
              d={`M${x} 22 Q ${x + 100} 130 ${x + 200} 22 Z`}
              fill="url(#valance-swag)"
              stroke="var(--color-gold)"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d={`M${x + 26} 24 Q ${x + 100} 94 ${x + 174} 24`}
              fill="none"
              stroke="var(--color-gold)"
              strokeWidth="1"
              opacity="0.55"
            />
            <path
              d={`M${x + 58} 24 Q ${x + 100} 64 ${x + 142} 24`}
              fill="none"
              stroke="var(--color-gold)"
              strokeWidth="0.8"
              opacity="0.4"
            />
            <circle cx={x + 200} cy="32" r="6" fill="url(#valance-gold)" />
            <path
              d={`M${x + 196} 40 L ${x + 193} 64 M${x + 200} 40 L ${x + 200} 68 M${x + 204} 40 L ${x + 207} 64`}
              stroke="var(--color-gold)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>
    </div>
  );
});

/* -------------------------------------------------------------------------- */
/*  HangingBunch — three trailing strings of flowers for corners              */
/* -------------------------------------------------------------------------- */

export function HangingBunch({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 200 330"
      className={cn('pointer-events-none overflow-visible', flip && '-scale-x-100', className)}
      aria-hidden="true"
    >
      {/* anchor leaf fan */}
      <g transform="translate(100 8)">
        <Leaf length={64} width={13} transform="rotate(58)" className="text-leaf" />
        <Leaf length={58} width={12} transform="rotate(80)" className="text-leaf-deep" />
        <Leaf length={56} width={12} transform="rotate(100)" className="text-leaf-deep" />
        <Leaf length={64} width={13} transform="rotate(122)" className="text-leaf" />
        <g transform="scale(0.72)">
          <Bloom />
        </g>
      </g>

      {/* left string */}
      <g className="toran-sway" style={{ transformOrigin: '76px 12px', animationDelay: '-1.9s', animationDuration: '7.2s' }}>
        <path d="M76 10 C 72 70 80 140 76 196" fill="none" stroke="var(--color-gold-ink)" strokeWidth="1.4" />
        <StringDecor x={76} from={34} to={176} seed={1} step={22} leafLength={26} />
        <g transform="translate(76 210) scale(0.86)">
          <Jasmine />
        </g>
        <circle cx="76" cy="226" r="3.4" className="fill-gold" />
      </g>

      {/* right string */}
      <g className="toran-sway" style={{ transformOrigin: '124px 12px', animationDelay: '-0.8s', animationDuration: '6.6s' }}>
        <path d="M124 10 C 128 76 120 150 124 214" fill="none" stroke="var(--color-gold-ink)" strokeWidth="1.4" />
        <StringDecor x={124} from={34} to={194} seed={2} step={22} leafLength={26} />
        <g transform="translate(124 226) scale(0.86)">
          <Jasmine />
        </g>
        <circle cx="124" cy="242" r="3.4" className="fill-gold" />
      </g>

      {/* centre string */}
      <g className="toran-sway" style={{ transformOrigin: '100px 12px', animationDuration: '6s' }}>
        <path d="M100 10 C 103 96 97 190 100 256" fill="none" stroke="var(--color-gold-ink)" strokeWidth="1.5" />
        <StringDecor x={100} from={40} to={236} seed={0} step={24} leafLength={28} />
        <g transform="translate(100 272) scale(0.78)">
          <Bloom tone="rose" />
        </g>
        <path d="M96 288 L 94 312 M100 288 L 100 316 M104 288 L 106 312" stroke="var(--color-gold-ink)" strokeWidth="1.3" strokeLinecap="round" />
      </g>
    </svg>
  );
}
