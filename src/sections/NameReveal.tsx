import { useEffect, useId, useLayoutEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { gsap } from '../lib/gsap';
import { wedding } from '../config/wedding';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { CornerFloral, Sprig } from '../components/decor/primitives';
import { Toran } from '../components/decor/Toran';

interface NameRevealProps {
  /** True once the opening gate has begun to part. */
  opened: boolean;
  /** Increments on every open so the reveal replays. */
  playKey: number;
}

/**
 * Letter-by-letter masked text for the calligraphic names. Words stay together
 * as unbreakable groups; generous vertical padding keeps tall script capitals
 * and sweeping descenders intact while still masking the upward reveal.
 */
function SplitName({ text }: { text: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  const wordStarts: number[] = [];
  let letterCount = 0;
  for (const word of words) {
    wordStarts.push(letterCount);
    letterCount += word.length;
  }
  const lastIndex = Math.max(letterCount - 1, 1);
  return (
    <span className="flex flex-wrap items-baseline justify-center gap-x-[0.14em]">
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-flex whitespace-nowrap">
          {Array.from(word).map((char, i) => (
            <span
              key={i}
              className="inline-block pt-[0.35em] -mt-[0.35em] pb-[0.4em] -mb-[0.4em] [clip-path:inset(-0.45em_-0.6em_0em_-0.6em)]"
            >
              <span
                data-letter
                className="inline-block will-change-transform"
                style={
                  {
                    '--foil-span': `${letterCount * 100}%`,
                    '--foil-offset': `${((wordStarts[wordIndex] + i) / lastIndex) * 100}%`,
                  } as CSSProperties
                }
              >
                {char}
              </span>
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

function Flourish({ name }: { name: 'bride' | 'groom' }) {
  const gradientId = `hero-flourish-${name}`;
  return (
    <svg
      data-flourish={name}
      viewBox="0 0 260 26"
      className="mx-auto mt-1.5 h-5 w-44 text-gold sm:mt-2 sm:w-60"
      fill="none"
      stroke={`url(#${gradientId})`}
      strokeWidth="1.3"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--color-gold)" />
          <stop offset="50%" stopColor="var(--color-gold-foil)" />
          <stop offset="100%" stopColor="var(--color-gold)" />
        </linearGradient>
      </defs>
      <path
        data-flourish-path
        pathLength={1}
        d="M6 14 C 56 4 96 24 130 14 C 164 4 204 24 254 14"
      />
      <path
        data-flourish-path
        pathLength={1}
        d="M110 14 C 118 7 126 7 130 14 C 134 7 142 7 150 14"
      />
      <circle data-flourish-dot cx="130" cy="14" r="2.6" fill={`url(#${gradientId})`} stroke="none" />
      <circle data-flourish-dot cx="6" cy="14" r="1.8" fill={`url(#${gradientId})`} stroke="none" />
      <circle data-flourish-dot cx="254" cy="14" r="1.8" fill={`url(#${gradientId})`} stroke="none" />
    </svg>
  );
}

/** Slender gold-foil floral arch framing the names — no circular mandala. */
function HeroArch() {
  const gradientId = `hero-arch-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <svg
      className="absolute left-1/2 top-[8%] h-[84%] w-[min(92vw,820px)] -translate-x-1/2 text-gold/70"
      viewBox="0 0 760 840"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-gold)" />
          <stop offset="35%" stopColor="var(--color-gold-foil)" />
          <stop offset="65%" stopColor="var(--color-brass)" />
          <stop offset="100%" stopColor="var(--color-gold)" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${gradientId})`} strokeLinecap="round">
        <path
          data-hero-arch
          pathLength={1}
          d="M14 840 V300 C 14 140 190 14 380 14 C 570 14 746 140 746 300 V840"
          strokeWidth="1.35"
        />
        <path
          data-hero-arch
          pathLength={1}
          d="M34 840 V304 C 34 156 200 34 380 34 C 560 34 726 156 726 304 V840"
          strokeWidth="0.75"
          strokeOpacity="0.75"
        />
        {/* crown vines and lotus finial */}
        <path
          data-hero-arch
          pathLength={1}
          d="M380 14 C 364 2 340 2 326 14 C 344 20 362 20 380 14 C 398 2 422 2 434 14 C 416 20 398 20 380 14 Z"
          strokeWidth="1"
        />
        <path
          data-hero-arch
          pathLength={1}
          d="M380 34 C 372 48 372 58 380 68 C 388 58 388 48 380 34 Z"
          strokeWidth="1"
          strokeOpacity="0.85"
        />
        <path
          data-hero-arch
          pathLength={1}
          d="M180 74 C 220 42 280 24 326 14 M580 74 C 540 42 480 24 434 14"
          strokeWidth="0.7"
          strokeOpacity="0.5"
        />
      </g>
      <g fill={`url(#${gradientId})`} opacity="0.85">
        <circle cx="380" cy="10" r="3" />
        <circle cx="14" cy="300" r="2.4" />
        <circle cx="746" cy="300" r="2.4" />
      </g>
    </svg>
  );
}

export function NameReveal({ opened, playKey }: NameRevealProps) {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const sprigLRef = useRef<HTMLDivElement>(null);
  const sprigRRef = useRef<HTMLDivElement>(null);
  const playRef = useRef<(() => void) | null>(null);
  const hideRef = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || reduced) return;

    const ctx = gsap.context(() => {
      const eyebrowBride = section.querySelector('[data-hero="eyebrow-bride"]');
      const eyebrowGroom = section.querySelector('[data-hero="eyebrow-groom"]');
      const amp = section.querySelector('[data-hero="amp"]');
      const cue = section.querySelector('[data-hero="cue"]');
      const brideLetters = gsap.utils.toArray<HTMLElement>('[data-name="bride"] [data-letter]', section);
      const groomLetters = gsap.utils.toArray<HTMLElement>('[data-name="groom"] [data-letter]', section);
      const brideFlourish = gsap.utils.toArray<SVGPathElement>(
        '[data-flourish="bride"] [data-flourish-path]',
        section,
      );
      const groomFlourish = gsap.utils.toArray<SVGPathElement>(
        '[data-flourish="groom"] [data-flourish-path]',
        section,
      );
      const brideDots = gsap.utils.toArray<SVGCircleElement>(
        '[data-flourish="bride"] [data-flourish-dot]',
        section,
      );
      const groomDots = gsap.utils.toArray<SVGCircleElement>(
        '[data-flourish="groom"] [data-flourish-dot]',
        section,
      );

      const hide = () => {
        gsap.set([eyebrowBride, eyebrowGroom], { opacity: 0, y: 16 });
        gsap.set([...brideLetters, ...groomLetters], { yPercent: 140, rotate: 7, opacity: 0 });
        gsap.set(amp, { opacity: 0, scale: 0.7, transformOrigin: '50% 50%' });
        gsap.set([...brideFlourish, ...groomFlourish], { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.set([...brideDots, ...groomDots], { opacity: 0, scale: 0, transformOrigin: '50% 50%' });
        gsap.set(cue, { opacity: 0, y: 12 });
      };

      const play = () => {
        hide();
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.55 });
        tl.to(eyebrowBride, { opacity: 1, y: 0, duration: 0.9 }, 0)
          .to(
            brideLetters,
            { yPercent: 0, rotate: 0, opacity: 1, duration: 1.25, stagger: 0.075, ease: 'power4.out' },
            0.12,
          )
          .to(
            brideFlourish,
            { strokeDashoffset: 0, duration: 1.05, stagger: 0.1, ease: 'power2.inOut' },
            0.45,
          )
          .to(brideDots, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' }, 0.8)
          .to(amp, { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.8)' }, 0.55)
          .to(eyebrowGroom, { opacity: 1, y: 0, duration: 0.9 }, 0.72)
          .to(
            groomLetters,
            { yPercent: 0, rotate: 0, opacity: 1, duration: 1.25, stagger: 0.075, ease: 'power4.out' },
            0.82,
          )
          .to(
            groomFlourish,
            { strokeDashoffset: 0, duration: 1.05, stagger: 0.1, ease: 'power2.inOut' },
            1.15,
          )
          .to(groomDots, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' }, 1.5)
          .to(cue, { opacity: 1, y: 0, duration: 0.9 }, 1.65);
      };

      hide();
      hideRef.current = hide;
      playRef.current = play;

      // parallax as the hero scrolls away
      gsap.to(contentRef.current, {
        yPercent: -13,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to(bgRef.current, {
        yPercent: 9,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
      });

      // drifting botanical accents
      gsap.to(sprigLRef.current, { y: -18, duration: 5.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      gsap.to(sprigRRef.current, { y: 16, duration: 6.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });

      // the arch frame draws itself in on first load
      const archPaths = gsap.utils.toArray<SVGPathElement>('[data-hero-arch]', section);
      gsap.set(archPaths, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.to(archPaths, {
        strokeDashoffset: 0,
        duration: 2.6,
        ease: 'power2.inOut',
        stagger: 0.25,
        delay: 0.9,
      });
    }, section);

    return () => {
      playRef.current = null;
      hideRef.current = null;
      ctx.revert();
    };
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    if (opened) playRef.current?.();
    else hideRef.current?.();
  }, [opened, playKey, reduced]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate flex min-h-screen min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-cream px-4 pb-16 pt-28 sm:pb-20 sm:pt-36"
    >
      {/* ------------------------------ backdrop ------------------------------ */}
      <div ref={bgRef} className="absolute inset-0 -z-10">
        <div className="hero-wash absolute inset-0" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(112,44,66,0.08)_100%)]" />

        {/* single focal ornament: a slender gold-foil floral arch */}
        <HeroArch />

        {/* drifting gold dust */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {[
            { left: '18%', top: '28%', delay: '0s', size: '3px' },
            { left: '80%', top: '26%', delay: '2.1s', size: '2px' },
            { left: '25%', top: '70%', delay: '3.8s', size: '2px' },
            { left: '74%', top: '66%', delay: '1.2s', size: '3px' },
            { left: '50%', top: '16%', delay: '4.5s', size: '2px' },
          ].map((dot, i) => (
            <span
              key={i}
              className="gold-dust absolute rounded-full bg-brass/70 shadow-[0_0_8px_rgba(201,164,106,0.7)]"
              style={{
                left: dot.left,
                top: dot.top,
                width: dot.size,
                height: dot.size,
                animationDelay: dot.delay,
              }}
            />
          ))}
        </div>
      </div>

      {/* garland hanging beneath the header line */}
      <Toran variant="hero" className="absolute inset-x-0 top-16 z-20 h-24 w-full sm:h-32 lg:h-40" />

      {/* floating botanical sprigs */}
      <div
        ref={sprigLRef}
        className="pointer-events-none absolute left-[2%] top-[44%] z-10 hidden w-36 opacity-90 lg:block xl:w-44"
      >
        <Sprig className="w-full" />
      </div>
      <div
        ref={sprigRRef}
        className="pointer-events-none absolute right-[2%] top-[48%] z-10 hidden w-36 -scale-x-100 opacity-90 lg:block xl:w-44"
      >
        <Sprig className="w-full" />
      </div>

      {/* restrained corner florals */}
      <CornerFloral className="pointer-events-none absolute left-0 top-full z-10 w-24 origin-top-left -rotate-90 opacity-80 sm:w-36 lg:w-44" />
      <CornerFloral className="pointer-events-none absolute bottom-0 right-0 z-10 w-24 rotate-180 opacity-80 sm:w-36 lg:w-44" />

      {/* ------------------------------ names ------------------------------ */}
      <div ref={contentRef} className="relative z-10 flex w-full max-w-5xl flex-col items-center text-center">
        <h1 className="sr-only">
          {wedding.brideName} and {wedding.groomName} — Wedding Invitation
        </h1>

        {/* Bengali seal */}
        <div
          data-hero="eyebrow-bride"
          className="mb-5 flex flex-col items-center gap-3 sm:mb-7"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-brass/65 bg-cream/70 font-bengali text-[0.72rem] leading-tight text-burgundy shadow-[0_8px_24px_-12px_rgba(112,44,66,0.4),inset_0_0_0_3px_rgba(201,164,106,0.2)] sm:h-16 sm:w-16 sm:text-[0.8rem]">
            শুভ<br />বিবাহ
          </span>
          <p className="eyebrow">The Bride</p>
        </div>

        <div className="relative mt-1">
          <p
            data-name="bride"
            className="name-foil font-script text-[clamp(2.05rem,10.5vw,7rem)] leading-[1.18]"
            aria-hidden="true"
          >
            <SplitName text={wedding.brideName} />
          </p>
          <Flourish name="bride" />
        </div>

        <div data-hero="amp" className="my-2 flex items-center gap-4 sm:my-3 sm:gap-6">
          <span className="h-px w-10 bg-gradient-to-r from-transparent via-brass to-transparent sm:w-20" aria-hidden="true" />
          <span
            className="foil-text font-display text-[2.8rem] italic leading-none sm:text-6xl"
            aria-hidden="true"
          >
            &amp;
          </span>
          <span className="h-px w-10 bg-gradient-to-r from-transparent via-brass to-transparent sm:w-20" aria-hidden="true" />
        </div>

        <p data-hero="eyebrow-groom" className="eyebrow">
          The Groom
        </p>
        <div className="relative mt-1">
          <p
            data-name="groom"
            className="name-foil font-script text-[clamp(2.05rem,10.5vw,7rem)] leading-[1.18]"
            aria-hidden="true"
          >
            <SplitName text={wedding.groomName} />
          </p>
          <Flourish name="groom" />
        </div>

        <div data-hero="cue" className="mt-10 flex flex-col items-center gap-2.5 sm:mt-12">
          <span className="font-label text-[0.6rem] font-medium uppercase tracking-[0.34em] text-gold-ink">
            Scroll to discover
          </span>
          <svg
            viewBox="0 0 24 34"
            className="animate-chevron h-6 w-4 text-gold-ink"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 2 V28 M5 21 L12 28 L19 21" />
          </svg>
        </div>
      </div>
    </section>
  );
}
