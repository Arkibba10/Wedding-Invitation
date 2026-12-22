import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from './lib/gsap';
import { useFontsReady } from './hooks/useFontsReady';
import { Preloader } from './components/Preloader';
import { OpeningGate } from './components/OpeningGate';
import { SiteHeader } from './components/SiteHeader';
import { ScrollProgress } from './components/ScrollProgress';
import { SiteFooter } from './components/SiteFooter';
import { PetalField } from './components/decor/PetalField';
import { NameReveal } from './sections/NameReveal';
import { InvitationMessage } from './sections/InvitationMessage';
import { WeddingDetails } from './sections/WeddingDetails';
import { VenueSection } from './sections/VenueSection';
import { ClosingSection } from './sections/ClosingSection';

export default function App() {
  const fontsReady = useFontsReady(800);
  const [preloaderMounted, setPreloaderMounted] = useState(true);
  const [gateMounted, setGateMounted] = useState(true);
  const [gateKey, setGateKey] = useState(0);
  const [opened, setOpened] = useState(false);
  const [playKey, setPlayKey] = useState(0);
  const [showHeader, setShowHeader] = useState(false);

  /* Always begin at the closed invitation, even after a reload. */
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  /* Lock page scrolling while the opening gate is on screen. */
  useEffect(() => {
    const root = document.documentElement;
    if (gateMounted) {
      root.classList.add('overflow-hidden');
      document.body.classList.add('overflow-hidden');
    } else {
      root.classList.remove('overflow-hidden');
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      root.classList.remove('overflow-hidden');
      document.body.classList.remove('overflow-hidden');
    };
  }, [gateMounted]);

  /* Re-measure scroll triggers once the page is free and fonts are ready. */
  useEffect(() => {
    if (gateMounted || !fontsReady) return;
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 140);
    return () => window.clearTimeout(id);
  }, [gateMounted, fontsReady]);

  const handleOpened = useCallback(() => {
    setOpened(true);
    setPlayKey((key) => key + 1);
  }, []);

  const handleGateFinished = useCallback(() => {
    setGateMounted(false);
    setShowHeader(true);
  }, []);

  const handlePreloaderHidden = useCallback(() => setPreloaderMounted(false), []);

  const replay = useCallback(() => {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;

    setShowHeader(false);
    setOpened(false);
    setGateKey((key) => key + 1);
    setGateMounted(true);
  }, []);

  return (
    <>
      {preloaderMounted && <Preloader done={fontsReady} onHidden={handlePreloaderHidden} />}

      <div inert={gateMounted ? true : undefined} aria-hidden={gateMounted ? true : undefined}>
        <ScrollProgress active={!gateMounted} />
        <SiteHeader visible={showHeader} onReplay={replay} />

        <main>
          <NameReveal opened={opened} playKey={playKey} />
          <InvitationMessage />
          <WeddingDetails />
          <VenueSection />
          <ClosingSection onReplay={replay} />
        </main>

        <SiteFooter />
      </div>

      {gateMounted && (
        <OpeningGate
          key={gateKey}
          start={fontsReady}
          onOpened={handleOpened}
          onFinished={handleGateFinished}
        />
      )}

      <PetalField active={!gateMounted} />
    </>
  );
}
