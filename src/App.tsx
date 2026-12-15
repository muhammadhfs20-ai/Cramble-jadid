import { useCallback, useEffect, useState } from 'react';
import { GamePlayView } from './components/GamePlayView';
import { LevelCompleteModal, PauseModal } from './components/GameModals';
import type { MascotMood } from './components/MascotKiko';
import { TitleScreen } from './components/TitleScreen';
import {
  calculateLevelStars,
  calculateWordScore,
  checkWordAnswer,
  findNextHintSlotIndex,
  loadProgress,
  saveLevelCompletion,
  scrambleLetters,
  type GamePhase,
  type LetterTile,
  type SavedGameProgress,
} from './game/rules';
import { DIFFICULTY_LEVELS } from './game/vocabulary';
import { soundFx, speakArabicWord } from './utils/sound';

const PRAISE_MESSAGES = [
  'Mumtaz! Jawabanmu tepat sekali!',
  'Hebat! Kamu pintar menyusun kata Arab!',
  'Keren! Teruskan semangat belajarmu!',
  'Bagus sekali! Kiko ikut senang!',
];

export default function App() {
  const [phase, setPhase] = useState<GamePhase>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'playing';
      }
    }
    return 'title';
  });

  const [progress, setProgress] = useState<SavedGameProgress>(() =>
    loadProgress()
  );
  const [selectedLevelId, setSelectedLevelId] = useState<number>(1);
  const [wordIndex, setWordIndex] = useState<number>(0);

  const currentLevel =
    DIFFICULTY_LEVELS.find((l) => l.id === selectedLevelId) ??
    DIFFICULTY_LEVELS[0];
  const currentWord =
    currentLevel.words[wordIndex] ?? currentLevel.words[0];

  const [slots, setSlots] = useState<Array<LetterTile | null>>(() =>
    Array(currentWord.letters.length).fill(null)
  );
  const [bankTiles, setBankTiles] = useState<LetterTile[]>(() =>
    scrambleLetters(currentWord.letters)
  );

  const [runScore, setRunScore] = useState<number>(0);
  const [levelScore, setLevelScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [mistakesOnWord, setMistakesOnWord] = useState<number>(0);
  const [hintsOnWord, setHintsOnWord] = useState<number>(0);
  const [levelMistakes, setLevelMistakes] = useState<number>(0);
  const [levelHints, setLevelHints] = useState<number>(0);

  const [wordSolved, setWordSolved] = useState<boolean>(false);
  const [lastEarnedPoints, setLastEarnedPoints] = useState<number | null>(null);
  const [earnedStars, setEarnedStars] = useState<number>(3);
  const [confettiSeed, setConfettiSeed] = useState<number>(0);
  const [shakeSlots, setShakeSlots] = useState<boolean>(false);

  const [mascotMood, setMascotMood] = useState<MascotMood>('idle');
  const [mascotMessage, setMascotMessage] = useState<string>(
    'Klik huruf hijaiyah dari kanan ke kiri ya!'
  );
  const [showTransliteration, setShowTransliteration] = useState<boolean>(true);
  const [muted, setMuted] = useState<boolean>(false);

  // Sync game state machine to document.body.dataset.state
  useEffect(() => {
    document.body.dataset.state = phase;
  }, [phase]);

  const setupWordBoard = useCallback((levelId: number, nextWordIdx: number) => {
    const lvl =
      DIFFICULTY_LEVELS.find((l) => l.id === levelId) ?? DIFFICULTY_LEVELS[0];
    const targetWord = lvl.words[nextWordIdx] ?? lvl.words[0];
    setSlots(Array(targetWord.letters.length).fill(null));
    setBankTiles(scrambleLetters(targetWord.letters));
    setWordSolved(false);
    setLastEarnedPoints(null);
    setMistakesOnWord(0);
    setHintsOnWord(0);
    setMascotMood('idle');
    setMascotMessage('Ayo susun hurufnya dari kanan ke kiri!');
  }, []);

  const startLevel = useCallback(
    (levelId: number, keepRunScore = false) => {
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
      setSelectedLevelId(levelId);
      setWordIndex(0);
      setLevelScore(0);
      setLevelMistakes(0);
      setLevelHints(0);
      if (!keepRunScore) {
        setRunScore(0);
        setStreak(0);
      }
      setupWordBoard(levelId, 0);
      setPhase('playing');
    },
    [setupWordBoard]
  );

  const handlePlaceTile = useCallback(
    (tile: LetterTile) => {
      if (wordSolved || phase !== 'playing') return;
      const nextEmptyIdx = slots.findIndex((s) => s === null);
      if (nextEmptyIdx === -1) return;

      soundFx.tap(muted);
      const nextSlots = [...slots];
      nextSlots[nextEmptyIdx] = tile;
      setSlots(nextSlots);
      setBankTiles((prev) => prev.filter((t) => t.id !== tile.id));
      setMascotMood('thinking');
      setMascotMessage('Bagus! Lanjutkan huruf berikutnya...');
    },
    [muted, phase, slots, wordSolved]
  );

  const handleRemoveSlotTile = useCallback(
    (slotIdx: number) => {
      if (wordSolved || phase !== 'playing') return;
      const tile = slots[slotIdx];
      if (!tile) return;

      soundFx.remove(muted);
      const nextSlots = [...slots];
      nextSlots[slotIdx] = null;
      setSlots(nextSlots);
      setBankTiles((prev) => [...prev, tile]);
      setMascotMood('idle');
    },
    [muted, phase, slots, wordSolved]
  );

  const handleClearSlots = useCallback(() => {
    if (wordSolved || phase !== 'playing') return;
    const placed = slots.filter((s): s is LetterTile => s !== null);
    if (placed.length === 0) return;

    soundFx.remove(muted);
    setSlots(Array(currentWord.letters.length).fill(null));
    setBankTiles((prev) => [...prev, ...placed]);
    setMascotMood('idle');
    setMascotMessage('Kotak dibersihkan. Ayo susun ulang!');
  }, [currentWord.letters.length, muted, phase, slots, wordSolved]);

  const handleShuffleBank = useCallback(() => {
    if (wordSolved || phase !== 'playing' || bankTiles.length < 2) return;
    soundFx.shuffle(muted);
    setBankTiles((prev) => {
      const copy = [...prev];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    });
  }, [bankTiles.length, muted, phase, wordSolved]);

  const handleUseHint = useCallback(() => {
    if (wordSolved || phase !== 'playing') return;
    const targetIdx = findNextHintSlotIndex(slots, currentWord.letters);
    if (targetIdx === -1) return;

    const neededLetter = currentWord.letters[targetIdx];
    const currentInTarget = slots[targetIdx];

    // Look for needed letter in bank first, otherwise in another misplaced slot
    let chosenTile = bankTiles.find((t) => t.letter === neededLetter);
    let nextBank = [...bankTiles];
    const nextSlots = [...slots];

    if (chosenTile) {
      nextBank = nextBank.filter((t) => t.id !== chosenTile!.id);
    } else {
      const donorIdx = nextSlots.findIndex(
        (t, idx) =>
          t !== null &&
          t.letter === neededLetter &&
          t.letter !== currentWord.letters[idx]
      );
      if (donorIdx !== -1 && nextSlots[donorIdx]) {
        chosenTile = nextSlots[donorIdx]!;
        nextSlots[donorIdx] = null;
      }
    }

    if (!chosenTile) return;

    if (currentInTarget) {
      nextBank.push(currentInTarget);
    }

    nextSlots[targetIdx] = chosenTile;
    soundFx.hint(muted);
    setSlots(nextSlots);
    setBankTiles(nextBank);
    setHintsOnWord((h) => h + 1);
    setLevelHints((h) => h + 1);
    setMascotMood('thinking');
    setMascotMessage(currentWord.tip);
  }, [bankTiles, currentWord, muted, phase, slots, wordSolved]);

  const handleCheckAnswer = useCallback(() => {
    if (wordSolved || phase !== 'playing') return;
    if (slots.some((s) => s === null)) return;

    const placedLetters = slots.map((s) => s?.letter ?? null);
    const isCorrect = checkWordAnswer(placedLetters, currentWord.letters);

    if (isCorrect) {
      const breakdown = calculateWordScore({
        basePoints: currentLevel.basePoints,
        streak,
        mistakesOnWord,
        hintsUsedOnWord: hintsOnWord,
      });

      soundFx.success(muted, streak);
      speakArabicWord(currentWord.arabic, muted);
      setWordSolved(true);
      setLastEarnedPoints(breakdown.total);
      setRunScore((s) => s + breakdown.total);
      setLevelScore((s) => s + breakdown.total);
      setStreak((s) => (mistakesOnWord === 0 && hintsOnWord === 0 ? s + 1 : 1));
      setConfettiSeed((c) => c + 1);
      setMascotMood('happy');
      setMascotMessage(
        PRAISE_MESSAGES[(wordIndex + streak) % PRAISE_MESSAGES.length]
      );
    } else {
      soundFx.tryAgain(muted);
      setMistakesOnWord((m) => m + 1);
      setLevelMistakes((m) => m + 1);
      setStreak(0);
      setShakeSlots(true);
      setTimeout(() => setShakeSlots(false), 420);
      setMascotMood('oops');
      setMascotMessage('Belum tepat, coba periksa lagi dari kanan ke kiri!');
    }
  }, [
    currentLevel.basePoints,
    currentWord,
    hintsOnWord,
    mistakesOnWord,
    muted,
    phase,
    slots,
    streak,
    wordIndex,
    wordSolved,
  ]);

  const handleNextWord = useCallback(() => {
    if (wordIndex + 1 < currentLevel.words.length) {
      const nextIdx = wordIndex + 1;
      setWordIndex(nextIdx);
      setupWordBoard(currentLevel.id, nextIdx);
    } else {
      const stars = calculateLevelStars({
        totalMistakes: levelMistakes,
        totalHints: levelHints,
        wordCount: currentLevel.words.length,
      });
      setEarnedStars(stars);
      const updatedProgress = saveLevelCompletion({
        current: progress,
        levelId: currentLevel.id,
        levelScore,
        stars,
        runTotalScore: runScore,
        maxLevelCount: DIFFICULTY_LEVELS.length,
      });
      setProgress(updatedProgress);
      soundFx.levelFanfare(muted);
      setPhase('gameover');
    }
  }, [
    currentLevel.id,
    currentLevel.words.length,
    levelHints,
    levelMistakes,
    levelScore,
    muted,
    progress,
    runScore,
    setupWordBoard,
    wordIndex,
  ]);

  // Global keyboard navigation & accessibility shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (phase === 'title') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          startLevel(selectedLevelId, false);
        }
        return;
      }

      if (phase === 'playing') {
        if (e.key === 'Escape' || e.key.toLowerCase() === 'p') {
          e.preventDefault();
          setPhase('paused');
        } else if (e.key.toLowerCase() === 'm') {
          e.preventDefault();
          setMuted((m) => !m);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          if (wordSolved) {
            handleNextWord();
          } else if (slots.every((s) => s !== null)) {
            handleCheckAnswer();
          }
        }
        return;
      }

      if (phase === 'paused') {
        if (e.key === 'Escape' || e.key.toLowerCase() === 'p') {
          e.preventDefault();
          setPhase('playing');
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    handleCheckAnswer,
    handleNextWord,
    phase,
    selectedLevelId,
    slots,
    startLevel,
    wordSolved,
  ]);

  if (phase === 'title') {
    return (
      <TitleScreen
        selectedLevelId={selectedLevelId}
        onSelectLevel={setSelectedLevelId}
        onStartGame={() => startLevel(selectedLevelId, false)}
        progress={progress}
        muted={muted}
        onToggleMute={() => setMuted((m) => !m)}
      />
    );
  }

  const hasNextLevel = selectedLevelId < DIFFICULTY_LEVELS.length;

  return (
    <>
      <GamePlayView
        level={currentLevel}
        word={currentWord}
        wordIndex={wordIndex}
        totalWords={currentLevel.words.length}
        score={runScore}
        streak={streak}
        slots={slots}
        bankTiles={bankTiles}
        wordSolved={wordSolved}
        lastEarnedPoints={lastEarnedPoints}
        mascotMood={mascotMood}
        mascotMessage={mascotMessage}
        showTransliteration={showTransliteration}
        muted={muted}
        confettiSeed={confettiSeed}
        shakeSlots={shakeSlots}
        onPlaceTile={handlePlaceTile}
        onRemoveSlotTile={handleRemoveSlotTile}
        onClearSlots={handleClearSlots}
        onShuffleBank={handleShuffleBank}
        onUseHint={handleUseHint}
        onCheckAnswer={handleCheckAnswer}
        onNextWord={handleNextWord}
        onSpeakWord={() => speakArabicWord(currentWord.arabic, muted)}
        onToggleTransliteration={() => setShowTransliteration((s) => !s)}
        onToggleMute={() => setMuted((m) => !m)}
        onPause={() => setPhase('paused')}
      />

      {phase === 'paused' && (
        <PauseModal
          level={currentLevel}
          onResume={() => setPhase('playing')}
          onRestartLevel={() => startLevel(selectedLevelId, false)}
          onBackToTitle={() => setPhase('title')}
        />
      )}

      {phase === 'gameover' && (
        <LevelCompleteModal
          level={currentLevel}
          hasNextLevel={hasNextLevel}
          levelScore={levelScore}
          totalRunScore={runScore}
          bestScore={progress.totalBestScore}
          stars={earnedStars}
          mistakesCount={levelMistakes}
          hintsCount={levelHints}
          onNextLevel={() => startLevel(selectedLevelId + 1, true)}
          onReplayLevel={() => startLevel(selectedLevelId, false)}
          onBackToTitle={() => setPhase('title')}
        />
      )}
    </>
  );
}
