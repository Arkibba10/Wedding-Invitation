import { forwardRef, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';
import { brideShortName, groomShortName, wedding } from '../config/wedding';
import { cn } from '../lib/cn';
import { AlpanaMandala, Conch, CornerFloral, CornerOrnament } from './decor/primitives';
import { GoldDivider } from './decor/GoldDivider';
import { HangingBunch, Toran, Valance } from './decor/Toran';
import { BirdScene } from './decor/Bird';
import { FloatingPetals } from './decor/FloatingPetals';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface OpeningGateProps {
  /** Starts the cinematic entrance once fonts are ready. */
  start: boolean;
  /** Fired as the drapes part, so the page behind can begin its own reveal. */
  onOpened: () => void;
  /** Fired when the gate has fully cleared the screen. */
  onFinished: () => void;
}

/* -------------------------------------------------------------------------- */
/*  Curtain panel — folded maroon fabric with gold trim, fringe and tassel    */
/* -------------------------------------------------------------------------- */

const Curtain = forwardRef<HTMLDivElement, { side: 'left' | 'right' }>(function Curtain(
  { side },
  ref,
) {
  const isLeft = side === 'left';
  return (
    <div
      ref={ref}
      className={cn(
        'absolute inset-y-0 z-10 w-[58%] will-change-transform',
        isLeft ? 'left-0' : 'right-0',
      )}
      aria-hidden="true"
    >
      <div className="curtain-fabric absolute inset-0" />

      {/* depth along the inner edge */}
      <div
        className={cn(
          'absolute inset-y-0 w-12',
          isLeft
            ? 'right-0 bg-gradient-to-l from-black/40 via-black/10 to-transparent'
            : 'left-0 bg-gradient-to-r from-black/40 via-black/10 to-transparent',
        )}
      />
      {/* gold trim */}
      <div
        className={cn('absolute inset-y-0 w-[6px]', isLeft ? 'right-0' : 'left-0')}
        style={{ background: 'linear-gradient(180deg, #DCC79E 0%, #B99A69 45%, #80633C 100%)' }}
      />
      <div
        className={cn('absolute inset-y-0 w-[2px] bg-gold-light/80', isLeft ? 'right-[9px]' : 'left-[9px]')}
      />
      {/* fringe */}
      <div className="curtain-fringe absolute inset-x-0 bottom-0 h-5" />

      {/* tie-back tassel */}
      <svg
        viewBox="0 0 40 120"
        className={cn('absolute top-[46%] h-24 w-7 sm:h-28 sm:w-8', isLeft ? 'right-[-14px]' : 'left-[-14px]')}
        aria-hidden="true"
      >
        <path d="M20 0 V40" stroke="var(--color-gold)" strokeWidth="2.2" />
        <circle cx="20" cy="47" r="7" fill="var(--color-gold)" stroke="#80633C" strokeWidth="1" />
        <path
          d="M14 57 L9 104 M20 57 L20 112 M26 57 L31 104"
          stroke="var(--color-gold)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path d="M12 58 H28" stroke="var(--color-gold-light)" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
});

/* -------------------------------------------------------------------------- */
/*  OpeningGate                                                               */
/* -------------------------------------------------------------------------- */

export function OpeningGate({ start, onOpened, onFinished }: OpeningGateProps) {
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const curtainLRef = useRef<HTMLDivElement>(null);
  const curtainRRef = useRef<HTMLDivElement>(null);
  const valanceRef = useRef<HTMLDivElement>(null);
  const toranRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const birdLRef = useRef<SVGSVGElement>(null);
  const birdRRef = useRef<SVGSVGElement>(null);
  const wingLRef = useRef<SVGGElement>(null);
  const wingRRef = useRef<SVGGElement>(null);
  const entranceTl = useRef<gsap.core.Timeline | null>(null);
  const ambient = useRef<gsap.core.Tween[]>([]);
  const openedRef = useRef(false);
  const [opening, setOpening] = useState(false);
  const [entered, setEntered] = useState(false);

  /* -------- initial states (before the entrance begins) -------- */
  useLayoutEffect(() => {
    if (reduced) return;
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.set([curtainLRef.current, curtainRRef.current], { xPercent: 0 });
      gsap.set(valanceRef.current, { yPercent: -112 });
      gsap.set(toranRef.current, { yPercent: -118, opacity: 0 });
      gsap.set('[data-gate="bunch-l"], [data-gate="bunch-r"]', { yPercent: -118, opacity: 0 });
      gsap.set(cardRef.current, { opacity: 0, scale: 0.9, y: 38, transformPerspective: 1200 });
      gsap.set('[data-card-line]', { opacity: 0, y: 18 });
      gsap.set('[data-card-frame]', { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set('[data-card-glint]', { opacity: 0 });
      gsap.set(buttonRef.current, { opacity: 0, y: 16, scale: 0.95 });
      gsap.set(sheenRef.current, { opacity: 0 });
      gsap.set([birdLRef.current, birdRRef.current], { opacity: 0 });
      gsap.set([wingLRef.current, wingRRef.current], { svgOrigin: '90 96' });
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  /* -------- cinematic entrance -------- */
  useEffect(() => {
    if (!start || reduced) return;

    const root = rootRef.current;
    const card = cardRef.current;
    const curtainL = curtainLRef.current;
    const curtainR = curtainRRef.current;
    const birdL = birdLRef.current;
    const birdR = birdRRef.current;
    const wingL = wingLRef.current;
    const wingR = wingRRef.current;
    if (!root || !card || !curtainL || !curtainR || !birdL || !birdR || !wingL || !wingR) return;

    const lines = gsap.utils.toArray<HTMLElement>('[data-card-line]', root);
    const frames = gsap.utils.toArray<SVGPathElement>('[data-card-frame]', root);
    const glint = root.querySelector<SVGRectElement>('[data-card-glint]');
    const bunches = gsap.utils.toArray<HTMLElement>(
      '[data-gate="bunch-l"], [data-gate="bunch-r"]',
      root,
    );
    const sheenBand = sheenRef.current?.firstElementChild ?? null;

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      delay: 0.08,
      onComplete: () => {
        setEntered(true);
        ambient.current.push(
          gsap.to(card, { y: -7, duration: 3.8, ease: 'sine.inOut', yoyo: true, repeat: -1 }),
          gsap.to(birdL, { y: -4, duration: 2.5, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.3 }),
          gsap.to(birdR, { y: -4, duration: 2.7, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.8 }),
        );
      },
    });
    entranceTl.current = tl;

    // drapes + valance
    tl.to(valanceRef.current, { yPercent: 0, duration: 1.15 }, 0)
      .to(curtainL, { xPercent: -13, duration: 1.75, ease: 'power3.inOut' }, 0.18)
      .to(curtainR, { xPercent: 13, duration: 1.75, ease: 'power3.inOut' }, 0.18)
      // hanging florals
      .to(toranRef.current, { yPercent: 0, opacity: 1, duration: 1.55 }, 0.34)
      .to(bunches, { yPercent: 0, opacity: 1, duration: 1.45, stagger: 0.14 }, 0.44)
      // drapes part further as the card arrives
      .to(curtainL, { xPercent: -31, duration: 2, ease: 'power3.inOut' }, 0.95)
      .to(curtainR, { xPercent: 31, duration: 2, ease: 'power3.inOut' }, 0.95)
      // the card
      .to(card, { opacity: 1, scale: 1, y: 0, duration: 1.4, ease: 'power3.out' }, 1.18)
      .to(frames, { strokeDashoffset: 0, duration: 1.9, ease: 'power2.inOut', stagger: 0.18 }, 1.4)
      .to(lines, { opacity: 1, y: 0, duration: 0.9, stagger: 0.15 }, 1.72)
      .to(buttonRef.current, { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'back.out(1.7)' }, 2.42)
      // gold sheen sweep across the card
      .to(sheenRef.current, { opacity: 1, duration: 0.2, ease: 'none' }, 2.58)
      .fromTo(
        sheenBand,
        { xPercent: -190, skewX: -18 },
        { xPercent: 430, duration: 1.7, ease: 'power2.inOut' },
        2.62,
      )
      .to(sheenRef.current, { opacity: 0, duration: 0.35, ease: 'none' }, 4.1);

    // travelling glint around the gold frame (kept outside the timeline so it can loop forever)
    tl.call(
      () => {
        if (!glint) return;
        gsap.set(glint, { opacity: 1 });
        ambient.current.push(
          gsap.fromTo(
            glint,
            { strokeDashoffset: 0 },
            { strokeDashoffset: -100, duration: 4.8, ease: 'none', repeat: -1 },
          ),
        );
      },
      undefined,
      3.15,
    );

    // birds fly in and settle on their perches
    const flyIn = (
      bird: SVGSVGElement,
      wing: SVGGElement,
      fromX: number,
      fromY: number,
      fromRot: number,
      at: number,
    ) => {
      tl.to(bird, { opacity: 1, duration: 0.25, ease: 'none' }, at)
        .fromTo(
          bird,
          { x: fromX, y: fromY, rotation: fromRot },
          { x: 0, y: 0, rotation: 0, duration: 1.95, ease: 'power2.out' },
          at,
        )
        .to(wing, { rotation: -56, duration: 0.13, repeat: 11, yoyo: true, ease: 'sine.inOut' }, at)
        .to(bird, { y: 8, duration: 0.3, ease: 'power2.in' }, at + 1.95)
        .to(wing, { rotation: 0, duration: 0.35, ease: 'power2.out' }, at + 1.95)
        .to(bird, { y: 0, duration: 0.55, ease: 'power2.out' }, at + 2.25);
    };
    flyIn(birdL, wingL, -520, -320, -26, 1.18);
    flyIn(birdR, wingR, 520, -320, 26, 1.42);

    tl.call(() => buttonRef.current?.focus({ preventScroll: true }), undefined, 2.5);

    return () => {
      tl.kill();
      entranceTl.current = null;
    };
  }, [start, reduced]);

  useEffect(
    () => () => {
      ambient.current.forEach((tween) => tween.kill());
      ambient.current = [];
    },
    [],
  );

  /* -------- opening: unfold the card, part the drapes, release the birds -------- */
  const handleOpen = useCallback(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    setOpening(true);

    const root = rootRef.current;
    const card = cardRef.current;
    const curtainL = curtainLRef.current;
    const curtainR = curtainRRef.current;
    const birds = [birdLRef.current, birdRRef.current].filter(Boolean) as SVGSVGElement[];
    const wings = [wingLRef.current, wingRRef.current].filter(Boolean) as SVGGElement[];

    // settle anything still running, then stop ambient loops
    if (entranceTl.current) {
      entranceTl.current.progress(1).kill();
      entranceTl.current = null;
    }
    ambient.current.forEach((tween) => tween.kill());
    ambient.current = [];

    if (!root || !card || !curtainL || !curtainR) {
      onOpened();
      onFinished();
      return;
    }

    if (reduced) {
      onOpened();
      gsap.to(root, { opacity: 0, duration: 0.25, ease: 'power1.out', onComplete: onFinished });
      return;
    }

    const bunches = gsap.utils.toArray<HTMLElement>(
      '[data-gate="bunch-l"], [data-gate="bunch-r"]',
      root,
    );

    const tl = gsap.timeline({
      defaults: { ease: 'power3.inOut' },
      onComplete: onFinished,
    });

    tl.to(
      card,
      {
        scale: 1.18,
        y: -22,
        rotateX: -44,
        opacity: 0,
        duration: 1.15,
        ease: 'power2.inOut',
        transformPerspective: 1200,
      },
      0,
    )
      .to(
        birds,
        {
          x: (i: number) => (i === 0 ? -540 : 540),
          y: -480,
          rotation: (i: number) => (i === 0 ? -28 : 28),
          opacity: 0,
          duration: 1.35,
          ease: 'power2.in',
          stagger: 0.06,
        },
        0.04,
      )
      .to(wings, { rotation: -58, duration: 0.12, repeat: 8, yoyo: true, ease: 'sine.inOut' }, 0.04)
      .to(curtainL, { xPercent: -104, duration: 1.55, ease: 'power3.inOut' }, 0.12)
      .to(curtainR, { xPercent: 104, duration: 1.55, ease: 'power3.inOut' }, 0.12)
      .to(valanceRef.current, { yPercent: -116, duration: 0.95, ease: 'power3.in' }, 0.22)
      .to(toranRef.current, { yPercent: -120, opacity: 0, duration: 1.05, ease: 'power3.in' }, 0.18)
      .to(bunches, { yPercent: -122, opacity: 0, duration: 1.05, ease: 'power3.in' }, 0.18)
      .add(() => onOpened(), 0.6)
      .to(backdropRef.current, { opacity: 0, duration: 0.95, ease: 'power2.inOut' }, 0.58)
      .to(root, { opacity: 0, duration: 0.35, ease: 'power1.out' }, 1.3);
  }, [onOpened, onFinished, reduced]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-50 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={`Wedding invitation of ${brideShortName} and ${groomShortName}`}
      aria-busy={reduced ? false : !entered}
    >
      {/* ------------------------------ backdrop ------------------------------ */}
      <div ref={backdropRef} className="absolute inset-0 z-0 bg-ivory">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,#FFFDF9_0%,#FAF7F2_42%,#EFE3D2_100%)]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <AlpanaMandala className="spin-slow w-[min(155vw,1180px)] text-gold/[0.14]" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(112,44,66,0.14)_100%)]" />

        {/* corner florals revealed as the drapes part */}
        <CornerFloral className="absolute left-0 top-full w-24 origin-top-left -rotate-90 opacity-80 sm:w-36" />
        <CornerFloral className="absolute bottom-0 right-0 w-24 rotate-180 opacity-80 sm:w-36" />
      </div>

      {/* ------------------------------ curtains ------------------------------ */}
      <Curtain ref={curtainLRef} side="left" />
      <Curtain ref={curtainRRef} side="right" />

      {/* petals drifting in front of the fabric */}
      <FloatingPetals count={10} className="z-[15]" />

      {/* ------------------------------ valance ------------------------------- */}
      <Valance ref={valanceRef} className="absolute inset-x-0 top-0 z-20 h-14 w-full sm:h-24" />

      {/* hanging floral bunches in the top corners */}
      <div
        data-gate="bunch-l"
        className="pointer-events-none absolute -top-1 left-0 z-[25] w-24 sm:w-32 md:w-36"
      >
        <HangingBunch className="w-full" />
      </div>
      <div
        data-gate="bunch-r"
        className="pointer-events-none absolute -top-1 right-0 z-[25] w-24 sm:w-32 md:w-36"
      >
        <HangingBunch flip className="w-full" />
      </div>

      {/* ------------------------------ the card ------------------------------ */}
      <div className="absolute inset-0 z-30 flex overflow-y-auto px-4 py-16 sm:px-6 sm:py-20">
        <div className="relative m-auto w-[min(90vw,34rem)]">
          <div ref={cardRef} className="relative will-change-transform">
            <div className="paper-panel relative overflow-hidden rounded-[12px] bg-cream">
              {/* paper wash */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,#FFFDF9_0%,#FCF7EF_58%,#F3E9DA_100%)]" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(112,44,66,0.07)_100%)]" />

              {/* gold-foil frame + travelling glint */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="gate-card-foil" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="var(--color-gold)" />
                    <stop offset="35%" stopColor="var(--color-gold-foil)" />
                    <stop offset="65%" stopColor="var(--color-brass)" />
                    <stop offset="100%" stopColor="var(--color-gold)" />
                  </linearGradient>
                </defs>
                <rect
                  data-card-frame
                  x="2.4"
                  y="1.7"
                  width="95.2"
                  height="96.6"
                  fill="none"
                  stroke="url(#gate-card-foil)"
                  strokeWidth="1.3"
                  vectorEffect="non-scaling-stroke"
                  pathLength={1}
                />
                <rect
                  data-card-frame
                  x="3.7"
                  y="2.8"
                  width="92.6"
                  height="94.4"
                  fill="none"
                  stroke="url(#gate-card-foil)"
                  strokeOpacity="0.6"
                  strokeWidth="0.8"
                  vectorEffect="non-scaling-stroke"
                  pathLength={1}
                />
                <rect
                  data-card-glint
                  x="2.4"
                  y="1.7"
                  width="95.2"
                  height="96.6"
                  fill="none"
                  stroke="#FFF4D8"
                  strokeWidth="2.6"
                  vectorEffect="non-scaling-stroke"
                  pathLength={100}
                  strokeDasharray="9 91"
                  strokeLinecap="round"
                />
              </svg>

              {/* corner ornaments */}
              <CornerOrnament className="pointer-events-none absolute left-3 top-3 h-11 w-11 text-gold sm:h-16 sm:w-16" />
              <CornerOrnament className="pointer-events-none absolute right-3 top-3 h-11 w-11 rotate-90 text-gold sm:h-16 sm:w-16" />
              <CornerOrnament className="pointer-events-none absolute bottom-3 right-3 h-11 w-11 rotate-180 text-gold sm:h-16 sm:w-16" />
              <CornerOrnament className="pointer-events-none absolute bottom-3 left-3 h-11 w-11 -rotate-90 text-gold sm:h-16 sm:w-16" />

              {/* invitation copy */}
              <div className="relative z-[5] flex flex-col items-center px-7 pb-9 pt-11 text-center sm:px-12 sm:pb-12 sm:pt-14 [@media(max-height:640px)]:pb-7 [@media(max-height:640px)]:pt-8">
                <p data-card-line className="eyebrow">
                  {wedding.familyMessage}
                </p>
                <GoldDivider className="mt-3 w-40 text-gold sm:mt-4 sm:w-48" />
                <p
                  data-card-line
                  className="mt-4 font-display text-[1.3rem] font-medium italic leading-snug text-burgundy sm:mt-5 sm:text-[1.55rem]"
                >
                  {wedding.invitationEyebrow}
                </p>
                <p data-card-line className="mt-1.5 font-display text-[1rem] text-charcoal/80 sm:text-[1.1rem]">
                  {wedding.invitationLead}
                </p>

                <div data-card-line className="mt-4 flex w-full flex-col items-center sm:mt-5">
                  <span className="name-foil text-balance font-script text-[clamp(1.8rem,7.6vw,3.2rem)] leading-[1.05]">
                    {brideShortName}
                  </span>
                  <span className="foil-text my-0.5 font-display text-[1.5rem] italic leading-none sm:text-[1.7rem]">
                    &amp;
                  </span>
                  <span className="name-foil text-balance font-script text-[clamp(1.8rem,7.6vw,3.2rem)] leading-[1.05]">
                    {groomShortName}
                  </span>
                </div>

                <p
                  data-card-line
                  className="mt-2.5 font-bengali text-[0.95rem] font-medium text-gold-ink sm:text-base [@media(max-height:640px)]:hidden"
                >
                  শুভ বিবাহ
                </p>

                <button
                  ref={buttonRef}
                  type="button"
                  onClick={handleOpen}
                  disabled={opening}
                  className="group relative mt-6 inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-gold/70 bg-burgundy px-5 py-3.5 font-label text-[0.64rem] font-medium uppercase tracking-[0.24em] text-cream shadow-[0_14px_30px_-12px_rgba(112,44,66,0.7)] transition-[transform,background-color,box-shadow] duration-300 hover:scale-[1.04] hover:bg-burgundy-deep hover:shadow-[0_18px_36px_-12px_rgba(112,44,66,0.8)] focus-visible:scale-[1.04] active:scale-[0.98] disabled:cursor-default sm:mt-7 sm:px-9 sm:py-4 sm:text-[0.68rem] sm:tracking-[0.3em]"
                >
                  <span className="pointer-events-none absolute inset-[3px] rounded-full border border-gold-light/40" />
                  <span className="btn-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent" />
                  <span className="foil-text relative font-medium">Open Invitation</span>
                  <svg
                    viewBox="0 0 24 24"
                    className="relative h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </div>

            {/* conch medallion on the bottom edge */}
            <div className="pointer-events-none absolute bottom-0 left-1/2 z-30 -translate-x-1/2 translate-y-[46%] rounded-full border border-gold/40 bg-cream px-3 py-1 shadow-[0_6px_18px_-8px_rgba(185,154,105,0.55)]">
              <Conch className="h-6 w-10 sm:h-7 sm:w-12" />
            </div>

            {/* gold sheen sweep */}
            <div
              ref={sheenRef}
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[12px]"
              aria-hidden="true"
            >
              <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            </div>
          </div>

          {/* birds perched on the card corners */}
          <div className="pointer-events-none absolute -left-5 -top-12 z-20 w-28 sm:-left-14 sm:-top-[4.5rem] sm:w-44 md:-left-20 md:w-52">
            <BirdScene birdRef={birdLRef} wingRef={wingLRef} />
          </div>
          <div className="pointer-events-none absolute -right-5 -top-12 z-20 w-28 sm:-right-14 sm:-top-[4.5rem] sm:w-44 md:-right-20 md:w-52">
            <BirdScene mirrored birdRef={birdRRef} wingRef={wingRRef} />
          </div>
        </div>
      </div>

      {/* ------------------------------ toran ------------------------------- */}
      <Toran
        ref={toranRef}
        variant="gate"
        className="gate-toran absolute inset-x-0 top-0 z-40 h-32 w-full sm:h-44 lg:h-52"
      />
    </div>
  );
}
