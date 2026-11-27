import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { ApplicationGuide } from './components/ApplicationGuide';
import { BusinessUnitsSection } from './components/BusinessUnitsSection';
import { DiagnosisWizard } from './components/DiagnosisWizard';
import { ExclusionGuide } from './components/ExclusionGuide';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProgramComparison } from './components/ProgramComparison';
import { RecruitmentNotices } from './components/RecruitmentNotices';
import { DiagnosisSummary } from './data/eligibilityData';

export default function App() {
  const [diagnosisSummary, setDiagnosisSummary] = useState<DiagnosisSummary | null>(null);
  const [matchedUnitsOnly, setMatchedUnitsOnly] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 520);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToDiagnosis = useCallback(() => {
    const element = document.getElementById('diagnosis');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleViewMatchedUnits = useCallback(() => {
    setMatchedUnitsOnly(true);
    const element = document.getElementById('business-units');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleDiagnosisChange = useCallback((summary: DiagnosisSummary | null) => {
    setDiagnosisSummary(summary);
    if (!summary) {
      setMatchedUnitsOnly(false);
    }
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8F9F7] text-[#141715]">
        <Header onStartDiagnosis={scrollToDiagnosis} />
        <main className="flex-1">
          <HeroSection onStartDiagnosis={scrollToDiagnosis} />
          <DiagnosisWizard
            onDiagnosisChange={handleDiagnosisChange}
            onViewMatchedUnits={handleViewMatchedUnits}
          />
          <ProgramComparison />
          <ExclusionGuide />
          <RecruitmentNotices onGoToDiagnosis={scrollToDiagnosis} />
          <BusinessUnitsSection
            diagnosisSummary={diagnosisSummary}
            matchedOnly={matchedUnitsOnly}
            onToggleMatchedOnly={setMatchedUnitsOnly}
            onGoToDiagnosis={scrollToDiagnosis}
          />
          <ApplicationGuide />
        </main>
        <Footer />

        {showBackToTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="화면 맨 위로 이동"
            className="no-print fixed right-5 bottom-5 z-40 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-800 shadow-sm hover:border-stone-500 hover:bg-stone-50 transition-colors cursor-pointer"
          >
            <ArrowUp className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
            <span>맨 위로</span>
          </button>
        )}
      </div>
    </MotionConfig>
  );
}
