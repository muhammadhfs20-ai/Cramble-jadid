export type GamePhase = 'title' | 'playing' | 'paused' | 'gameover';

export interface LetterTile {
  id: string;
  letter: string;
  originalIndex: number;
}

export interface ScoreInput {
  basePoints: number;
  streak: number;
  mistakesOnWord: number;
  hintsUsedOnWord: number;
}

export interface ScoreBreakdown {
  base: number;
  streakMultiplier: number;
  cleanBonus: number;
  hintPenalty: number;
  total: number;
}

export interface LevelProgressRecord {
  bestScore: number;
  bestStars: number;
  completed: boolean;
}

export interface SavedGameProgress {
  totalBestScore: number;
  highestUnlockedLevel: number;
  levels: Record<number, LevelProgressRecord>;
}

const PROGRESS_STORAGE_KEY = 'susun_kata_arab_progress_v1';

/**
 * Deterministically or randomly scrambles an array of letters, guaranteeing
 * the scrambled sequence differs from the original order when length >= 2
 * and at least 2 distinct letters exist.
 */
export function scrambleLetters(
  letters: string[],
  rng: () => number = Math.random
): LetterTile[] {
  const tiles: LetterTile[] = letters.map((letter, idx) => ({
    id: `tile-${idx}-${letter}`,
    letter,
    originalIndex: idx,
  }));

  if (tiles.length < 2) {
    return tiles;
  }

  const allSame = tiles.every((t) => t.letter === tiles[0].letter);
  if (allSame) {
    return tiles;
  }

  const targetJoined = letters.join('');
  let attempts = 0;

  do {
    for (let i = tiles.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const temp = tiles[i];
      tiles[i] = tiles[j];
      tiles[j] = temp;
    }
    attempts++;
  } while (
    tiles.map((t) => t.letter).join('') === targetJoined &&
    attempts < 12
  );

  // Guaranteed fallback swap if RNG happened to match target order
  if (tiles.map((t) => t.letter).join('') === targetJoined) {
    const firstDiffIdx = tiles.findIndex((t) => t.letter !== tiles[0].letter);
    if (firstDiffIdx > 0) {
      const temp = tiles[0];
      tiles[0] = tiles[firstDiffIdx];
      tiles[firstDiffIdx] = temp;
    }
  }

  return tiles;
}

/**
 * Checks whether the placed tiles match the target Arabic word letters.
 * Compares joined strings so duplicate letter tokens in any valid position pass.
 */
export function checkWordAnswer(
  placedLetters: Array<string | null>,
  targetLetters: string[]
): boolean {
  if (placedLetters.length !== targetLetters.length) {
    return false;
  }
  if (placedLetters.some((l) => l === null)) {
    return false;
  }
  return placedLetters.join('') === targetLetters.join('');
}

/**
 * Returns the streak multiplier for consecutive first-try / clean answers.
 */
export function getStreakMultiplier(streak: number): number {
  if (streak >= 3) return 2;
  if (streak === 2) return 1.5;
  if (streak === 1) return 1.25;
  return 1;
}

/**
 * Calculates points awarded for solving a single word.
 */
export function calculateWordScore(input: ScoreInput): ScoreBreakdown {
  const streakMultiplier = getStreakMultiplier(input.streak);
  const multipliedBase = Math.round(input.basePoints * streakMultiplier);
  const cleanBonus =
    input.mistakesOnWord === 0 && input.hintsUsedOnWord === 0 ? 30 : 0;
  const hintPenalty = input.hintsUsedOnWord * 20;
  const rawTotal = multipliedBase + cleanBonus - hintPenalty;
  const total = Math.max(40, rawTotal);

  return {
    base: multipliedBase,
    streakMultiplier,
    cleanBonus,
    hintPenalty,
    total,
  };
}

/**
 * Calculates 1-3 stars earned for a completed level.
 */
export function calculateLevelStars(params: {
  totalMistakes: number;
  totalHints: number;
  wordCount: number;
}): number {
  const penaltyScore = params.totalMistakes * 2 + params.totalHints;
  if (penaltyScore <= 1) return 3;
  if (penaltyScore <= params.wordCount) return 2;
  return 1;
}

/**
 * Finds the first empty or incorrect slot index so a hint places the right letter there.
 */
export function findNextHintSlotIndex(
  slots: Array<LetterTile | null>,
  targetLetters: string[]
): number {
  for (let i = 0; i < targetLetters.length; i++) {
    const placed = slots[i];
    if (!placed || placed.letter !== targetLetters[i]) {
      return i;
    }
  }
  return -1;
}

export function createDefaultProgress(): SavedGameProgress {
  return {
    totalBestScore: 0,
    highestUnlockedLevel: 1,
    levels: {},
  };
}

export function loadProgress(): SavedGameProgress {
  if (typeof window === 'undefined' || !window.localStorage) {
    return createDefaultProgress();
  }
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<SavedGameProgress>;
    return {
      totalBestScore:
        typeof parsed.totalBestScore === 'number' ? parsed.totalBestScore : 0,
      highestUnlockedLevel:
        typeof parsed.highestUnlockedLevel === 'number'
          ? Math.max(1, parsed.highestUnlockedLevel)
          : 1,
      levels: parsed.levels ?? {},
    };
  } catch {
    return createDefaultProgress();
  }
}

export function saveLevelCompletion(params: {
  current: SavedGameProgress;
  levelId: number;
  levelScore: number;
  stars: number;
  runTotalScore: number;
  maxLevelCount: number;
}): SavedGameProgress {
  const prevLevel = params.current.levels[params.levelId];
  const next: SavedGameProgress = {
    totalBestScore: Math.max(params.current.totalBestScore, params.runTotalScore),
    highestUnlockedLevel: Math.min(
      params.maxLevelCount,
      Math.max(params.current.highestUnlockedLevel, params.levelId + 1)
    ),
    levels: {
      ...params.current.levels,
      [params.levelId]: {
        bestScore: Math.max(prevLevel?.bestScore ?? 0, params.levelScore),
        bestStars: Math.max(prevLevel?.bestStars ?? 0, params.stars),
        completed: true,
      },
    },
  };

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors safely
    }
  }

  return next;
}
