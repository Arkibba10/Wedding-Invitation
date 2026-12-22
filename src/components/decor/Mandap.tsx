import { useId } from 'react';
import { cn } from '../../lib/cn';
import { petalPath } from '../../lib/geometry';
import { Bloom, Leaf } from './primitives';

/* -------------------------------------------------------------------------- */
/*  MandapIllustration — an illustrated Bengali wedding stage                 */
/*  Pieces carry `data-m` attributes so GSAP can choreograph their entrance.  */
/* -------------------------------------------------------------------------- */

function Pillar({ x }: { x: number }) {
  const beadColors = ['fill-rose', 'fill-gold-light', 'fill-cream', 'fill-gold'];
  return (
    <g data-m="pillar">
      <rect
        x={x}
        y={150}
        width="22"
        height="324"
        fill="var(--color-cream)"
        stroke="var(--color-gold)"
        strokeWidth="1.3"
      />
      <rect
        x={x - 6}
        y="142"
        width="34"
        height="14"
        rx="2"
        fill="var(--color-gold-light)"
        stroke="var(--color-gold)"
        strokeWidth="1"
      />
      <rect
        x={x - 6}
        y="462"
        width="34"
        height="14"
        rx="2"
        fill="var(--color-gold-light)"
        stroke="var(--color-gold)"
        strokeWidth="1"
      />
      <path
        d={`M${x + 7} 158 V460 M${x + 15} 158 V460`}
        stroke="var(--color-gold)"
        strokeWidth="0.6"
        opacity="0.5"
      />
      {Array.from({ length: 15 }).map((_, i) => (
        <circle
          key={i}
          cx={x + 11 + (i % 2 ? 7 : -7)}
          cy={172 + i * 20}
          r="5.4"
          className={beadColors[i % beadColors.length]}
          stroke="var(--color-gold)"
          strokeWidth="0.7"
        />
      ))}
    </g>
  );
}

function CanopyGarland({ x, len, seed }: { x: number; len: number; seed: number }) {
  const beads = [];
  const kinds = ['fill-gold-light', 'fill-rose', 'fill-cream', 'fill-gold'];
  let i = 0;
  for (let y = 170; y < 150 + len - 12; y += 17, i++) {
    beads.push(
      <circle
        key={i}
        cx={x + (i % 2 ? 4 : -4)}
        cy={y}
        r={i % 3 === 0 ? 5.6 : 4.2}
        className={kinds[(i + seed) % kinds.length]}
        stroke="var(--color-gold)"
        strokeWidth="0.7"
      />,
    );
  }
  return (
    <g data-m="garland">
      <path
        d={`M${x} 150 V${150 + len}`}
        stroke="var(--color-gold-ink)"
        strokeWidth="1.2"
        fill="none"
      />
      {beads}
      <g transform={`translate(${x} ${150 + len + 10}) scale(0.46)`}>
        <Bloom tone="rose" />
      </g>
    </g>
  );
}

function Lantern({ x, y }: { x: number; y: number }) {
  return (
    <g data-m="lantern" transform={`translate(${x} ${y})`}>
      <path d="M0 0 V34" stroke="var(--color-gold-ink)" strokeWidth="1.2" />
      <path
        d="M-8 34 H8 L11 46 L5 62 H-5 L-11 46 Z"
        fill="var(--color-gold-light)"
        stroke="var(--color-gold-ink)"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <circle cx="0" cy="48" r="4.4" fill="var(--color-cream)" stroke="var(--color-gold-ink)" strokeWidth="0.7" />
      <path d="M0 62 V72 M-3 72 H3" stroke="var(--color-gold-ink)" strokeWidth="1.2" strokeLinecap="round" />
    </g>
  );
}

function Kalash({ x }: { x: number }) {
  return (
    <g data-m="pot" transform={`translate(${x} 474)`}>
      <path
        d="M-16 0 C -22 -14 -18 -28 -10 -32 L10 -32 C 18 -28 22 -14 16 0 Z"
        fill="var(--color-gold-light)"
        stroke="var(--color-gold-ink)"
        strokeWidth="1.1"
      />
      <path d="M-12 -12 Q 0 -4 12 -12" fill="none" stroke="var(--color-gold-ink)" strokeWidth="0.8" opacity="0.6" />
      <path d="M-15 -20 Q 0 -12 15 -20" fill="none" stroke="var(--color-gold-ink)" strokeWidth="0.8" opacity="0.6" />
      <rect x="-12" y="-39" width="24" height="7" rx="3" fill="var(--color-gold)" stroke="var(--color-gold-ink)" strokeWidth="0.8" />
      <g transform="translate(0 -39)">
        <path
          d="M0 0 C -8 -10 -12 -22 -10 -32 C -2 -26 2 -14 0 0 Z"
          fill="var(--color-leaf)"
          stroke="var(--color-gold-ink)"
          strokeWidth="0.7"
        />
        <path
          d="M0 0 C 8 -10 12 -22 10 -32 C 2 -26 -2 -14 0 0 Z"
          fill="var(--color-leaf-deep)"
          stroke="var(--color-gold-ink)"
          strokeWidth="0.7"
        />
        <path
          d="M0 0 C -4 -12 -3 -26 0 -36 C 3 -26 4 -12 0 0 Z"
          fill="var(--color-leaf)"
          stroke="var(--color-gold-ink)"
          strokeWidth="0.7"
        />
      </g>
      <circle cx="0" cy="-47" r="8" fill="var(--color-gold)" stroke="var(--color-gold-ink)" strokeWidth="0.9" />
    </g>
  );
}

function SidePlant({ x }: { x: number }) {
  return (
    <g data-m="pot" transform={`translate(${x} 474)`}>
      <path
        d="M-14 0 L-10 -24 H10 L14 0 Z"
        fill="var(--color-rose-soft)"
        stroke="var(--color-gold)"
        strokeWidth="1"
      />
      <g transform="translate(0 -24)">
        <Leaf length={92} width={16} transform="rotate(-118)" className="text-leaf" />
        <Leaf length={104} width={16} transform="rotate(-92)" className="text-leaf-deep" />
        <Leaf length={88} width={15} transform="rotate(-64)" className="text-leaf" />
        <Leaf length={66} width={13} transform="rotate(-40)" className="text-leaf-deep" />
      </g>
    </g>
  );
}

export function MandapIllustration({ className }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const archClip = `mandap-arch-${uid}`;
  const floorClip = `mandap-floor-${uid}`;
  const jaali = `mandap-jaali-${uid}`;

  const archPath =
    'M64 500 V196 C 64 96 172 44 320 44 C 468 44 576 96 576 196 V500 Z';

  return (
    <svg
      viewBox="0 0 640 520"
      className={cn('h-auto w-full', className)}
      role="img"
      aria-label="Illustration of a traditional Bengali wedding stage with a scalloped canopy, flower garlands, lanterns and auspicious pots"
    >
      <defs>
        <clipPath id={archClip}>
          <path d={archPath} />
        </clipPath>
        <clipPath id={floorClip}>
          <rect x="30" y="474" width="580" height="26" rx="4" />
        </clipPath>
        <pattern id={jaali} width="40" height="40" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="var(--color-gold)" strokeWidth="0.7" opacity="0.4">
            <path d="M20 2 C 29 11 29 17 20 22 C 11 17 11 11 20 2 Z" />
            <path d="M20 22 C 29 27 29 33 20 38 C 11 33 11 27 20 22 Z" />
            <circle cx="20" cy="22" r="1.5" />
          </g>
        </pattern>
        <linearGradient id={`${uid}-canopy`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7E3650" />
          <stop offset="60%" stopColor="#702C42" />
          <stop offset="100%" stopColor="#5A2035" />
        </linearGradient>
      </defs>

      {/* arch backdrop */}
      <g data-m="arch">
        <path d={archPath} fill="var(--color-cream)" stroke="var(--color-gold)" strokeWidth="1.6" />
        <rect x="64" y="44" width="512" height="456" fill={`url(#${jaali})`} clipPath={`url(#${archClip})`} />
        <path
          d="M80 500 V198 C 80 108 180 60 320 60 C 460 60 560 108 560 198 V500"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="0.9"
          opacity="0.7"
        />
        <path
          d="M64 196 C 64 96 172 44 320 44 C 468 44 576 96 576 196"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="0.5 12"
        />
      </g>

      {/* stage floor + floor alpana */}
      <g data-m="floor">
        <rect
          x="30"
          y="474"
          width="580"
          height="26"
          rx="4"
          fill="var(--color-beige)"
          stroke="var(--color-gold)"
          strokeWidth="1.2"
        />
        <path d="M30 474 H610" stroke="var(--color-gold)" strokeWidth="2" />
        <g clipPath={`url(#${floorClip})`}>
          <g transform="translate(320 488) scale(1 0.2)" fill="none" stroke="var(--color-gold)" strokeWidth="2.4">
            <circle r="152" />
            <circle r="122" strokeDasharray="3 9" />
            {Array.from({ length: 12 }).map((_, i) => (
              <path key={i} d={petalPath(132, 52, 22)} transform={`rotate(${i * 30})`} />
            ))}
            <circle r="26" />
          </g>
        </g>
      </g>

      {/* pillars */}
      <Pillar x={140} />
      <Pillar x={478} />

      {/* tied-back drapes */}
      <g data-m="drape">
        <path
          d="M112 144 C 104 210 118 280 142 330 C 136 270 138 200 150 150 Z"
          fill="var(--color-burgundy-soft)"
          stroke="var(--color-gold)"
          strokeWidth="1"
        />
        <path
          d="M142 330 C 130 360 128 390 132 420 C 142 390 152 360 160 336 Z"
          fill="var(--color-rose)"
          stroke="var(--color-gold)"
          strokeWidth="1"
        />
        <rect x="134" y="322" width="28" height="9" rx="4.5" fill="var(--color-gold)" />
      </g>
      <g data-m="drape" transform="translate(640 0) scale(-1 1)">
        <path
          d="M112 144 C 104 210 118 280 142 330 C 136 270 138 200 150 150 Z"
          fill="var(--color-burgundy-soft)"
          stroke="var(--color-gold)"
          strokeWidth="1"
        />
        <path
          d="M142 330 C 130 360 128 390 132 420 C 142 390 152 360 160 336 Z"
          fill="var(--color-rose)"
          stroke="var(--color-gold)"
          strokeWidth="1"
        />
        <rect x="134" y="322" width="28" height="9" rx="4.5" fill="var(--color-gold)" />
      </g>

      {/* canopy */}
      <g data-m="canopy">
        <path d="M320 24 C 314 32 316 40 320 44 C 324 40 326 32 320 24 Z" fill="var(--color-gold)" />
        <circle cx="320" cy="50" r="6" fill="var(--color-gold-light)" stroke="var(--color-gold-ink)" strokeWidth="0.8" />
        <path
          d="M112 140 C 150 92 236 72 320 72 C 404 72 490 92 528 140 L528 148 Q 494 180 458 148 Q 424 180 389 148 Q 354 180 320 148 Q 286 180 251 148 Q 216 180 182 148 Q 146 180 112 148 Z"
          fill={`url(#${uid}-canopy)`}
          stroke="var(--color-gold)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <g fill="none" stroke="var(--color-gold)" strokeWidth="0.9" opacity="0.5">
          <path d="M150 132 C 190 112 250 100 320 100 C 390 100 450 112 490 132" />
          <path d="M186 122 C 220 106 270 96 320 96" />
          <path d="M454 122 C 420 106 370 96 320 96" />
          <path d="M112 142 V150 M182 148 V156 M251 148 V156 M320 148 V156 M389 148 V156 M458 148 V156 M528 142 V150" />
        </g>
        {[112, 182, 251, 320, 389, 458, 528].map((x) => (
          <circle
            key={x}
            cx={x}
            cy={x === 112 || x === 528 ? 148 : 152}
            r="3.2"
            fill="var(--color-gold-light)"
          />
        ))}
      </g>

      {/* garlands + lanterns */}
      <CanopyGarland x={204} len={86} seed={0} />
      <CanopyGarland x={256} len={124} seed={1} />
      <CanopyGarland x={320} len={146} seed={2} />
      <CanopyGarland x={384} len={124} seed={3} />
      <CanopyGarland x={436} len={86} seed={0} />
      <Lantern x={96} y={118} />
      <Lantern x={544} y={118} />

      {/* auspicious pots + plants */}
      <Kalash x={232} />
      <Kalash x={408} />
      <SidePlant x={86} />
      <SidePlant x={554} />

      {/* blossoms at the arch spring points */}
      <g transform="translate(64 196) scale(0.62)">
        <Bloom tone="cream" />
      </g>
      <g transform="translate(576 196) scale(0.62)">
        <Bloom tone="cream" />
      </g>
      <g transform="translate(64 196)">
        <Leaf length={40} width={9} transform="rotate(-140)" className="text-leaf" />
        <Leaf length={40} width={9} transform="rotate(-40)" className="text-leaf-deep" />
      </g>
      <g transform="translate(576 196)">
        <Leaf length={40} width={9} transform="rotate(-140)" className="text-leaf" />
        <Leaf length={40} width={9} transform="rotate(-40)" className="text-leaf-deep" />
      </g>
    </svg>
  );
}
