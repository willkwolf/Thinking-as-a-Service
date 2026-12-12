import { Suspense, useState } from 'react';
import { useD3Background } from './hooks/useD3Background';
import { useIcebergDepth } from './hooks/useIcebergDepth';
import { useThemeMode } from './hooks/useThemeMode';
import { useI18n } from './hooks/useI18n';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { DesktopNavbar } from './components/layout/DesktopNavbar';
import { IcebergProgressMobile } from './components/layout/IcebergProgressMobile';
import { FloatingCta } from './components/layout/FloatingCta';
import { DiagnosticIntakeModal } from './components/ui/DiagnosticIntakeModal';
import { HookSection } from './components/sections/HookSection';
import { DiagnosisSection } from './components/sections/DiagnosisSection';
import { EvidenceSection } from './components/sections/EvidenceSection';
import { CemstwoSection } from './components/sections/CemstwoSection';
import { InsightSection } from './components/sections/InsightSection';
import { DifferentiationSection } from './components/sections/DifferentiationSection';
import { ApproachSection } from './components/sections/ApproachSection';
import { PlaybookSection } from './components/sections/PlaybookSection';
import { AuthoritySection } from './components/sections/AuthoritySection';
import { ProofSection } from './components/sections/ProofSection';
import { OfferSection } from './components/sections/OfferSection';
import { RiskSection } from './components/sections/RiskSection';
import { CloseSection } from './components/sections/CloseSection';
import { BoardIntakeFooter } from './components/atomic/organisms/BoardIntakeFooter';
import { SectionSkeleton } from './components/ui/SectionSkeleton';
import './components/sections/sections.css';

export default function App() {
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
      <a href="#hook" className="skip-link">
        {locale === 'es' ? 'Saltar al contenido principal' : 'Skip to main content'}
      </a>
      <div id="d3-canvas-container" ref={d3Ref} />
      <DesktopNavbar activeLayer={activeLayer} onOpenIntake={handleOpenIntake} />
      <IcebergProgressMobile activeLayer={activeLayer} />
      <FloatingCta />
      <DiagnosticIntakeModal isOpen={isIntakeOpen} onClose={handleCloseIntake} />
      <main className="scroll-container" id="main-content">
        {/* SCROLL 1: HOOK — Headline, subheadline, stats, topology */}
        <HookSection onOpenIntake={handleOpenIntake} />

        {/* SCROLL 2: DIAGNOSIS — External/internal complexity + bullets */}
        <DiagnosisSection />

        {/* SCROLL 3: EVIDENCE — Video 07:36 + key points */}
        <EvidenceSection />

        {/* SCROLL 4: CEMSTWO — 7D network graph (lazy loaded) */}
        <Suspense fallback={<SectionSkeleton />}>
          <CemstwoSection />
        </Suspense>

        {/* SCROLL 5: INSIGHT — Good vs bad complexity + tipping point */}
        <InsightSection />

        {/* SCROLL 6: DIFFERENTIATION — Why traditional approaches fail */}
        <DifferentiationSection />

        {/* SCROLL 7: APPROACH — 3 steps + principles */}
        <ApproachSection />

        {/* SCROLL 8: PLAYBOOK — 4-step delivery + CTA */}
        <PlaybookSection />

        {/* SCROLL 9: AUTHORITY — Dr. Andrés López Astudillo */}
        <AuthoritySection />

        {/* SCROLL 10: PROOF — BPO + Megatendencias Kumu maps */}
        <Suspense fallback={<SectionSkeleton />}>
          <ProofSection />
        </Suspense>

        {/* SCROLL 11: OFFER — Land & Expand pricing */}
        <OfferSection onOpenIntake={handleOpenIntake} />

        {/* SCROLL 12: RISK — 2026 operational risk metrics */}
        <RiskSection />

        {/* SCROLL 13: CLOSE — Simplicity matrix question + final CTA */}
        <CloseSection onOpenIntake={handleOpenIntake} />

        {/* FOOTER / BOARD INTAKE */}
        <BoardIntakeFooter onOpenIntake={handleOpenIntake} />
      </main>
    </div>
  );
}
