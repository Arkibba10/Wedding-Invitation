import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { cn } from '../../lib/cn';

const COLORS = ['#D2A09A', '#EBCFC9', '#C98F92', '#DCC79E', '#FFFDF9', '#C07C86'];

function seeded(i: number, salt: number) {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Lightweight CSS-animated petals for full-screen moments (the opening card).
 * Positioned absolutely inside the nearest positioned ancestor.
 */
export function FloatingPetals({
  count = 10,
  className,
}: {
  count?: number;
  className?: string;
}) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        left: 4 + seeded(i, 1) * 92,
        size: 11 + seeded(i, 2) * 15,
        duration: 13 + seeded(i, 3) * 12,
        delay: -seeded(i, 4) * 24,
        driftX: (seeded(i, 5) - 0.5) * 180,
        spin: 200 + seeded(i, 6) * 420,
        opacity: 0.4 + seeded(i, 7) * 0.4,
        color: COLORS[i % COLORS.length],
        jasmine: i % 4 === 3,
      })),
    [count],
  );

  return (
    <div
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
      aria-hidden="true"
    >
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal-drift absolute top-0 block"
          style={
            {
              left: `${p.left}%`,
              width: `${p.size}px`,
              '--petal-duration': `${p.duration}s`,
              '--petal-delay': `${p.delay}s`,
              '--petal-drift-x': `${p.driftX}px`,
              '--petal-spin': `${p.spin}deg`,
              '--petal-opacity': p.opacity,
            } as CSSProperties
          }
        >
          {p.jasmine ? (
            <svg viewBox="0 0 24 24" className="h-auto w-full">
              {[0, 72, 144, 216, 288].map((angle) => (
                <ellipse
                  key={angle}
                  cx="12"
                  cy="6.4"
                  rx="3.4"
                  ry="6"
                  fill="#FFFDF9"
                  stroke="#B99A69"
                  strokeWidth="0.5"
                  transform={`rotate(${angle} 12 12)`}
                />
              ))}
              <circle cx="12" cy="12" r="2.2" fill="#C9A86A" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 32" className="h-auto w-full">
              <path
                d="M12 1 C 20 7 23 17 18 25 C 15 30 9 31 6 27 C 1 20 3 9 12 1 Z"
                fill={p.color}
                stroke="rgba(112,44,66,0.18)"
                strokeWidth="0.6"
              />
              <path d="M12 5 C 14 13 14 20 11 27" fill="none" stroke="rgba(112,44,66,0.22)" strokeWidth="0.8" />
            </svg>
          )}
        </span>
      ))}
    </div>
  );
}
