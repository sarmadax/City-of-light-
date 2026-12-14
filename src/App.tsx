import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutModal } from './components/AboutModal';
import { ClassChallengeModal } from './components/ClassChallengeModal';
import { DistrictIntroScreen } from './components/DistrictIntroScreen';
import { DistrictResultScreen } from './components/DistrictResultScreen';
import { FinaleCertificateScreen } from './components/FinaleCertificateScreen';
import { GeometricBg } from './components/GeometricBg';
import { HeroSetupScreen } from './components/HeroSetupScreen';
import { LightCardModal } from './components/LightCardModal';
import { LightNotebookModal } from './components/LightNotebookModal';
import { MapScreen } from './components/MapScreen';
import { StartScreen } from './components/StartScreen';
import { StoryScreen } from './components/StoryScreen';
import { DISTRICTS, DISTRICT_ORDER } from './data/texts';
import type { DistrictCompletionStats } from './games/common';
import { District1Amanah } from './games/District1Amanah';
import { District2Sidq } from './games/District2Sidq';
import { District3Kalimat } from './games/District3Kalimat';
import { District4Ihtiram } from './games/District4Ihtiram';
import { District5Tasamuh } from './games/District5Tasamuh';
import { District6Khuluq } from './games/District6Khuluq';
import { District7Birr } from './games/District7Birr';
import { District8Taawun } from './games/District8Taawun';
import { District9Waqt } from './games/District9Waqt';
import { District10Ilm } from './games/District10Ilm';
import { District11Shukr } from './games/District11Shukr';
import { District12Adl } from './games/District12Adl';
import { District13Ikhlas } from './games/District13Ikhlas';
import { District14Ihsan } from './games/District14Ihsan';
import { District15Haya } from './games/District15Haya';
import { District16Azm } from './games/District16Azm';
import type {
  ClassTeam,
  DistrictId,
  GameProgress,
  PlayerProfile,
  ScreenName,
} from './types/game';
import { sound } from './utils/audio';
import { createDefaultProgress, loadProgress, saveProgress } from './utils/storage';

export default function App() {
  const [progress, setProgress] = useState<GameProgress>(() => loadProgress());
  const [screen, setScreen] = useState<ScreenName>('start');
  const [activeDistrictId, setActiveDistrictId] = useState<DistrictId>(1);
  const [hearts, setHearts] = useState<number>(3);
  const heartsRef = useRef<number>(3);
  const [gameRunKey, setGameRunKey] = useState<number>(0);

  // Result & Light card state
  const [lastResult, setLastResult] = useState<{
    stars: number;
    gemsEarned: number;
    accuracy: number;
    streakBadgeEarned: boolean;
  } | null>(null);
  const [lightCardMode, setLightCardMode] = useState<'victory' | 'out-of-hearts' | null>(null);

  // Modals
  const [showAbout, setShowAbout] = useState(false);
  const [showNotebook, setShowNotebook] = useState(false);
  const [showClassChallenge, setShowClassChallenge] = useState(false);

  // Sync mute state & persist progress safely
  useEffect(() => {
    sound.setMuted(progress.muted);
    saveProgress(progress);
  }, [progress]);

  const completedCount = DISTRICT_ORDER.filter((id) => progress.districts[id].completed).length;

  const toggleMute = useCallback(() => {
    setProgress((p) => ({ ...p, muted: !p.muted }));
  }, []);

  const handleStartJourney = () => {
    sound.playClick();
    if (progress.profile) {
      setScreen('map');
    } else if (progress.storySeen) {
      setScreen('hero');
    } else {
      setScreen('story');
    }
  };

  const handleFinishStory = () => {
    sound.playClick();
    setProgress((p) => ({ ...p, storySeen: true }));
    setScreen(progress.profile ? 'map' : 'hero');
  };

  const handleSaveHero = (profile: PlayerProfile) => {
    sound.playCorrect();
    setProgress((p) => ({ ...p, profile }));
    setScreen('map');
  };

  const handleSelectDistrict = (id: DistrictId) => {
    sound.playClick();
    setActiveDistrictId(id);
    setScreen('district-intro');
  };

  const startActiveGame = () => {
    sound.playClick();
    heartsRef.current = 3;
    setHearts(3);
    setGameRunKey((k) => k + 1);
    setLightCardMode(null);
    setScreen('game');
  };

  const handleLoseHeart = useCallback(() => {
    const next = Math.max(0, heartsRef.current - 1);
    heartsRef.current = next;
    setHearts(next);
    return next;
  }, []);

  const handleEarnGems = useCallback((amount: number) => {
    setProgress((prev) => {
      const updatedTeams = prev.classChallenge.active
        ? prev.classChallenge.teams.map((t, idx) =>
            idx === prev.classChallenge.currentTeamIndex ? { ...t, gems: t.gems + amount } : t
          )
        : prev.classChallenge.teams;
      return {
        ...prev,
        gems: prev.gems + amount,
        classChallenge: {
          ...prev.classChallenge,
          teams: updatedTeams,
        },
      };
    });
  }, []);

  const handleSpendGems = useCallback(
    (amount: number) => {
      if (progress.gems < amount) return false;
      setProgress((prev) => ({ ...prev, gems: Math.max(0, prev.gems - amount) }));
      return true;
    },
    [progress.gems]
  );

  const handleRecordMistake = useCallback((districtId: DistrictId, prompt: string) => {
    setProgress((prev) => {
      const key = `${districtId}:${prompt}`;
      const existing = prev.mistakeStats[key];
      return {
        ...prev,
        mistakeStats: {
          ...prev.mistakeStats,
          [key]: {
            districtId,
            prompt,
            wrongCount: (existing?.wrongCount ?? 0) + 1,
          },
        },
      };
    });
  }, []);

  const handleWinDistrict = useCallback(
    (stats: DistrictCompletionStats) => {
      sound.playWin();
      const accuracy = Math.min(100, Math.round((stats.correctCount / stats.totalCount) * 100));
      const stars = accuracy >= 88 && hearts >= 2 ? 3 : accuracy >= 65 ? 2 : 1;
      const streakBadgeEarned = stats.maxStreak >= 5;
      const badgeTitle = DISTRICTS[activeDistrictId].badgeTitle;

      setProgress((prev) => {
        const old = prev.districts[activeDistrictId];
        const nextUnlockedClassic =
          activeDistrictId < 6
            ? (Math.max(prev.unlockedUpTo, activeDistrictId + 1) as DistrictId)
            : prev.unlockedUpTo;
        const nextUnlockedNew =
          activeDistrictId >= 7 && activeDistrictId < 16
            ? (Math.max(prev.unlockedNewCitiesUpTo, activeDistrictId + 1) as DistrictId)
            : prev.unlockedNewCitiesUpTo;

        const nextBadges = new Set(prev.badges);
        nextBadges.add(badgeTitle);
        if (streakBadgeEarned) {
          nextBadges.add('تتابع 5 إجابات متتالية');
        }

        // Rotate turn if class challenge is active
        const nextTeamIndex =
          prev.classChallenge.active && prev.classChallenge.teams.length > 0
            ? (prev.classChallenge.currentTeamIndex + 1) % prev.classChallenge.teams.length
            : 0;

        const updatedTeams = prev.classChallenge.active
          ? prev.classChallenge.teams.map((t, idx) =>
              idx === prev.classChallenge.currentTeamIndex &&
              !t.completedDistricts.includes(activeDistrictId)
                ? { ...t, completedDistricts: [...t.completedDistricts, activeDistrictId] }
                : t
            )
          : prev.classChallenge.teams;

        return {
          ...prev,
          unlockedUpTo: nextUnlockedClassic,
          unlockedNewCitiesUpTo: nextUnlockedNew,
          badges: Array.from(nextBadges),
          districts: {
            ...prev.districts,
            [activeDistrictId]: {
              completed: true,
              stars: Math.max(old.stars, stars),
              bestAccuracy: Math.max(old.bestAccuracy, accuracy),
              gemsEarned: old.gemsEarned + stats.gemsEarned,
              attempts: old.attempts + 1,
              streakBadge: old.streakBadge || streakBadgeEarned,
            },
          },
          classChallenge: {
            ...prev.classChallenge,
            currentTeamIndex: nextTeamIndex,
            teams: updatedTeams,
          },
        };
      });

      setLastResult({
        stars,
        gemsEarned: stats.gemsEarned,
        accuracy,
        streakBadgeEarned,
      });
      setLightCardMode('victory');
    },
    [activeDistrictId, hearts]
  );

  const handleLightCardContinue = (selectedReflection?: string) => {
    sound.playClick();
    if (selectedReflection && lightCardMode === 'victory') {
      // Save chosen weekly reflection into Light Notebook if not already added
      setProgress((prev) => {
        const exists = prev.notebook.some((n) => n.title === selectedReflection);
        if (exists) return prev;
        return {
          ...prev,
          notebook: [
            {
              id: `nb_${Date.now()}`,
              title: selectedReflection,
              category: DISTRICTS[activeDistrictId].virtueTitle,
              completed: false,
              dateISO: new Date().toISOString(),
            },
            ...prev.notebook,
          ],
        };
      });
    }

    if (lightCardMode === 'out-of-hearts') {
      setLightCardMode(null);
      startActiveGame();
    } else {
      setLightCardMode(null);
      setScreen('result');
    }
  };

  const renderDistrictGame = () => {
    const runKey = `${activeDistrictId}-${gameRunKey}`;
    const commonProps = {
      hearts,
      gems: progress.gems,
      muted: progress.muted,
      onToggleMute: toggleMute,
      onBackToMap: () => setScreen('map'),
      onLoseHeart: handleLoseHeart,
      onEarnGems: handleEarnGems,
      onSpendGems: handleSpendGems,
      onRecordMistake: handleRecordMistake,
      onOutOfHearts: () => setLightCardMode('out-of-hearts'),
      onWin: handleWinDistrict,
    };

    switch (activeDistrictId) {
      case 1:
        return <District1Amanah key={runKey} {...commonProps} />;
      case 2:
        return <District2Sidq key={runKey} {...commonProps} />;
      case 3:
        return <District3Kalimat key={runKey} {...commonProps} />;
      case 4:
        return <District4Ihtiram key={runKey} {...commonProps} />;
      case 5:
        return <District5Tasamuh key={runKey} {...commonProps} />;
      case 6:
        return <District6Khuluq key={runKey} {...commonProps} />;
      case 7:
        return <District7Birr key={runKey} {...commonProps} />;
      case 8:
        return <District8Taawun key={runKey} {...commonProps} />;
      case 9:
        return <District9Waqt key={runKey} {...commonProps} />;
      case 10:
        return <District10Ilm key={runKey} {...commonProps} />;
      case 11:
        return <District11Shukr key={runKey} {...commonProps} />;
      case 12:
        return <District12Adl key={runKey} {...commonProps} />;
      case 13:
        return <District13Ikhlas key={runKey} {...commonProps} />;
      case 14:
        return <District14Ihsan key={runKey} {...commonProps} />;
      case 15:
        return <District15Haya key={runKey} {...commonProps} />;
      case 16:
        return <District16Azm key={runKey} {...commonProps} />;
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <GeometricBg daylight={screen === 'finale'} litCount={completedCount} />

      {screen === 'start' && (
        <StartScreen
          progress={progress}
          onStartJourney={handleStartJourney}
          onOpenClassChallenge={() => setShowClassChallenge(true)}
          onOpenNotebook={() => setShowNotebook(true)}
          onOpenAbout={() => setShowAbout(true)}
          onToggleMute={toggleMute}
        />
      )}

      {screen === 'story' && <StoryScreen onFinish={handleFinishStory} />}

      {screen === 'hero' && (
        <HeroSetupScreen
          initialProfile={progress.profile}
          onSave={handleSaveHero}
          onBack={() => setScreen(progress.profile ? 'map' : 'start')}
        />
      )}

      {screen === 'map' && (
        <MapScreen
          progress={progress}
          onSelectDistrict={handleSelectDistrict}
          onOpenHero={() => setScreen('hero')}
          onOpenNotebook={() => setShowNotebook(true)}
          onOpenClassChallenge={() => setShowClassChallenge(true)}
          onOpenFinale={() => setScreen('finale')}
          onSelectTeam={(idx) =>
            setProgress((p) => ({
              ...p,
              classChallenge: { ...p.classChallenge, currentTeamIndex: idx },
            }))
          }
          onToggleTeacherUnlockAll={() =>
            setProgress((p) => ({ ...p, teacherUnlockAll: !p.teacherUnlockAll }))
          }
          onToggleMute={toggleMute}
          onGoStart={() => setScreen('start')}
        />
      )}

      {screen === 'district-intro' && (
        <DistrictIntroScreen
          district={DISTRICTS[activeDistrictId]}
          hijabColor={progress.profile?.hijabColor ?? 'teal'}
          onStartGame={startActiveGame}
          onBack={() => setScreen('map')}
        />
      )}

      {screen === 'game' && renderDistrictGame()}

      {screen === 'result' && lastResult && (
        <DistrictResultScreen
          district={DISTRICTS[activeDistrictId]}
          hijabColor={progress.profile?.hijabColor ?? 'teal'}
          stars={lastResult.stars}
          gemsEarned={lastResult.gemsEarned}
          accuracy={lastResult.accuracy}
          streakBadgeEarned={lastResult.streakBadgeEarned}
          hasNextDistrict={activeDistrictId < 16}
          onNext={() => {
            if (activeDistrictId < 16) {
              const nextId = (activeDistrictId + 1) as DistrictId;
              setActiveDistrictId(nextId);
              setScreen('district-intro');
            } else {
              setScreen('finale');
            }
          }}
          onRetry={startActiveGame}
          onShowLightCard={() => setLightCardMode('victory')}
          onBackToMap={() => setScreen('map')}
        />
      )}

      {screen === 'finale' && (
        <FinaleCertificateScreen
          progress={progress}
          onBackToMap={() => setScreen('map')}
          onResetChallenge={() => {
            const fresh = createDefaultProgress();
            fresh.profile = progress.profile;
            fresh.storySeen = true;
            fresh.muted = progress.muted;
            setProgress(fresh);
            setScreen('map');
          }}
        />
      )}

      {/* Light Card Modal (on Victory or Out of Hearts) */}
      {lightCardMode && (
        <LightCardModal
          district={DISTRICTS[activeDistrictId]}
          mode={lightCardMode}
          onContinue={handleLightCardContinue}
        />
      )}

      {/* About Modal */}
      {showAbout && <AboutModal onClose={() => setShowAbout(false)} />}

      {/* Light Notebook Modal */}
      {showNotebook && (
        <LightNotebookModal
          entries={progress.notebook}
          onAddEntry={(title, category) =>
            setProgress((p) => ({
              ...p,
              notebook: [
                {
                  id: `nb_${Date.now()}`,
                  title,
                  category,
                  completed: false,
                  dateISO: new Date().toISOString(),
                },
                ...p.notebook,
              ],
            }))
          }
          onToggleEntry={(id) =>
            setProgress((p) => ({
              ...p,
              notebook: p.notebook.map((n) =>
                n.id === id ? { ...n, completed: !n.completed } : n
              ),
            }))
          }
          onRemoveEntry={(id) =>
            setProgress((p) => ({
              ...p,
              notebook: p.notebook.filter((n) => n.id !== id),
            }))
          }
          onClose={() => setShowNotebook(false)}
        />
      )}

      {/* Class Challenge & Teacher Dashboard Modal */}
      {showClassChallenge && (
        <ClassChallengeModal
          progress={progress}
          onStartClassChallenge={(teams: ClassTeam[], roomCode: string) => {
            setProgress((p) => ({
              ...p,
              classChallenge: {
                active: true,
                roomCode,
                teams,
                currentTeamIndex: 0,
              },
            }));
            if (screen === 'start') {
              setScreen(progress.profile ? 'map' : 'hero');
            }
          }}
          onStopClassChallenge={() =>
            setProgress((p) => ({
              ...p,
              classChallenge: { ...p.classChallenge, active: false },
            }))
          }
          onSelectTeam={(idx) =>
            setProgress((p) => ({
              ...p,
              classChallenge: { ...p.classChallenge, currentTeamIndex: idx },
            }))
          }
          onResetMistakeStats={() => setProgress((p) => ({ ...p, mistakeStats: {} }))}
          onClose={() => setShowClassChallenge(false)}
        />
      )}
    </div>
  );
}
