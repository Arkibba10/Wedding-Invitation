import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { CalendarDays, Clock, Landmark, Mail, MapPin, Phone, Sun } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { wedding } from '../config/wedding';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { cn } from '../lib/cn';
import {
  PLACEHOLDER,
  formatWeddingDate,
  formatWeddingDay,
  getCountdown,
  parseWeddingDate,
  resolveRsvpContact,
} from '../lib/wedding';
import { CornerOrnament, Lotus, Sprig } from '../components/decor/primitives';
import { GoldDivider } from '../components/decor/GoldDivider';

/* -------------------------------------------------------------------------- */
/*  Detail field                                                              */
/* -------------------------------------------------------------------------- */

function DetailField({
  icon: Icon,
  label,
  value,
  className,
}: {
  icon: LucideIcon;
  label: string;
  value: string | null;
  className?: string;
}) {
  return (
    <div
      data-field
      className={cn(
        'flex items-center gap-4 px-1 text-left sm:flex-col sm:gap-0 sm:px-2 sm:text-center',
        className,
      )}
    >
      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-cream text-burgundy shadow-[inset_0_0_0_3px_rgba(185,154,105,0.14)] sm:h-14 sm:w-14">
        <Icon className="h-5 w-5 sm:h-[1.35rem] sm:w-[1.35rem]" strokeWidth={1.4} aria-hidden="true" />
      </span>
      <span className="flex min-w-0 flex-col items-start sm:items-center">
        <span className="font-label text-[0.64rem] font-medium uppercase tracking-[0.3em] text-gold-ink sm:mt-4 sm:text-[0.68rem]">
          {label}
        </span>
        {value ? (
          <span className="mt-1.5 max-w-[19rem] font-display text-[1.3rem] font-medium leading-snug text-charcoal sm:mt-2 sm:text-[1.5rem]">
            {value}
          </span>
        ) : (
          <span className="mt-1.5 inline-flex items-center rounded-full border border-dashed border-gold/60 bg-cream/70 px-3.5 py-1 font-label text-[0.62rem] font-medium uppercase tracking-[0.2em] text-burgundy/80 sm:mt-2.5 sm:text-[0.66rem]">
            {PLACEHOLDER}
          </span>
        )}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Countdown — activates only when a valid future date is configured         */
/* -------------------------------------------------------------------------- */

function Countdown({ target }: { target: Date | null }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!target) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  if (!target) {
    return (
      <p className="flex items-center justify-center gap-2.5 font-display text-base italic text-charcoal/65 sm:text-lg">
        <Clock className="h-4 w-4 shrink-0 text-gold-ink" strokeWidth={1.4} aria-hidden="true" />
        The countdown begins the moment the date is announced.
      </p>
    );
  }

  const parts = getCountdown(target, now);

  if (!parts) {
    return (
      <p className="font-display text-lg italic text-burgundy sm:text-xl">
        The celebration has begun — thank you for being part of our story.
      </p>
    );
  }

  const units = [
    { label: 'Days', value: parts.days },
    { label: 'Hours', value: parts.hours },
    { label: 'Minutes', value: parts.minutes },
    { label: 'Seconds', value: parts.seconds },
  ];

  return (
    <div className="w-full max-w-4xl">
      <div className="flex items-center justify-center gap-3 sm:gap-4">
        <span
          className="h-px w-8 bg-gradient-to-r from-transparent to-brass sm:w-14"
          aria-hidden="true"
        />
        <p className="eyebrow text-center">Counting down to the celebration</p>
        <span
          className="h-px w-8 bg-gradient-to-l from-transparent to-brass sm:w-14"
          aria-hidden="true"
        />
      </div>
      <div
        className="mt-5 grid grid-cols-4 gap-2 sm:mt-7 sm:gap-4"
        role="timer"
        aria-live="off"
      >
        {units.map((unit) => (
          <div
            key={unit.label}
            className="countdown-card relative flex min-w-0 flex-col items-center rounded-2xl px-1 py-3 text-center sm:rounded-[1.4rem] sm:px-3 sm:py-6"
          >
            <span className="name-foil block font-display text-[clamp(2rem,8.5vw,5.25rem)] font-semibold leading-none tracking-tight tabular-nums">
              {String(unit.value).padStart(2, '0')}
            </span>
            <span className="mt-2 block font-label text-[0.5rem] font-medium uppercase tracking-[0.12em] text-gold-ink sm:mt-3 sm:text-[0.72rem] sm:tracking-[0.24em]">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  RSVP line — renders a link only when a usable contact is configured       */
/* -------------------------------------------------------------------------- */

function RsvpLine({ contact }: { contact: string | null }) {
  const resolved = resolveRsvpContact(contact);

  if (!resolved) {
    return (
      <p className="font-display text-base italic text-charcoal/65 sm:text-lg">
        RSVP details will be shared soon.
      </p>
    );
  }

  const isEmail = resolved.href.startsWith('mailto:');
  const Icon = isEmail ? Mail : Phone;

  return (
    <a
      href={resolved.href}
      className="group inline-flex items-center gap-2.5 rounded-full border border-gold/60 bg-cream px-5 py-2.5 font-label text-[0.66rem] font-medium uppercase tracking-[0.2em] text-burgundy transition-colors duration-300 hover:border-burgundy hover:bg-burgundy hover:text-cream sm:text-[0.7rem]"
    >
      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
      RSVP · {resolved.label}
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/*  Wedding details section                                                   */
/* -------------------------------------------------------------------------- */

export function WeddingDetails() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const date = useMemo(() => parseWeddingDate(wedding.weddingDate), []);
  const dateText = formatWeddingDate(date);
  const dayText = formatWeddingDay(date);
  const timeText = wedding.weddingTime?.trim() || null;
  const venueText = wedding.venueName?.trim() || null;
  const addressText = wedding.venueAddress?.trim() || null;

  useLayoutEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const head = gsap.utils.toArray<HTMLElement>('[data-details-head]', section);
      const panel = section.querySelector('[data-details-panel]');
      const fields = gsap.utils.toArray<HTMLElement>('[data-field]', section);
      const extras = gsap.utils.toArray<HTMLElement>('[data-details-extra]', section);
      const corners = gsap.utils.toArray<HTMLElement>('[data-details-corner]', section);
      const crest = section.querySelector('[data-details-crest]');

      gsap.set(head, { opacity: 0, y: 26 });
      gsap.set(panel, { opacity: 0, y: 56, scale: 0.975 });
      gsap.set(fields, { opacity: 0, y: 34 });
      gsap.set(extras, { opacity: 0, y: 20 });
      gsap.set(corners, { opacity: 0, scale: 0.7, transformOrigin: '50% 50%' });
      gsap.set(crest, { opacity: 0, scale: 0.7, transformOrigin: '50% 50%' });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: section, start: 'top 70%', once: true },
      });

      tl.to(head, { opacity: 1, y: 0, duration: 1, stagger: 0.12, ease: 'power3.out' })
        .to(panel, { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'power3.out' }, 0.25)
        .to(corners, { opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: 'back.out(1.8)' }, 0.45)
        .to(crest, { opacity: 1, scale: 1, duration: 0.9, ease: 'back.out(1.7)' }, 0.5)
        .to(fields, { opacity: 1, y: 0, duration: 0.9, stagger: 0.13, ease: 'power3.out' }, 0.6)
        .to(extras, { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }, 1.05);
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="details"
      className="relative overflow-hidden bg-cream py-20 sm:py-28 lg:py-32"
    >
      {/* subtle dotted alpana field */}
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#B99A69_1px,transparent_1.2px)] [background-size:30px_30px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_72%)]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <header className="text-center">
          <p data-details-head className="eyebrow">
            Save the Date
          </p>
          <h2
            data-details-head
            className="mt-3 font-display text-[clamp(2.5rem,5.5vw,4.25rem)] font-medium leading-[1.02] text-burgundy"
          >
            Wedding Details
          </h2>
          <GoldDivider draw className="mx-auto mt-5 w-56 text-gold sm:mt-6 sm:w-72" />
        </header>

        <div data-details-panel className="relative mx-auto mt-12 max-w-5xl sm:mt-16">
          <div className="paper-panel relative rounded-[2rem] border border-gold/55 bg-ivory p-2 sm:p-2.5">
            <div className="relative rounded-[1.6rem] border border-gold/30 bg-[radial-gradient(ellipse_at_50%_0%,#FFFDF9_0%,#FAF7F2_75%,#F5EDE2_100%)] px-5 py-9 sm:px-10 sm:py-12">
              {/* corner ornaments — rotation lives on the wrapper, GSAP animates the svg */}
              <div className="pointer-events-none absolute left-3 top-3 h-9 w-9 sm:h-11 sm:w-11">
                <CornerOrnament data-details-corner className="h-full w-full text-gold/70" />
              </div>
              <div className="pointer-events-none absolute right-3 top-3 h-9 w-9 rotate-90 sm:h-11 sm:w-11">
                <CornerOrnament data-details-corner className="h-full w-full text-gold/70" />
              </div>
              <div className="pointer-events-none absolute bottom-3 right-3 h-9 w-9 rotate-180 sm:h-11 sm:w-11">
                <CornerOrnament data-details-corner className="h-full w-full text-gold/70" />
              </div>
              <div className="pointer-events-none absolute bottom-3 left-3 h-9 w-9 -rotate-90 sm:h-11 sm:w-11">
                <CornerOrnament data-details-corner className="h-full w-full text-gold/70" />
              </div>

              {/* lotus crest with sprigs */}
              <div className="mb-9 flex items-center justify-center gap-4 sm:mb-11 sm:gap-6">
                <Sprig className="hidden h-10 w-24 -scale-x-100 opacity-70 sm:block" />
                <div data-details-crest className="shrink-0 text-brass">
                  <Lotus className="h-10 w-16 sm:h-12 sm:w-20" />
                </div>
                <Sprig className="hidden h-10 w-24 opacity-70 sm:block" />
              </div>

              <div className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-6">
                <DetailField
                  icon={CalendarDays}
                  label="Wedding Date"
                  value={dateText}
                  className="lg:col-span-2"
                />
                <DetailField icon={Sun} label="Day" value={dayText} className="lg:col-span-2" />
                <DetailField
                  icon={Clock}
                  label="Ceremony Time"
                  value={timeText}
                  className="sm:col-span-2 lg:col-span-2"
                />
                <DetailField
                  icon={MapPin}
                  label="Venue"
                  value={venueText}
                  className="sm:col-span-2 lg:col-span-3"
                />
                <DetailField
                  icon={Landmark}
                  label="Address"
                  value={addressText}
                  className="sm:col-span-2 lg:col-span-3"
                />
              </div>

              <GoldDivider draw className="mx-auto mt-8 w-56 text-gold sm:mt-10 sm:w-64" />

              <div data-details-extra className="mt-7 flex flex-col items-center gap-5">
                <Countdown target={date} />
                <RsvpLine contact={wedding.rsvpContact} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
