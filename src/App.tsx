import { useState } from 'react';
import { AnalyticsPortfolioView } from './components/AnalyticsPortfolioView';
import { AssessmentView } from './components/AssessmentView';
import { FloatingControls } from './components/FloatingControls';
import { GameView } from './components/GameView';
import { HomeView } from './components/HomeView';
import { LabView } from './components/LabView';
import { LabSectionId, LearningModuleView } from './components/LearningModuleView';
import { ActiveTab, Navbar } from './components/Navbar';
import { WorkspaceToolbar } from './components/WorkspaceToolbar';
import { SCHOOL_INFO } from './data/curriculum';
import { useAccessibility } from './hooks/useAccessibility';
import { useFullscreen } from './hooks/useFullscreen';
import { useLocalProgress } from './hooks/useLocalProgress';
import { usePWAInstall } from './hooks/usePWAInstall';
import { useTheme } from './hooks/useTheme';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('beranda');
  const [selectedIktpId, setSelectedIktpId] = useState<string>('1.1.1');
  const [labSection, setLabSection] = useState<LabSectionId>('graf');

  const { theme, toggleTheme } = useTheme();
  const { isFullscreen, toggleFullscreen, fullscreenError, clearError } = useFullscreen();
  const {
    settings: a11ySettings,
    setSettings: setA11ySettings,
    resetAccessibility,
    speechSupported,
    isSpeaking,
    speakText,
    stopSpeaking,
  } = useAccessibility();
  const { canInstall, isInstalled, isIOS, installApp } = usePWAInstall();
  const {
    progress,
    overallStats,
    setIdentity,
    toggleStage,
    markFormativeComplete,
    saveActivityNote,
    saveReflection,
    recordQuizAttempt,
    recordGameScore,
    resetProgress,
    importProgressJson,
  } = useLocalProgress();

  const handleOpenIktpModule = (iktpId: string) => {
    setSelectedIktpId(iktpId);
    setActiveTab('materi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToLab = (section: LabSectionId) => {
    setLabSection(section);
    setActiveTab('lab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Navbar activeTab={activeTab} onSelectTab={handleSelectTab} />

      <WorkspaceToolbar
        studentName={progress.studentName}
        studentClass={progress.studentClass}
        onUpdateIdentity={setIdentity}
        learningPercent={overallStats.learningPercent}
        xp={progress.xp}
        theme={theme}
        onToggleTheme={toggleTheme}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        fullscreenError={fullscreenError}
        onClearFullscreenError={clearError}
        a11ySettings={a11ySettings}
        onUpdateA11y={setA11ySettings}
        onResetA11y={resetAccessibility}
        canInstallPWA={canInstall}
        isPWAInstalled={isInstalled}
        isIOS={isIOS}
        onInstallPWA={installApp}
      />

      <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        {activeTab === 'beranda' && (
          <HomeView
            onNavigateTab={handleSelectTab}
            onOpenIktpModule={handleOpenIktpModule}
            completedStages={progress.completedStages}
            formativeDone={progress.formativeDone}
            iktpMastery={overallStats.iktpMastery}
          />
        )}

        {activeTab === 'materi' && (
          <LearningModuleView
            selectedIktpId={selectedIktpId}
            onSelectIktp={(id) => {
              setSelectedIktpId(id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            completedStages={progress.completedStages}
            formativeDone={progress.formativeDone}
            activityNotes={progress.activityNotes}
            onToggleStage={toggleStage}
            onMarkFormativeDone={markFormativeComplete}
            onSaveNote={saveActivityNote}
            onJumpToLab={handleJumpToLab}
            onNavigateTab={handleSelectTab}
            speechSupported={speechSupported}
            isSpeaking={isSpeaking}
            onSpeak={speakText}
            onStopSpeaking={stopSpeaking}
          />
        )}

        {activeTab === 'lab' && <LabView initialSection={labSection} />}

        {activeTab === 'game' && (
          <GameView
            highScores={progress.gameHighScores}
            onRecordGameScore={recordGameScore}
          />
        )}

        {activeTab === 'evaluasi' && (
          <AssessmentView
            iktpMastery={overallStats.iktpMastery}
            onRecordAttempt={recordQuizAttempt}
            onOpenIktpModule={handleOpenIktpModule}
          />
        )}

        {activeTab === 'portofolio' && (
          <AnalyticsPortfolioView
            progress={progress}
            overallStats={overallStats}
            onSaveReflection={saveReflection}
            onOpenIktpModule={handleOpenIktpModule}
            onResetProgress={resetProgress}
            onImportProgress={importProgressJson}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 print:hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-semibold text-slate-700 dark:text-slate-200">
            MPI {SCHOOL_INFO.title} — {SCHOOL_INFO.subject} ({SCHOOL_INFO.phase})
          </p>
          <p className="mt-1">
            {SCHOOL_INFO.schoolName} · Kelas {SCHOOL_INFO.classes} · Guru: {SCHOOL_INFO.teacher} ·
            Tahun Ajaran {SCHOOL_INFO.academicYear}
          </p>
        </div>
      </footer>

      <FloatingControls />
    </div>
  );
}

export default App;
