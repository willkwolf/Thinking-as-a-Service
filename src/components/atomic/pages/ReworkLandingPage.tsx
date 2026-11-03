import { useState } from 'react';
import { CSuiteMutatedLayout } from '../templates/CSuiteMutatedLayout';
import { TopbarHeader } from '../organisms/TopbarHeader';
import { HeroMonumental } from '../organisms/HeroMonumental';
import { DirectorManifesto } from '../organisms/DirectorManifesto';
import { EmpiricalInsightsGrid } from '../organisms/EmpiricalInsightsGrid';
import { AdvisoryPractices } from '../organisms/AdvisoryPractices';
import { CemstwoAttractorLab } from '../organisms/CemstwoAttractorLab';
import { ActionPlaybookSection } from '../organisms/ActionPlaybookSection';
import { BoardIntakeFooter } from '../organisms/BoardIntakeFooter';
import { DiagnosticIntakeModal } from '../../ui/DiagnosticIntakeModal';
import { FloatingCta } from '../../layout/FloatingCta';

/**
 * ReworkLandingPage: Unified atomic front-end page.
 * Completely assembled from atomic primitives without layout patches or hardcoded text coupling.
 */
export function ReworkLandingPage() {
  const [isIntakeOpen, setIsIntakeOpen] = useState(false);

  const handleOpenIntake = () => setIsIntakeOpen(true);
  const handleCloseIntake = () => setIsIntakeOpen(false);

  return (
    <div data-atomic="page-landing">
      <CSuiteMutatedLayout
        header={<TopbarHeader onOpenIntake={handleOpenIntake} />}
        footer={<BoardIntakeFooter onOpenIntake={handleOpenIntake} />}
      >
        <HeroMonumental onOpenIntake={handleOpenIntake} />
        <DirectorManifesto />
        <EmpiricalInsightsGrid />
        <AdvisoryPractices />
        <CemstwoAttractorLab />
        <ActionPlaybookSection onOpenIntake={handleOpenIntake} />
      </CSuiteMutatedLayout>

      <DiagnosticIntakeModal isOpen={isIntakeOpen} onClose={handleCloseIntake} />
      <FloatingCta />
    </div>
  );
}
