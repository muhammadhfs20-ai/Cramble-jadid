import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  Pause,
  RotateCcw,
  Shuffle,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { LetterTile } from '../game/rules';
import type { ArabicWordItem, DifficultyLevel } from '../game/vocabulary';
import { ConfettiBurst } from './ConfettiBurst';
import { MascotKiko, type MascotMood } from './MascotKiko';
import { VocabIllustration } from './VocabIllustration';

interface GamePlayViewProps {
  level: DifficultyLevel;
  word: ArabicWordItem;
  wordIndex: number;
  totalWords: number;
  score: number;
  streak: number;
  slots: Array<LetterTile | null>;
  bankTiles: LetterTile[];
  wordSolved: boolean;
  lastEarnedPoints: number | null;
  mascotMood: MascotMood;
  mascotMessage: string;
  showTransliteration: boolean;
  muted: boolean;
  confettiSeed: number;
  shakeSlots: boolean;
  onPlaceTile: (tile: LetterTile) => void;
  onRemoveSlotTile: (slotIdx: number) => void;
  onClearSlots: () => void;
  onShuffleBank: () => void;
  onUseHint: () => void;
  onCheckAnswer: () => void;
  onNextWord: () => void;
  onSpeakWord: () => void;
  onToggleTransliteration: () => void;
  onToggleMute: () => void;
  onPause: () => void;
}

export function GamePlayView({
  level,
  word,
  wordIndex,
  totalWords,
  score,
  streak,
  slots,
  bankTiles,
  wordSolved,
  lastEarnedPoints,
  mascotMood,
  mascotMessage,
  showTransliteration,
  muted,
  confettiSeed,
  shakeSlots,
  onPlaceTile,
  onRemoveSlotTile,
  onClearSlots,
  onShuffleBank,
  onUseHint,
  onCheckAnswer,
  onNextWord,
  onSpeakWord,
  onToggleTransliteration,
  onToggleMute,
  onPause,
}: GamePlayViewProps) {
  const allFilled = slots.every((s) => s !== null);
  const placedCount = slots.filter((s) => s !== null).length;

  return (
    <div className="relative min-h-screen w-full bg-[#FFFBF2] text-stone-900">
      <ConfettiBurst active={wordSolved} seed={confettiSeed} />

      {/* Subtle warm geometric background pattern */}
      <div
        className="pointer-events-none fixed inset-0 opacity-25"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(#D6C4A1 1.25px, transparent 1.25px)',
          backgroundSize: '26px 26px',
        }}
      />

      {/* World-Matched Perimeter HUD Bar */}
      <header className="relative z-10 border-b border-[#E5D5B8] bg-[#FAF2E1]">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-4">
            <div>
              <p className="text-xs font-semibold text-stone-600">
                Tingkat {level.id} · {level.gradeLabel}
              </p>
              <h1 className="text-lg font-bold text-stone-900 sm:text-xl">
                {level.title}
              </h1>
            </div>
            <div className="hidden h-8 w-px bg-[#E5D5B8] sm:block" aria-hidden="true" />
            <div className="text-sm font-semibold text-stone-700">
              <span className="tabular-nums">
                Kata {wordIndex + 1} / {totalWords}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            {/* Score & Streak */}
            <div className="flex items-center gap-4 rounded-xl border border-[#E5D5B8] bg-white px-4 py-1.5 shadow-sm">
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wide text-stone-500">
                  Poin
                </span>
                <span
                  data-testid="score-value"
                  className="tabular-nums text-xl font-bold text-teal-800"
                >
                  {Math.round(score)}
                </span>
              </div>
              <div className="h-7 w-px bg-[#E5D5B8]" aria-hidden="true" />
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wide text-stone-500">
                  Kombo
                </span>
                <span
                  data-testid="streak-value"
                  className={`tabular-nums text-xl font-bold ${
                    streak >= 2 ? 'text-amber-600' : 'text-stone-700'
                  }`}
                >
                  {streak}x
                </span>
              </div>
            </div>

            {/* Utility Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  onToggleMute();
                }}
                aria-label={muted ? 'Nyalakan suara' : 'Matikan suara'}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5D5B8] bg-white text-stone-700 shadow-sm transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              </button>
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  onPause();
                }}
                aria-label="Jeda permainan"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5D5B8] bg-white text-stone-700 shadow-sm transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <Pause className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-[#EADBC0]">
          <div
            className="h-full bg-teal-600 transition-all duration-300"
            style={{
              width: `${((wordIndex + (wordSolved ? 1 : 0)) / totalWords) * 100}%`,
            }}
          />
        </div>
      </header>

      {/* Main Play Stage */}
      <main className="relative z-10 mx-auto grid max-w-5xl grid-cols-1 gap-4 px-4 py-4 sm:px-6 sm:py-6 lg:grid-cols-12 lg:gap-6 lg:py-8">
        {/* Left Companion & Clue Zone */}
        <aside className="flex flex-col items-center gap-4 lg:col-span-4 lg:gap-5">
          {/* Word Clue Card */}
          <div className="w-full rounded-3xl border border-[#E5D5B8] bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-center justify-between gap-2 text-xs font-semibold text-stone-500">
              <span>Tema: {word.category}</span>
              <span>{word.letters.length} Huruf</span>
            </div>

            <div className="mt-3 flex items-center gap-3.5">
              <VocabIllustration iconId={word.iconId} label={word.meaning} />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-stone-500">
                  Arti Kata
                </p>
                <h2 className="text-xl font-bold leading-snug text-stone-900">
                  {word.meaning}
                </h2>
                {showTransliteration ? (
                  <p className="mt-0.5 text-sm font-semibold text-teal-800">
                    Dibaca: {word.transliteration}
                  </p>
                ) : (
                  <p className="mt-0.5 text-xs font-medium text-stone-500">
                    Bacaan Latin disembunyikan
                  </p>
                )}
              </div>
            </div>

            <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-[#F3E8D2] pt-3">
              <button
                type="button"
                onClick={onSpeakWord}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#E5D5B8] bg-[#FFFBF2] px-3 py-1.5 text-xs font-bold text-stone-700 transition-colors hover:bg-[#FAF2E1] whitespace-nowrap shrink-0"
              >
                <Volume2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <span>Dengar Suara</span>
              </button>
              <button
                type="button"
                onClick={onToggleTransliteration}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#E5D5B8] bg-[#FFFBF2] px-3 py-1.5 text-xs font-bold text-stone-700 transition-colors hover:bg-[#FAF2E1] whitespace-nowrap shrink-0"
              >
                {showTransliteration ? (
                  <EyeOff className="h-4 w-4 text-stone-600" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4 text-teal-700" aria-hidden="true" />
                )}
                <span>
                  {showTransliteration ? 'Sembunyikan Bacaan' : 'Lihat Bacaan'}
                </span>
              </button>
            </div>
          </div>

          {/* Animated Mascot Kiko — compact row on mobile, full card on desktop */}
          <div className="flex w-full items-center justify-center rounded-3xl border border-[#E5D5B8] bg-[#FAF2E1]/70 px-4 py-3 lg:p-4">
            <div className="hidden lg:block">
              <MascotKiko mood={mascotMood} message={mascotMessage} size="md" />
            </div>
            <div className="flex w-full items-center gap-3 lg:hidden">
              <div className="shrink-0">
                <MascotKiko mood={mascotMood} size="sm" />
              </div>
              <p className="flex-1 rounded-2xl border border-[#E5D5B8] bg-white px-3.5 py-2 text-sm font-medium text-stone-700 shadow-sm">
                {mascotMessage}
              </p>
            </div>
          </div>
        </aside>

        {/* Right Interactive Arabic Scramble Board */}
        <section
          aria-label="Papan Susun Kata"
          className="flex flex-col justify-between rounded-3xl border border-[#E5D5B8] bg-white p-5 shadow-sm sm:p-7 lg:col-span-8"
        >
          {/* Answer Slots Zone */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-stone-800 sm:text-lg">
                Susun Huruf di Sini
              </h2>
              <span className="text-xs font-semibold text-teal-800">
                ← Arah Baca Arab (Kanan ke Kiri)
              </span>
            </div>

            <motion.div
              dir="rtl"
              lang="ar"
              animate={
                shakeSlots
                  ? { x: [0, -8, 8, -6, 6, 0] }
                  : { x: 0 }
              }
              transition={{ duration: 0.38 }}
              data-testid="answer-slots"
              className="mt-4 flex min-h-[112px] flex-wrap items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-[#D6C4A1] bg-[#FFFBF2] p-4 sm:gap-4"
            >
              {slots.map((placedTile, idx) => (
                <button
                  key={idx}
                  type="button"
                  disabled={!placedTile || wordSolved}
                  onClick={() => placedTile && onRemoveSlotTile(idx)}
                  aria-label={
                    placedTile
                      ? `Keluarkan huruf ${placedTile.letter} dari kotak ${idx + 1}`
                      : `Kotak kosong ke-${idx + 1}`
                  }
                  className={`relative flex h-20 w-16 flex-col items-center justify-center rounded-2xl transition-all sm:h-24 sm:w-20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                    placedTile
                      ? wordSolved
                        ? 'border-2 border-emerald-600 bg-emerald-50 text-emerald-950 shadow-sm'
                        : 'border-2 border-teal-700 border-b-4 bg-white text-stone-900 shadow-sm hover:-translate-y-0.5 cursor-pointer'
                      : 'border-2 border-[#E5D5B8] bg-[#FAF2E1]/60 text-stone-400 cursor-default'
                  }`}
                >
                  {placedTile ? (
                    <motion.span
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                      className="font-arabic text-3xl font-bold leading-none sm:text-4xl"
                    >
                      {placedTile.letter}
                    </motion.span>
                  ) : (
                    <span className="tabular-nums text-sm font-bold text-stone-400">
                      {idx + 1}
                    </span>
                  )}
                </button>
              ))}
            </motion.div>

            {/* Celebratory Connected Word Reveal on Solve */}
            <AnimatePresence>
              {wordSolved && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  data-testid="solved-banner"
                  className="mt-4 flex flex-col items-center justify-between gap-4 rounded-2xl border-2 border-emerald-500 bg-emerald-50 p-4 sm:flex-row"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                      <Sparkles className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-wide text-emerald-800">
                        Kata Tersambung · +{lastEarnedPoints ?? 0} Poin!
                      </p>
                      <div className="mt-2 flex flex-wrap items-baseline gap-3">
                        <span
                          className="font-arabic text-3xl font-bold leading-[1.45] text-emerald-950"
                          dir="rtl"
                          lang="ar"
                        >
                          {word.arabic}
                        </span>
                        <span className="text-sm font-semibold text-emerald-900">
                          ({word.transliteration} — {word.meaning})
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onNextWord}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border-b-4 border-emerald-900 bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-transform hover:scale-[1.03] hover:bg-emerald-700 whitespace-nowrap shrink-0"
                  >
                    <span>
                      {wordIndex + 1 < totalWords
                        ? 'Kata Berikutnya'
                        : 'Lihat Hasil Tingkat'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Scrambled Letter Bank */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-stone-700">
                Pilihan Huruf Acak
              </h3>
              <span className="tabular-nums text-xs font-semibold text-stone-500">
                Terpasang {placedCount}/{word.letters.length}
              </span>
            </div>

            <div
              data-testid="letter-bank"
              className="mt-3 flex min-h-[96px] flex-wrap items-center justify-center gap-3 rounded-2xl border border-[#E5D5B8] bg-[#FAF2E1]/80 p-4"
            >
              {bankTiles.length === 0 ? (
                <p className="text-sm font-medium text-stone-500">
                  {wordSolved
                    ? 'Semua huruf berhasil disusun!'
                    : 'Semua huruf sudah diletakkan. Klik "Periksa Jawaban" atau ketuk huruf di atas untuk mengubah.'}
                </p>
              ) : (
                bankTiles.map((tile) => (
                  <motion.button
                    key={tile.id}
                    type="button"
                    layout
                    disabled={wordSolved}
                    whileHover={{ y: -3, scale: 1.04 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => onPlaceTile(tile)}
                    aria-label={`Pilih huruf ${tile.letter}`}
                    className="flex h-20 w-16 items-center justify-center rounded-2xl border-2 border-[#D6C4A1] border-b-4 bg-white text-stone-900 shadow-sm transition-colors hover:border-teal-600 hover:bg-[#FFFBF2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:h-24 sm:w-20"
                  >
                    <span
                      className="font-arabic text-3xl font-bold leading-none sm:text-4xl"
                      dir="rtl"
                      lang="ar"
                    >
                      {tile.letter}
                    </span>
                  </motion.button>
                ))
              )}
            </div>
          </div>

          {/* Action Controls Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3E8D2] pt-5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={wordSolved || placedCount === 0}
                onClick={onClearSlots}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E5D5B8] bg-white px-3.5 py-2 text-sm font-bold text-stone-700 transition-colors hover:bg-[#FAF2E1] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Hapus</span>
              </button>
              <button
                type="button"
                disabled={wordSolved || bankTiles.length < 2}
                onClick={onShuffleBank}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E5D5B8] bg-white px-3.5 py-2 text-sm font-bold text-stone-700 transition-colors hover:bg-[#FAF2E1] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0"
              >
                <Shuffle className="h-4 w-4" aria-hidden="true" />
                <span>Acak</span>
              </button>
              <button
                type="button"
                disabled={wordSolved}
                onClick={onUseHint}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-sm font-bold text-amber-900 transition-colors hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0"
              >
                <HelpCircle className="h-4 w-4" aria-hidden="true" />
                <span>Bantuan (-20)</span>
              </button>
            </div>

            {!wordSolved && (
              <button
                type="button"
                disabled={!allFilled}
                onClick={onCheckAnswer}
                className={`inline-flex min-h-[48px] items-center gap-2 rounded-2xl px-6 py-2.5 text-base font-bold text-white transition-all whitespace-nowrap shrink-0 ${
                  allFilled
                    ? 'border-b-4 border-teal-900 bg-teal-600 shadow-md hover:scale-[1.03] hover:bg-teal-700'
                    : 'bg-stone-300 text-stone-500 cursor-not-allowed'
                }`}
              >
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                <span>Periksa Jawaban</span>
              </button>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
