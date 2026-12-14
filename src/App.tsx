import React, { useCallback, useState } from 'react';
import { NavSection } from './types';
import { AppStateProvider, useAppState } from './context/AppStateContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AuthGate } from './components/auth/AuthGate';
import { AppShell } from './components/layout/AppShell';
import { ToastAndModals } from './components/ui/ToastAndModals';
import { HomeDashboard } from './pages/HomeDashboard';
import { GrammarWorldPage } from './pages/GrammarWorldPage';
import { VocabularyPage } from './pages/VocabularyPage';
import { ListeningPage } from './pages/ListeningPage';
import { AudioHubPage } from './pages/AudioHubPage';
import { ReadingPage } from './pages/ReadingPage';
import { MockTestPage } from './pages/MockTestPage';
import { MiniGamesPage } from './pages/MiniGamesPage';
import { QuestsShopPage } from './pages/QuestsShopPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { ProfilePage } from './pages/ProfilePage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { SectionErrorBoundary } from './components/ui/SectionErrorBoundary';
import { audioEngine } from './utils/audioEngine';

const ToeicQuestApp: React.FC = () => {
  const { setLastVisited } = useAppState();
  const { isAuthenticated, isSuspended, authLoading } = useAuth();
  const [section, setSection] = useState<NavSection>('home');
  const [examFullscreen, setExamFullscreen] = useState(false);

  // Contextual deep-link targets across pages
  const [grammarLessonTarget, setGrammarLessonTarget] = useState<string | null>(null);
  const [miniGameZoneTarget, setMiniGameZoneTarget] = useState<string | null>(null);
  const [subTabTarget, setSubTabTarget] = useState<string | null>(null);

  const handleNavigate = useCallback(
    (next: NavSection, opts?: { lessonId?: string; subTab?: string; zoneId?: string }) => {
      audioEngine.playSoundEffect('click');
      setSection(next);
      setLastVisited(next, opts?.lessonId);
      setGrammarLessonTarget(opts?.lessonId ?? null);
      setSubTabTarget(opts?.subTab ?? null);
      setMiniGameZoneTarget(opts?.zoneId ?? null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setLastVisited]
  );

  // Enforce Google Sign-In portal before accessing learning content
  if (authLoading || !isAuthenticated || isSuspended) {
    return (
      <>
        <AuthGate />
        <ToastAndModals />
      </>
    );
  }

  return (
    <>
      <AppShell
        activeSection={section}
        onNavigate={(s) => handleNavigate(s)}
        hideChrome={examFullscreen}
      >
        <div key={section} className="animate-float-up">
          <SectionErrorBoundary resetKey={section}>
            {section === 'home' && <HomeDashboard onNavigate={handleNavigate} />}
            {section === 'grammar' && (
              <GrammarWorldPage
                initialLessonId={grammarLessonTarget}
                onLaunchMiniGame={(zoneId) => handleNavigate('mini-games', { zoneId })}
              />
            )}
            {section === 'vocabulary' && <VocabularyPage />}
            {section === 'listening' && <ListeningPage />}
            {section === 'audio-hub' && <AudioHubPage />}
            {section === 'reading' && <ReadingPage />}
            {section === 'mock-test' && (
              <MockTestPage
                onToggleExamFullscreen={setExamFullscreen}
                onNavigate={(s) => handleNavigate(s)}
              />
            )}
            {section === 'mini-games' && (
              <MiniGamesPage
                initialZoneId={miniGameZoneTarget}
                initialSubTab={subTabTarget}
              />
            )}
            {section === 'quests' && <QuestsShopPage initialSubTab={subTabTarget} />}
            {section === 'leaderboard' && <LeaderboardPage />}
            {section === 'profile' && (
              <ProfilePage initialSubTab={subTabTarget} onNavigate={handleNavigate} />
            )}
            {section === 'admin' && <AdminDashboardPage />}
          </SectionErrorBoundary>
        </div>
      </AppShell>
      <ToastAndModals />
    </>
  );
};

export function App() {
  return (
    <AppStateProvider>
      <AuthProvider>
        <ToeicQuestApp />
      </AuthProvider>
    </AppStateProvider>
  );
}

export default App;
