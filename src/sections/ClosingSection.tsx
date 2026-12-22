import { useLayoutEffect, useMemo, useRef } from 'react';
import type { CSSProperties } from 'react';
import { RotateCcw } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { brideShortName, groomShortName, wedding } from '../config/wedding';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { cn } from '../lib/cn';
import { splitSentences } from '../lib/wedding';
import { AlpanaMandala, CornerFloral, CornerOrnament } from '../components/decor/primitives';
import { GoldDivider } from '../components/decor/GoldDivider';
import { BirdPair } from '../components/decor/Bird';

interface NameWord {
  text: string;
  type: 'bride' | 'amp' | 'groom';
}

/** The cinematic closing: gold frame, stage drapes, birds, petals and names. */
export function ClosingSection({ onReplay }: { onReplay: () => void }) {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const sentences = useMemo(() => splitSentences(wedding.closingLine), []);

  /*
   * Names are grouped as [bride + &] and [groom] with unbreakable words inside,
   * so long names break into two balanced lines instead of mid-word.
   */
  const nameGroups = useMemo<NameWord[][]>(() => {
    const brideWords: NameWord[] = brideShortName
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((text) => ({ text, type: 'bride' }));
    const groomWords: NameWord[] = groomShortName
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((text) => ({ text, type: 'groom' }));
    return [[...brideWords, { text: '&', type: 'amp' }], groomWords];
  }, []);

  /* Running letter offsets so the foil gradient flows across the whole signoff. */
  const { letterIndex, letterTotal, lastLetterIndex } = useMemo(() => {
    const index: number[][] = [];
    let cursor = 0;
    for (const group of nameGroups) {
      const groupIndex: number[] = [];
      for (const word of group) {
        groupIndex.push(cursor);
        if (word.type !== 'amp') cursor += word.text.length;
      }
      index.push(groupIndex);
    }
    return { letterIndex: index, letterTotal: cursor, lastLetterIndex: Math.max(cursor - 1, 1) };
  }, [nameGroups]);

  useLayoutEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const drapes = gsap.utils.toArray<HTMLElement>('[data-closing-drape]', section);
      const framePaths = gsap.utils.toArray<SVGPathElement>('[data-closing-frame]', section);
      const corners = gsap.utils.toArray<HTMLElement>('[data-closing-corner]', section);
      const florals = gsap.utils.toArray<HTMLElement>('[data-closing-floral]', section);
      const birds = section.querySelector('[data-closing-birds]');
      const words = gsap.utils.toArray<HTMLElement>('[data-closing-word]', section);
      const letters = gsap.utils.toArray<HTMLElement>('[data-closing-letter]', section);
      const signoff = section.querySelector('[data-closing-signoff]');
      const cta = section.querySelector('[data-closing-cta]');
      const glow = section.querySelector('[data-closing-glow]');

      gsap.set(drapes, { xPercent: (i: number) => (i === 0 ? -106 : 106) });
      gsap.set(framePaths, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(corners, { opacity: 0, scale: 0.6, transformOrigin: '50% 50%' });
      gsap.set(florals, { opacity: 0, scale: 0.72, transformOrigin: '50% 50%' });
      gsap.set(birds, { opacity: 0, y: -34, scale: 0.92, transformOrigin: '50% 50%' });
      gsap.set(words, { yPercent: 122, opacity: 0 });
      gsap.set(letters, { yPercent: 140, rotate: 6, opacity: 0 });
      gsap.set(signoff, { opacity: 0, y: 18 });
      gsap.set(cta, { opacity: 0, y: 18 });
      gsap.set(glow, { opacity: 0, scale: 0.8, transformOrigin: '50% 50%' });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: section, start: 'top 62%', once: true },
        defaults: { ease: 'power3.out' },
      });

      tl.to(glow, { opacity: 1, scale: 1, duration: 1.8, ease: 'power2.out' }, 0)
        .to(drapes, { xPercent: 0, duration: 1.5, stagger: 0.12 }, 0)
        .to(framePaths, { strokeDashoffset: 0, duration: 2.3, ease: 'power2.inOut', stagger: 0.22 }, 0.15)
        .to(florals, { opacity: 1, scale: 1, duration: 1.05, stagger: 0.14, ease: 'back.out(1.5)' }, 0.55)
        .to(birds, { opacity: 1, y: 0, scale: 1, duration: 1.15 }, 0.6)
        .to(corners, { opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: 'back.out(1.7)' }, 0.85)
        .to(words, { yPercent: 0, opacity: 1, duration: 1.05, stagger: 0.075, ease: 'power4.out' }, 0.95)
        .to(signoff, { opacity: 1, y: 0, duration: 0.8 }, 1.5)
        .to(letters, { yPercent: 0, rotate: 0, opacity: 1, duration: 1.05, stagger: 0.03, ease: 'power4.out' }, 1.6)
        .to(cta, { opacity: 1, y: 0, duration: 0.8 }, 2.25)
        .call(() => window.dispatchEvent(new Event('petals:burst')), undefined, 1.35)
        .call(
          () => {
            if (birds) {
              gsap.to(birds, { y: -6, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
            }
          },
          undefined,
          2.8,
        );
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="closing"
      className="relative isolate flex min-h-screen min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-cream px-5 py-16 text-center sm:px-8 sm:py-20"
    >
      {/* soft blush backdrop */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_105%,#F0D6CF_0%,#FAF7F2_46%,#FFFDF9_100%)]" />
      <div
        data-closing-glow
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_50%,rgba(255,253,249,0.9)_0%,transparent_58%)]"
      />
      <div className="absolute inset-0 -z-10 flex items-center justify-center">
        <AlpanaMandala className="spin-slow-reverse w-[min(150vw,1150px)] text-gold/[0.10]" />
      </div>

      {/* stage drapes framing the finale */}
      <div data-closing-drape className="absolute inset-y-0 left-0 z-0 w-8 sm:w-16 lg:w-20" aria-hidden="true">
        <div className="curtain-fabric absolute inset-0" />
        <div className="absolute inset-y-0 right-0 w-[4px] bg-gradient-to-b from-gold-light via-gold to-gold-ink" />
        <div className="curtain-fringe absolute inset-x-0 bottom-0 h-4" />
      </div>
      <div data-closing-drape className="absolute inset-y-0 right-0 z-0 w-8 sm:w-16 lg:w-20" aria-hidden="true">
        <div className="curtain-fabric absolute inset-0" />
        <div className="absolute inset-y-0 left-0 w-[4px] bg-gradient-to-b from-gold-light via-gold to-gold-ink" />
        <div className="curtain-fringe absolute inset-x-0 bottom-0 h-4" />
      </div>

      {/* gold frame */}
      <div className="pointer-events-none absolute inset-3 z-10 sm:inset-6" aria-hidden="true">
        <svg
          className="h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <linearGradient id="closing-foil" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--color-gold)" />
              <stop offset="35%" stopColor="var(--color-gold-foil)" />
              <stop offset="70%" stopColor="var(--color-brass)" />
              <stop offset="100%" stopColor="var(--color-gold)" />
            </linearGradient>
          </defs>
          <rect
            data-closing-frame
            pathLength={1}
            x="0.4"
            y="0.4"
            width="99.2"
            height="99.2"
            stroke="url(#closing-foil)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
          <rect
            data-closing-frame
            pathLength={1}
            x="1.1"
            y="1.3"
            width="97.8"
            height="97.4"
            stroke="url(#closing-foil)"
            strokeOpacity="0.5"
            strokeWidth="0.8"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div className="pointer-events-none absolute left-5 top-5 z-30 h-10 w-10 sm:left-9 sm:top-9 sm:h-16 sm:w-16">
        <CornerOrnament data-closing-corner className="h-full w-full text-gold" />
      </div>
      <div className="pointer-events-none absolute right-5 top-5 z-30 h-10 w-10 rotate-90 sm:right-9 sm:top-9 sm:h-16 sm:w-16">
        <CornerOrnament data-closing-corner className="h-full w-full text-gold" />
      </div>
      <div className="pointer-events-none absolute bottom-5 right-5 z-30 h-10 w-10 rotate-180 sm:bottom-9 sm:right-9 sm:h-16 sm:w-16">
        <CornerOrnament data-closing-corner className="h-full w-full text-gold" />
      </div>
      <div className="pointer-events-none absolute bottom-5 left-5 z-30 h-10 w-10 -rotate-90 sm:bottom-9 sm:left-9 sm:h-16 sm:w-16">
        <CornerOrnament data-closing-corner className="h-full w-full text-gold" />
      </div>

      {/* corner florals spilling over the frame */}
      <div className="pointer-events-none absolute left-0 top-full z-20 w-24 origin-top-left -rotate-90 opacity-85 sm:w-36 lg:w-44">
        <CornerFloral data-closing-floral className="w-full" />
      </div>
      <div className="pointer-events-none absolute bottom-0 right-0 z-20 w-24 rotate-180 opacity-85 sm:w-36 lg:w-44">
        <CornerFloral data-closing-floral className="w-full" />
      </div>

      {/* two birds on a flowering branch */}
      <div data-closing-birds className="relative z-10 w-[min(54vw,250px)] sm:w-[min(50vw,270px)]">
        <BirdPair className="w-full" />
      </div>

      {/* closing line */}
      <div className="relative z-10 mt-2 font-display text-[clamp(2.1rem,5.6vw,4.6rem)] leading-[1.08] sm:mt-3">
        {sentences.map((sentence, si) => (
          <span
            key={si}
            className={cn(
              'block',
              si === 0 ? 'font-medium italic text-burgundy' : 'font-medium text-charcoal',
            )}
          >
            {sentence.split(/\s+/).map((word, wi) => (
              <span key={wi}>
                <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                  <span data-closing-word className="inline-block will-change-transform">
                    {word}
                  </span>
                </span>{' '}
              </span>
            ))}
          </span>
        ))}
      </div>

      <GoldDivider draw className="relative z-10 mx-auto mt-5 w-56 text-gold sm:mt-6 sm:w-72" />

      <p data-closing-signoff className="eyebrow relative z-10 mt-5 sm:mt-6">
        {wedding.closingSignoff}
      </p>

      {/* names */}
      <p
        className="name-foil relative z-10 mt-2 flex flex-wrap items-baseline justify-center gap-x-[0.22em] font-script text-[clamp(2.3rem,7.4vw,5.4rem)] leading-[1.18]"
        aria-label={`${brideShortName} and ${groomShortName}`}
      >
        {nameGroups.map((group, groupIndex) => (
          <span
            key={groupIndex}
            className="inline-flex flex-wrap items-baseline justify-center gap-x-[0.2em]"
          >
            {group.map((word, wordIndex) => (
              <span
                key={wordIndex}
                aria-hidden="true"
                className={cn(
                  'inline-flex whitespace-nowrap',
                  word.type === 'amp' && 'px-[0.04em] font-display text-[0.62em] italic text-gold-ink',
                )}
              >
                {Array.from(word.text).map((char, i) => {
                  const foilOffset =
                    word.type === 'amp'
                      ? 0
                      : (letterIndex[groupIndex][wordIndex] + i) / lastLetterIndex;
                  return (
                    <span
                      key={i}
                      className="inline-block pt-[0.35em] -mt-[0.35em] pb-[0.4em] -mb-[0.4em] [clip-path:inset(-0.45em_-0.6em_0em_-0.6em)]"
                    >
                      <span
                        data-closing-letter
                        {...(word.type === 'amp' ? { 'data-foil-skip': '' } : {})}
                        className="inline-block will-change-transform"
                        style={
                          {
                            '--foil-span': `${letterTotal * 100}%`,
                            '--foil-offset': `${foilOffset * 100}%`,
                          } as CSSProperties
                        }
                      >
                        {char}
                      </span>
                    </span>
                  );
                })}
              </span>
            ))}
          </span>
        ))}
      </p>

      <div data-closing-cta className="relative z-10 mt-6 flex flex-col items-center gap-4 sm:mt-7">
        <button
          type="button"
          onClick={onReplay}
          className="group inline-flex items-center gap-2.5 rounded-full border border-gold/70 bg-cream/80 px-6 py-3 font-label text-[0.64rem] font-medium uppercase tracking-[0.28em] text-burgundy transition-all duration-300 hover:scale-[1.03] hover:border-burgundy hover:bg-burgundy hover:text-cream"
        >
          <RotateCcw
            className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-rotate-180"
            strokeWidth={1.6}
            aria-hidden="true"
          />
          Replay the Invitation
        </button>
        <p className="font-bengali text-sm text-gold-ink sm:text-base">শুভ বিবাহ</p>
      </div>
    </section>
  );
}
