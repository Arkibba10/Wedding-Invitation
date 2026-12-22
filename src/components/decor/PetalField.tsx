import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface Petal {
  x: number;
  y: number;
  size: number;
  vy: number;
  vx: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  rot: number;
  vrot: number;
  flip: number;
  vflip: number;
  alpha: number;
  color: string;
  kind: 0 | 1;
}

const ROSE_COLORS = ['#D2A09A', '#C98F92', '#E3B7AF', '#C07C86', '#DCC79E', '#EBCFC9'];
const JASMINE = '#FFFDF9';

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

/**
 * Ambient drifting rose petals and jasmine blossoms on a single canvas.
 * Petal count adapts to viewport width, pauses when the tab is hidden, and
 * the whole field is skipped for users who prefer reduced motion.
 * Dispatch `window.dispatchEvent(new Event('petals:burst'))` for a flurry.
 */
export function PetalField({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = canvasRef.current;
    const context = el?.getContext('2d');
    if (!el || !context) return;
    const canvas: HTMLCanvasElement = el;
    const ctx: CanvasRenderingContext2D = context;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let raf = 0;
    let last = 0;
    let running = false;
    let burst = 0;
    const petals: Petal[] = [];

    const baseCount = () => (width < 640 ? 8 : width < 1024 ? 14 : 22);
    const maxCount = () => baseCount() + 14;

    function makePetal(initial: boolean, fromTop = false): Petal {
      const kind: 0 | 1 = Math.random() < 0.16 ? 1 : 0;
      const size = kind === 1 ? rand(4.5, 7) : rand(7, 13);
      return {
        x: rand(-40, width + 40),
        y: initial
          ? rand(-height * 0.2, height)
          : fromTop
            ? rand(-90, -20)
            : rand(-height * 0.25, -20),
        size,
        vy: kind === 1 ? rand(16, 30) : rand(18, 42),
        vx: rand(-10, 16),
        swayAmp: rand(14, 42),
        swaySpeed: rand(0.35, 0.9),
        phase: rand(0, Math.PI * 2),
        rot: rand(0, Math.PI * 2),
        vrot: rand(-0.7, 0.7),
        flip: rand(0, Math.PI * 2),
        vflip: rand(0.6, 1.6),
        alpha: kind === 1 ? rand(0.65, 0.9) : rand(0.5, 0.85),
        color:
          kind === 1 ? JASMINE : ROSE_COLORS[Math.floor(Math.random() * ROSE_COLORS.length)],
        kind,
      };
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      petals.length = 0;
      const target = baseCount();
      for (let i = 0; i < target; i++) petals.push(makePetal(true));
    }

    function drawPetal(p: Petal) {
      const s = p.size;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(p.flip)));
      ctx.globalAlpha = p.alpha;

      if (p.kind === 1) {
        ctx.fillStyle = p.color;
        for (let i = 0; i < 5; i++) {
          ctx.save();
          ctx.rotate((i * Math.PI * 2) / 5);
          ctx.beginPath();
          ctx.ellipse(0, -s * 0.9, s * 0.5, s * 0.95, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.fillStyle = '#C9A86A';
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.36, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 0.95, -s * 0.55, s * 0.72, s * 0.62, 0, s);
        ctx.bezierCurveTo(-s * 0.72, s * 0.62, -s * 0.95, -s * 0.55, 0, -s);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.strokeStyle = 'rgba(112, 44, 66, 0.22)';
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.72);
        ctx.quadraticCurveTo(s * 0.24, 0, 0, s * 0.78);
        ctx.stroke();
      }
      ctx.restore();
    }

    function frame(time: number) {
      if (!running) return;
      const dt = Math.min(0.05, (time - last) / 1000 || 0.016);
      last = time;

      ctx.clearRect(0, 0, width, height);

      if (burst > 0 && petals.length < maxCount()) {
        petals.push(makePetal(false, true));
        burst -= 1;
      }

      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.phase += p.swaySpeed * dt;
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(p.phase) * p.swayAmp) * dt;
        p.rot += p.vrot * dt;
        p.flip += p.vflip * dt;

        if (p.y > height + 40 || p.x < -120 || p.x > width + 120) {
          if (petals.length > baseCount()) {
            petals.splice(i, 1);
            continue;
          }
          Object.assign(p, makePetal(false, true));
        }
        drawPetal(p);
      }

      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (running || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    function onVisibility() {
      if (document.hidden) stop();
      else if (active) start();
    }

    function onBurst() {
      burst = Math.min(14, burst + 10);
    }

    resize();
    seed();
    window.addEventListener('resize', resize);
    window.addEventListener('petals:burst', onBurst);
    document.addEventListener('visibilitychange', onVisibility);

    if (active) start();

    return () => {
      stop();
      window.removeEventListener('resize', resize);
      window.removeEventListener('petals:burst', onBurst);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reduced, active]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}
