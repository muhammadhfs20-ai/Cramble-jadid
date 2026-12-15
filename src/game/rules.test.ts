import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateLevelStars,
  calculateWordScore,
  checkWordAnswer,
  createDefaultProgress,
  findNextHintSlotIndex,
  getStreakMultiplier,
  saveLevelCompletion,
  scrambleLetters,
} from './rules';
import { DIFFICULTY_LEVELS } from './vocabulary';

test('curriculum integrity: every word letters array joins to exact Arabic word', () => {
  assert.equal(DIFFICULTY_LEVELS.length, 3);
  for (const level of DIFFICULTY_LEVELS) {
    assert.ok(level.words.length >= 5, `Level ${level.id} should have at least 5 words`);
    for (const word of level.words) {
      assert.equal(
        word.letters.join(''),
        word.arabic,
        `Word ${word.id} letters must join cleanly to ${word.arabic}`
      );
    }
  }
});

test('scrambleLetters never leaves multi-letter distinct words in original order', () => {
  const letters = ['مَ', 'دْ', 'رَ', 'سَ', 'ةٌ'];
  // Test with constant 0 RNG (worst-case deterministic) and normal Math.random
  const fixedScrambled = scrambleLetters(letters, () => 0.9999);
  assert.notEqual(fixedScrambled.map((t) => t.letter).join(''), letters.join(''));
  assert.equal(fixedScrambled.length, letters.length);

  for (let i = 0; i < 20; i++) {
    const scrambled = scrambleLetters(letters);
    assert.notEqual(scrambled.map((t) => t.letter).join(''), letters.join(''));
    assert.deepEqual(
      scrambled.map((t) => t.letter).sort(),
      [...letters].sort()
    );
  }
});

test('checkWordAnswer validates complete and incomplete sequences accurately', () => {
  const target = ['قَ', 'لَ', 'مٌ'];
  assert.equal(checkWordAnswer(['قَ', 'لَ', 'مٌ'], target), true);
  assert.equal(checkWordAnswer(['مٌ', 'لَ', 'قَ'], target), false);
  assert.equal(checkWordAnswer(['قَ', null, 'مٌ'], target), false);
  assert.equal(checkWordAnswer(['قَ', 'لَ'], target), false);
});

test('scoring applies streak multipliers, clean bonuses, and minimum floor', () => {
  assert.equal(getStreakMultiplier(0), 1);
  assert.equal(getStreakMultiplier(1), 1.25);
  assert.equal(getStreakMultiplier(2), 1.5);
  assert.equal(getStreakMultiplier(4), 2);

  const cleanFirstTry = calculateWordScore({
    basePoints: 100,
    streak: 0,
    mistakesOnWord: 0,
    hintsUsedOnWord: 0,
  });
  assert.equal(cleanFirstTry.total, 130);
  assert.equal(cleanFirstTry.cleanBonus, 30);

  const highStreak = calculateWordScore({
    basePoints: 150,
    streak: 3,
    mistakesOnWord: 0,
    hintsUsedOnWord: 0,
  });
  assert.equal(highStreak.total, 330);

  const heavyHintsFloor = calculateWordScore({
    basePoints: 50,
    streak: 0,
    mistakesOnWord: 2,
    hintsUsedOnWord: 5,
  });
  assert.equal(heavyHintsFloor.total, 40);
});

test('findNextHintSlotIndex locates first empty or incorrect slot', () => {
  const target = ['بَ', 'يْ', 'تٌ'];
  assert.equal(findNextHintSlotIndex([null, null, null], target), 0);
  assert.equal(
    findNextHintSlotIndex(
      [{ id: '1', letter: 'بَ', originalIndex: 0 }, null, null],
      target
    ),
    1
  );
  assert.equal(
    findNextHintSlotIndex(
      [
        { id: '1', letter: 'بَ', originalIndex: 0 },
        { id: '2', letter: 'تٌ', originalIndex: 2 },
        null,
      ],
      target
    ),
    1
  );
  assert.equal(
    findNextHintSlotIndex(
      [
        { id: '1', letter: 'بَ', originalIndex: 0 },
        { id: '2', letter: 'يْ', originalIndex: 1 },
        { id: '3', letter: 'تٌ', originalIndex: 2 },
      ],
      target
    ),
    -1
  );
});

test('calculateLevelStars rewards accuracy fairly', () => {
  assert.equal(
    calculateLevelStars({ totalMistakes: 0, totalHints: 0, wordCount: 5 }),
    3
  );
  assert.equal(
    calculateLevelStars({ totalMistakes: 1, totalHints: 1, wordCount: 5 }),
    2
  );
  assert.equal(
    calculateLevelStars({ totalMistakes: 4, totalHints: 2, wordCount: 5 }),
    1
  );
});

test('saveLevelCompletion updates best scores, stars, and unlocked level', () => {
  const initial = createDefaultProgress();
  const afterL1 = saveLevelCompletion({
    current: initial,
    levelId: 1,
    levelScore: 620,
    stars: 3,
    runTotalScore: 620,
    maxLevelCount: 3,
  });
  assert.equal(afterL1.totalBestScore, 620);
  assert.equal(afterL1.highestUnlockedLevel, 2);
  assert.equal(afterL1.levels[1]?.bestStars, 3);

  const replayL1Lower = saveLevelCompletion({
    current: afterL1,
    levelId: 1,
    levelScore: 400,
    stars: 2,
    runTotalScore: 400,
    maxLevelCount: 3,
  });
  assert.equal(replayL1Lower.totalBestScore, 620);
  assert.equal(replayL1Lower.levels[1]?.bestScore, 620);
  assert.equal(replayL1Lower.levels[1]?.bestStars, 3);
});
