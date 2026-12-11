import { useState } from 'react';
import { useD3Background } from './hooks/useD3Background';
import { useIcebergDepth } from './hooks/useIcebergDepth';
import { useThemeMode } from './hooks/useThemeMode';
import { useI18n } from './hooks/useI18n';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { TopbarHeader } from './components/atomic/organisms/TopbarHeader';
import { DesktopNavbar } from './components/layout/DesktopNavbar';
import { IcebergProgressMobile } from './components/layout/IcebergProgressMobile';
import { FloatingCta } from './components/layout/FloatingCta';
import { DiagnosticIntakeModal } from './components/ui/DiagnosticIntakeModal';
import { HeroSurface } from './components/sections/HeroSurface';
import { OfferSection } from './components/sections/OfferSection';
import { ValidatorsSection } from './components/sections/ValidatorsSection';
import { BoardIntakeFooter } from './components/atomic/organisms/BoardIntakeFooter';
import { MethodologySection } from './components/sections/MethodologySection';
import { CaseStudiesSection } from './components/sections/CaseStudiesSection';
import { initAnalytics } from './lib/analytics';
import './components/sections/sections.css';
import './components/sections/DepthLayer.css';

export default function App() {
  useSmoothScroll();
  const { mode } = useThemeMode();
  const { activeLayer } = useIcebergDepth();
  const [isIntakeOpen, setIsIntakeOpen] = useState(false);
  const { locale } = useI18n();
  const d3Ref = useD3Background(mode);

  const handleOpenIntake = () => setIsIntakeOpen(true);
  const handleCloseIntake = () => setIsIntakeOpen(false);

  // Initialize analytics on mount
  if (typeof window !== 'undefined') {
    initAnalytics();
  }

  return (
    <div data-atomic="page-landing" className="taas-atomic-app">
      <a href="#problem" className="skip-link">
        {locale === 'es' ? 'Saltar al contenido principal' : 'Skip to main content'}
      </a>
      <div id="d3-canvas-container" ref={d3Ref} />
      <TopbarHeader onOpenIntake={handleOpenIntake} />
      <DesktopNavbar activeLayer={activeLayer} onOpenIntake={handleOpenIntake} />
      <IcebergProgressMobile activeLayer={activeLayer} />
      <FloatingCta />
      <DiagnosticIntakeModal isOpen={isIntakeOpen} onClose={handleCloseIntake} />
      <main className="scroll-container" id="main-content">
        {/* SCROLL 1: PROBLEM + APPROACH + DIFFERENTIATION */}
        <HeroSurface onOpenIntake={handleOpenIntake} />
        
        {/* SCROLL 2: OFFER / COMMERCIAL */}
        <OfferSection />
        
        {/* SCROLL 3: METHODOLOGY */}
        <MethodologySection />
        
        {/* SCROLL 4: VALIDATORS */}
        <ValidatorsSection defaultExpanded={false} />
        
        {/* SCROLL 5: CASE STUDIES */}
        <CaseStudiesSection />
        
        {/* FOOTER / BOARD INTAKE */}
        <BoardIntakeFooter onOpenIntake={handleOpenIntake} />
      </main>
    </div>
  );
}