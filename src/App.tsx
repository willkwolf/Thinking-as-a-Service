import { useState } from 'react';
import { useD3Background } from './hooks/useD3Background';
import { useIcebergDepth } from './hooks/useIcebergDepth';
import { useThemeMode } from './hooks/useThemeMode';
import { useI18n } from './hooks/useI18n';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { KineticCursor } from './components/atomic/atoms/KineticCursor';
import { TopbarHeader } from './components/atomic/organisms/TopbarHeader';
import { HeroMonumental } from './components/atomic/organisms/HeroMonumental';
import { DirectorManifesto } from './components/atomic/organisms/DirectorManifesto';
import { EmpiricalInsightsGrid } from './components/atomic/organisms/EmpiricalInsightsGrid';
import { AdvisoryPractices } from './components/atomic/organisms/AdvisoryPractices';
import { CemstwoAttractorLab } from './components/atomic/organisms/CemstwoAttractorLab';
import { ActionPlaybookSection } from './components/atomic/organisms/ActionPlaybookSection';
import { BoardIntakeFooter } from './components/atomic/organisms/BoardIntakeFooter';
import { DesktopNavbar } from './components/layout/DesktopNavbar';
import { IcebergProgressMobile } from './components/layout/IcebergProgressMobile';
import { FloatingCta } from './components/layout/FloatingCta';
import { DiagnosticIntakeModal } from './components/ui/DiagnosticIntakeModal';
import { DiagnosisLayer } from './components/sections/DiagnosisLayer';
import { FormulaLayer } from './components/sections/FormulaLayer';
import { DepthLayer } from './components/sections/DepthLayer';
import { EvidenceLayer } from './components/sections/EvidenceLayer';
import { SignalLayer } from './components/sections/SignalLayer';
import { ProposalLayer } from './components/sections/ProposalLayer';
import './components/sections/sections.css';
import './components/sections/DepthLayer.css';

export default function App() {
  // Initialize Lenis frictionless smooth scrolling (Axiom Research engine)
  useSmoothScroll();
  const { mode } = useThemeMode();
  const { activeLayer } = useIcebergDepth();
  const [isIntakeOpen, setIsIntakeOpen] = useState(false);
  const { locale } = useI18n();
  const d3Ref = useD3Background(mode);

  const handleOpenIntake = () => setIsIntakeOpen(true);
  const handleCloseIntake = () => setIsIntakeOpen(false);

  return (
    <div data-atomic="page-landing" className="taas-atomic-app">
      <KineticCursor />
      <a href="#hero" className="skip-link">
        {locale === 'es' ? 'Saltar al contenido principal' : 'Skip to main content'}
      </a>
      <div id="d3-canvas-container" ref={d3Ref} />
      <TopbarHeader onOpenIntake={handleOpenIntake} />
      <DesktopNavbar activeLayer={activeLayer} onOpenIntake={handleOpenIntake} />
      <IcebergProgressMobile activeLayer={activeLayer} />
      <FloatingCta />
      <DiagnosticIntakeModal isOpen={isIntakeOpen} onClose={handleCloseIntake} />
      <main className="scroll-container" id="main-content">
        <HeroMonumental onOpenIntake={handleOpenIntake} />
        <DirectorManifesto />
        <DiagnosisLayer onOpenIntake={handleOpenIntake} />
        <EmpiricalInsightsGrid />
        <EvidenceLayer />
        <FormulaLayer />
        <CemstwoAttractorLab />
        <SignalLayer />
        <AdvisoryPractices />
        <ActionPlaybookSection onOpenIntake={handleOpenIntake} />
        <ProposalLayer />
        <DepthLayer />
        <BoardIntakeFooter onOpenIntake={handleOpenIntake} />
      </main>
    </div>
  );
}
