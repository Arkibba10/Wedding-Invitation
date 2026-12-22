import { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { wedding } from '../config/wedding';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { isSafeHttpUrl } from '../lib/wedding';
import { CornerFloral, Lotus } from '../components/decor/primitives';
import { GoldDivider } from '../components/decor/GoldDivider';
import { MandapIllustration } from '../components/decor/Mandap';

/**
 * The celebration venue. Until a real venue and map link are configured the
 * section shows an illustrated placeholder — the Google Maps button stays
 * hidden unless both a venue (name or address) and a valid link are supplied.
 */
export function VenueSection() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const artRef = useRef<HTMLDivElement>(null);

  const venueName = wedding.venueName?.trim() || null;
  const venueAddress = wedding.venueAddress?.trim() || null;
  const directions = wedding.venueDirections?.trim() || null;
  const photoUrl = isSafeHttpUrl(wedding.venuePhotoUrl) ? wedding.venuePhotoUrl : null;
  const hasVenue = Boolean(venueName || venueAddress);
  const mapUrl = hasVenue && isSafeHttpUrl(wedding.googleMapsUrl) ? wedding.googleMapsUrl : null;
  const mapEmbedUrl =
    hasVenue && isSafeHttpUrl(wedding.googleMapsEmbedUrl) ? wedding.googleMapsEmbedUrl : null;

  useLayoutEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const head = gsap.utils.toArray<HTMLElement>('[data-venue-head]', section);
      const frame = section.querySelector('[data-venue-frame]');
      const copy = gsap.utils.toArray<HTMLElement>('[data-venue-copy]', section);
      const florals = gsap.utils.toArray<HTMLElement>('[data-venue-floral]', section);

      const arch = gsap.utils.toArray('[data-m="arch"]', section);
      const floor = gsap.utils.toArray('[data-m="floor"]', section);
      const pillars = gsap.utils.toArray('[data-m="pillar"]', section);
      const drapes = gsap.utils.toArray('[data-m="drape"]', section);
      const canopy = gsap.utils.toArray('[data-m="canopy"]', section);
      const garlands = gsap.utils.toArray('[data-m="garland"]', section);
      const pots = gsap.utils.toArray('[data-m="pot"]', section);
      const lanterns = gsap.utils.toArray('[data-m="lantern"]', section);

      const setIf = (targets: unknown[], vars: gsap.TweenVars) => {
        if (targets.length > 0) gsap.set(targets, vars);
      };

      gsap.set(head, { opacity: 0, y: 24 });
      gsap.set(frame, { opacity: 0, y: 50, scale: 0.95 });
      gsap.set(copy, { opacity: 0, y: 26 });
      gsap.set(florals, { opacity: 0, scale: 0.75, transformOrigin: '50% 50%' });
      setIf(arch, { opacity: 0, scaleY: 0.9, transformOrigin: '50% 100%' });
      setIf(floor, { opacity: 0, scaleX: 0.75, transformOrigin: '50% 50%' });
      setIf(pillars, { opacity: 0, y: 36 });
      setIf(drapes, { opacity: 0, y: -24 });
      setIf(canopy, { opacity: 0, y: -36 });
      setIf(garlands, { opacity: 0, scaleY: 0, transformOrigin: '50% 0%' });
      setIf(pots, { opacity: 0, scale: 0.55, transformOrigin: '50% 100%' });
      setIf(lanterns, { opacity: 0, y: -24 });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: section, start: 'top 68%', once: true },
      });

      tl.to(head, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' })
        .to(frame, { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'power3.out' }, 0.2)
        .to(copy, { opacity: 1, y: 0, duration: 0.95, stagger: 0.13, ease: 'power3.out' }, 0.7);

      if (arch.length > 0) {
        tl.to(arch, { opacity: 1, scaleY: 1, duration: 1.1, ease: 'power3.out' }, 0.45)
          .to(floor, { opacity: 1, scaleX: 1, duration: 0.9, ease: 'power3.out' }, 0.55)
          .to(pillars, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' }, 0.65)
          .to(drapes, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out' }, 0.8)
          .to(canopy, { opacity: 1, y: 0, duration: 0.95, ease: 'power3.out' }, 0.85)
          .to(garlands, { opacity: 1, scaleY: 1, duration: 0.85, stagger: 0.07, ease: 'power2.out' }, 1.0)
          .to(lanterns, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' }, 1.05)
          .to(pots, { opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: 'back.out(1.6)' }, 1.1);
      }

      tl.to(florals, { opacity: 1, scale: 1, duration: 0.8, stagger: 0.12, ease: 'back.out(1.7)' }, 1.15);

      // gentle parallax on the illustration
      if (artRef.current) {
        gsap.to(artRef.current, {
          yPercent: -7,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="celebration"
      className="relative overflow-hidden bg-parchment py-20 sm:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_20%,#FBF6EE_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <header className="text-center">
          <p data-venue-head className="eyebrow">
            Where We Celebrate
          </p>
          <h2
            data-venue-head
            className="mt-3 font-display text-[clamp(2.4rem,5.5vw,4.25rem)] font-medium uppercase leading-[1.02] tracking-[0.04em] text-burgundy"
          >
            The Celebration
          </h2>
          <GoldDivider draw className="mx-auto mt-5 w-56 text-gold sm:mt-6 sm:w-72" />
        </header>

        <div className="mt-12 grid items-center gap-12 sm:mt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* illustration / photograph */}
          <div ref={artRef} className="relative mx-auto w-full max-w-xl">
            <div data-venue-frame className="relative">
              <div className="paper-panel relative overflow-hidden rounded-t-[7rem] rounded-b-[2rem] border border-brass/45 bg-cream p-2.5 sm:rounded-t-[10rem] sm:p-3">
                <div className="relative overflow-hidden rounded-t-[6rem] rounded-b-[1.5rem] bg-[radial-gradient(120%_100%_at_50%_0%,#FFFDF9_0%,#F8F1E6_100%)] sm:rounded-t-[9rem]">
                  {photoUrl ? (
                    <img
                      src={photoUrl}
                      alt={venueName ? `${venueName} — wedding venue` : 'Wedding venue'}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full object-cover"
                    />
                  ) : (
                    <MandapIllustration />
                  )}
                  <div className="pointer-events-none absolute inset-0 rounded-t-[6rem] rounded-b-[1.5rem] shadow-[inset_0_0_0_1px_rgba(185,154,105,0.35)] sm:rounded-t-[9rem]" />
                </div>
              </div>

              {/* lotus crest */}
              <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brass/50 bg-cream p-2 text-brass shadow-[0_6px_20px_-8px_rgba(185,154,105,0.5)]">
                <Lotus className="h-9 w-14 sm:h-11 sm:w-16" />
              </div>
            </div>

            <div className="pointer-events-none absolute left-0 top-full w-20 origin-top-left -rotate-90 opacity-75 sm:w-28">
              <CornerFloral data-venue-floral className="w-full" />
            </div>
            <div className="pointer-events-none absolute bottom-0 right-0 w-20 rotate-180 opacity-75 sm:w-28">
              <CornerFloral data-venue-floral className="w-full" />
            </div>
          </div>

          {/* copy */}
          <div className="text-center lg:text-left">
            {hasVenue ? (
              <>
                {venueName && (
                  <p
                    data-venue-copy
                    className="font-display text-[clamp(2rem,4vw,3rem)] font-medium leading-tight text-burgundy"
                  >
                    {venueName}
                  </p>
                )}
                {!venueAddress && (
                  <p
                    data-venue-copy
                    className="mx-auto mt-4 max-w-md font-display text-lg italic text-charcoal/70 lg:mx-0"
                  >
                    Full address will be announced soon.
                  </p>
                )}
                {venueAddress && (
                  <p
                    data-venue-copy
                    className="mx-auto mt-4 max-w-md font-display text-xl leading-relaxed text-charcoal/85 lg:mx-0"
                  >
                    {venueAddress}
                  </p>
                )}
                {directions && (
                  <p
                    data-venue-copy
                    className="mx-auto mt-4 max-w-md font-display text-lg italic leading-relaxed text-charcoal/70 lg:mx-0"
                  >
                    {directions}
                  </p>
                )}
                {(mapUrl || mapEmbedUrl) && (
                  <div data-venue-copy className="mt-8">
                    {mapUrl && (
                      <a
                        href={mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2.5 rounded-full border border-burgundy/70 bg-burgundy px-6 py-3 font-label text-[0.66rem] font-medium uppercase tracking-[0.26em] text-cream transition-colors duration-300 hover:bg-burgundy-deep"
                      >
                        <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                        Open in Google Maps
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </a>
                    )}
                    {mapEmbedUrl && (
                      <div className="mt-7">
                        <div className="map-frame paper-panel overflow-hidden rounded-[1.4rem] p-2 sm:p-2.5">
                          <div className="flex items-center justify-between px-2 pb-2 pt-1 text-left sm:px-3">
                            <span className="eyebrow">Find Us</span>
                            <Compass
                              className="h-4 w-4 text-brass"
                              strokeWidth={1.4}
                              aria-hidden="true"
                            />
                          </div>
                          <div className="map-tint relative overflow-hidden rounded-[1rem] border border-brass/30 bg-parchment">
                            <iframe
                              title={
                                venueName
                                  ? `Google Maps preview of ${venueName}`
                                  : 'Google Maps preview of the wedding venue'
                              }
                              src={mapEmbedUrl}
                              loading="lazy"
                              referrerPolicy="no-referrer-when-downgrade"
                              allowFullScreen
                              className="block h-64 w-full border-0 sm:h-72"
                            />
                            <div className="pointer-events-none absolute inset-0 rounded-[1rem] shadow-[inset_0_0_0_1px_rgba(185,154,105,0.35)]" />
                          </div>
                          <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-3 text-left sm:px-3">
                            <span className="font-display text-base italic text-burgundy">
                              {venueName ?? 'Our celebration venue'}
                            </span>
                            {mapUrl && (
                              <a
                                href={mapUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="shrink-0 font-label text-[0.58rem] font-medium uppercase tracking-[0.2em] text-gold-ink underline decoration-brass/60 underline-offset-4 transition-colors hover:text-burgundy"
                              >
                                Get directions
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </>
            ) : (
              <>
                <p
                  data-venue-copy
                  className="font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium italic leading-[1.2] text-burgundy"
                >
                  Venue details will be announced soon.
                </p>
                <p
                  data-venue-copy
                  className="mx-auto mt-5 max-w-md font-display text-lg leading-relaxed text-charcoal/75 sm:text-xl lg:mx-0"
                >
                  We are choosing the perfect place to celebrate with you. The location,
                  directions and a map will appear here as soon as they are confirmed.
                </p>
                <div
                  data-venue-copy
                  className="mt-7 flex items-center justify-center gap-3 lg:justify-start"
                >
                  <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
                  <span className="font-bengali text-base text-gold-ink">শুভ বিবাহ</span>
                  <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
