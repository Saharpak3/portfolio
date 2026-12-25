/**
 * APP SHELL
 *
 * Layers (back → front)
 *   .scene        fixed WebGL canvas (lazy)  — or .fallback-orb when WebGL is unavailable
 *   .vignette     2D atmosphere
 *   <main>        scrolling HUD sections; pointer-events fall through to the globe
 *   <TopBar>      fixed navigation + toggles
 *   <BootSequence> skippable loader overlay
 *
 * Everything in <main> works without the 3D scene: if WebGL is missing or the
 * scene throws, `webgl` flips to false and the same HUD becomes the 2D site.
 */
import { Component, lazy, Suspense, useRef, type ReactNode } from 'react';
import { AccountModal } from './components/AccountModal';
import { AirlineHub } from './components/AirlineHub';
import { BookingStrip } from './components/BookingStrip';
import { BootSequence } from './components/BootSequence';
import { BriefingSheet } from './components/Briefing';
import { CabinSection } from './components/CabinSection';
import { ETicketModal } from './components/ETicketModal';
import { FlightSchedule } from './components/FlightSchedule';
import { Footer, ViewReadout } from './components/Footer';
import { Hero } from './components/Hero';
import { Network } from './components/Network';
import { OfficialServices } from './components/OfficialServices';
import { TicketTools } from './components/TicketTools';
import { TopBar } from './components/TopBar';
import { useEnvSync, useKeyboard, usePointerParallax, useScrollScenes } from './hooks';
import { useT } from './i18n';
import { useAppStore } from './store/useAppStore';

// The entire 3D stack lives in this chunk.
const Experience = lazy(() => import('./scene/Experience'));

/** Any failure inside the WebGL scene degrades to the 2D experience. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.warn('[Velaryn Airways] 3D scene unavailable, using 2D fallback.', error);
    useAppStore.getState().setWebgl(false);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function App() {
  const t = useT();
  const webgl = useAppStore((s) => s.webgl);
  const mainRef = useRef<HTMLElement>(null);

  useEnvSync();
  useKeyboard();
  useScrollScenes();
  usePointerParallax(mainRef);

  return (
    <>
      <a href="#booking" className="skip-link">
        {t.a11y.skip}
      </a>

      <TopBar />

      {webgl ? (
        <div className="scene" dir="ltr" data-globe tabIndex={0} role="application" aria-label={t.a11y.globe}>
          <SceneBoundary>
            <Suspense fallback={null}>
              <Experience />
            </Suspense>
          </SceneBoundary>
        </div>
      ) : (
        <div className="fallback-orb" aria-hidden="true" />
      )}
      <div className="vignette" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />

      <main ref={mainRef} className="relative z-10">
        <Hero />
        <Network />
        <CabinSection />
        <BookingStrip />
        <FlightSchedule />
        <TicketTools />
        <OfficialServices />
        <AirlineHub />
      </main>
      <Footer />

      <ViewReadout />
      <BriefingSheet />
      <AccountModal />
      <ETicketModal />
      <BootSequence />
    </>
  );
}
