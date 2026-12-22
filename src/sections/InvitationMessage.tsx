import { useLayoutEffect, useMemo, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { wedding } from '../config/wedding';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { AlpanaMandala, Lotus } from '../components/decor/primitives';
import { GoldDivider } from '../components/decor/GoldDivider';

/**
 * The traditional invitation message, staged as a deep-wine interlude between
 * the light hero and the details so the scroll has a dramatic light/dark rhythm.
 * Copy comes from `wedding.invitationMessage` — edit it in the config and it
 * updates here.
 */
export function InvitationMessage() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const words = useMemo(
    () => wedding.invitationMessage.split(/\s+/).filter(Boolean),
    [],
  );

  useLayoutEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const panel = section.querySelector('[data-panel]');
      const wordEls = gsap.utils.toArray<HTMLElement>('[data-word]', section);
      const crest = section.querySelector('[data-crest]');

      gsap.set(panel, { opacity: 0, y: 56, scale: 0.97 });
      gsap.set(wordEls, { yPercent: 118, opacity: 0 });
      gsap.set(crest, { opacity: 0, scale: 0.6, y: -10, transformOrigin: '50% 50%' });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: panel, start: 'top 78%', once: true },
      });

      tl.to(panel, { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'power3.out' })
        .to(crest, { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: 'back.out(1.8)' }, 0.35)
        .to(
          wordEls,
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.02, ease: 'power3.out' },
          0.4,
        );
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="invitation"
      className="relative isolate overflow-hidden bg-wine py-24 text-cream sm:py-32 lg:py-40"
    >
      {/* warm brass glow and deep vignette */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_65%_55%_at_50%_38%,rgba(201,164,106,0.2)_0%,transparent_72%),radial-gradient(ellipse_at_50%_120%,rgba(38,11,22,0.85)_0%,transparent_65%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(20,5,12,0.5)_100%)]" />

      {/* subtle watermark mandala behind the panel */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <AlpanaMandala className="spin-slow-reverse w-[min(150vw,980px)] text-brass/[0.09]" />
      </div>

      {/* gentle gold dust */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        {[
          { left: '14%', top: '22%', delay: '0s', size: '3px' },
          { left: '82%', top: '30%', delay: '1.8s', size: '2px' },
          { left: '24%', top: '76%', delay: '3.2s', size: '2px' },
          { left: '76%', top: '72%', delay: '4.6s', size: '3px' },
          { left: '50%', top: '14%', delay: '2.4s', size: '2px' },
        ].map((dot, i) => (
          <span
            key={i}
            className="gold-dust absolute rounded-full bg-gold-foil shadow-[0_0_8px_rgba(243,226,190,0.8)]"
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

      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brass/60 to-transparent" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <div
          data-panel
          className="relative mx-auto max-w-3xl rounded-t-[7rem] rounded-b-[2rem] border border-brass/45 bg-wine-deep/70 px-6 pb-14 pt-20 text-center shadow-[0_40px_100px_-40px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(243,226,190,0.14)] backdrop-blur-[2px] sm:rounded-t-[11rem] sm:px-14 sm:pb-20 sm:pt-28"
        >
          <div className="pointer-events-none absolute inset-2.5 rounded-t-[6.4rem] rounded-b-[1.5rem] border border-brass/25 sm:inset-3.5 sm:rounded-t-[10rem]" />

          {/* lotus crest */}
          <div
            data-crest
            className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brass/60 bg-wine p-2 text-brass shadow-[0_8px_25px_-8px_rgba(0,0,0,0.7),0_0_30px_-10px_rgba(201,164,106,0.5)] sm:p-3"
          >
            <Lotus className="h-10 w-16 sm:h-12 sm:w-20" />
          </div>

          <p className="eyebrow foil-text">A Joyful Invitation</p>
          <p className="mt-2 font-bengali text-base font-medium text-gold-foil sm:text-lg">
            শুভ বিবাহ
          </p>

          <GoldDivider onDark className="mx-auto mt-4 w-52 text-brass sm:mt-5 sm:w-64" />

          <p className="mt-7 font-display text-[clamp(1.45rem,2.7vw,2.1rem)] font-medium leading-[1.6] text-cream/95 sm:mt-9">
            {words.map((word, i) => (
              <span key={`${word}-${i}`}>
                <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                  <span data-word className="inline-block will-change-transform">
                    {word}
                  </span>
                </span>
                {i < words.length - 1 ? ' ' : ''}
              </span>
            ))}
          </p>

          <GoldDivider onDark className="mx-auto mt-8 w-52 text-brass sm:mt-10 sm:w-64" />

          <p className="mt-5 font-display text-lg italic text-gold-foil/85 sm:text-xl">
            {wedding.familyMessage}
          </p>
        </div>
      </div>
    </section>
  );
}
