import { motion } from 'motion/react';
import { ArrowRight, Home, Play, RotateCcw, Star, Trophy } from 'lucide-react';
import type { DifficultyLevel } from '../game/vocabulary';
import { MascotKiko } from './MascotKiko';

interface PauseModalProps {
  level: DifficultyLevel;
  onResume: () => void;
  onRestartLevel: () => void;
  onBackToTitle: () => void;
}

export function PauseModal({
  level,
  onResume,
  onRestartLevel,
  onBackToTitle,
}: PauseModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/55 p-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-md rounded-3xl border-2 border-[#E5D5B8] bg-[#FFFBF2] p-6 text-center shadow-xl sm:p-8"
      >
        <p className="text-xs font-bold uppercase tracking-wide text-teal-800">
          Tingkat {level.id} · {level.title}
        </p>
        <h2
          id="pause-modal-title"
          className="mt-1 text-3xl font-bold text-stone-900"
        >
          Permainan Dijeda
        </h2>
        <p className="mt-2 text-sm font-medium text-stone-600">
          Istirahat sebentar tidak apa-apa! Kiko menunggumu kembali.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={onResume}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border-b-4 border-teal-900 bg-teal-600 px-6 py-3 text-base font-bold text-white hover:bg-teal-700"
          >
            <Play className="h-5 w-5 fill-current" aria-hidden="true" />
            <span>Lanjutkan Bermain</span>
          </button>
          <button
            type="button"
            onClick={onRestartLevel}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-[#E5D5B8] bg-white px-6 py-2.5 text-sm font-bold text-stone-800 hover:bg-[#FAF2E1]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Ulangi Tingkat Ini</span>
          </button>
          <button
            type="button"
            onClick={onBackToTitle}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-[#E5D5B8] bg-white px-6 py-2.5 text-sm font-bold text-stone-700 hover:bg-[#FAF2E1]"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Menu Utama</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}

interface LevelCompleteModalProps {
  level: DifficultyLevel;
  hasNextLevel: boolean;
  levelScore: number;
  totalRunScore: number;
  bestScore: number;
  stars: number;
  mistakesCount: number;
  hintsCount: number;
  onNextLevel: () => void;
  onReplayLevel: () => void;
  onBackToTitle: () => void;
}

export function LevelCompleteModal({
  level,
  hasNextLevel,
  levelScore,
  totalRunScore,
  bestScore,
  stars,
  mistakesCount,
  hintsCount,
  onNextLevel,
  onReplayLevel,
  onBackToTitle,
}: LevelCompleteModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="victory-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/55 p-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="w-full max-w-lg rounded-3xl border-2 border-[#E5D5B8] bg-[#FFFBF2] p-6 text-center shadow-xl sm:p-8"
      >
        <div className="flex justify-center">
          <MascotKiko
            mood="victory"
            message={
              hasNextLevel
                ? 'Mumtaz! Kamu hebat sekali menyelesaikan tingkat ini!'
                : 'Luar biasa! Semua tingkat Bahasa Arab sudah kamu taklukkan!'
            }
            size="sm"
          />
        </div>

        {/* 1-3 Stars */}
        <div
          className="mt-4 flex items-center justify-center gap-2"
          aria-label={`Mendapat ${stars} dari 3 bintang`}
        >
          {[1, 2, 3].map((idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0, rotate: -25 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.1 * idx, type: 'spring', stiffness: 320 }}
            >
              <Star
                className={`h-10 w-10 ${
                  idx <= stars
                    ? 'fill-amber-400 text-amber-500'
                    : 'text-stone-300'
                }`}
              />
            </motion.div>
          ))}
        </div>

        <h2
          id="victory-modal-title"
          className="mt-3 text-3xl font-bold text-stone-900"
        >
          {hasNextLevel
            ? `Tingkat ${level.id} Selesai!`
            : 'Juara Bahasa Arab!'}
        </h2>
        <p className="mt-1 text-sm font-semibold text-stone-600">
          {level.title} · {level.gradeLabel}
        </p>

        {/* Stat Tiles */}
        <div className="mt-5 grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-[#E5D5B8] bg-white p-3">
            <span className="block text-xs font-semibold text-stone-500">
              Poin Tingkat
            </span>
            <span className="tabular-nums text-xl font-bold text-teal-800">
              {Math.round(levelScore)}
            </span>
          </div>
          <div className="rounded-2xl border border-[#E5D5B8] bg-white p-3">
            <span className="block text-xs font-semibold text-stone-500">
              Total Skor
            </span>
            <span className="tabular-nums text-xl font-bold text-amber-700">
              {Math.round(totalRunScore)}
            </span>
          </div>
          <div className="rounded-2xl border border-[#E5D5B8] bg-white p-3">
            <span className="block text-xs font-semibold text-stone-500">
              Rekor Terbaik
            </span>
            <span className="tabular-nums text-xl font-bold text-stone-800">
              {Math.round(bestScore)}
            </span>
          </div>
        </div>

        <p className="mt-3 text-xs font-medium text-stone-600 tabular-nums">
          Salah coba: {mistakesCount} kali · Bantuan digunakan: {hintsCount} kali
        </p>

        <div className="mt-6 flex flex-col gap-3">
          {hasNextLevel ? (
            <button
              type="button"
              data-start="true"
              onClick={onNextLevel}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border-b-4 border-teal-900 bg-teal-600 px-6 py-3 text-base font-bold text-white shadow-md hover:bg-teal-700"
            >
              <span>Lanjut ke Tingkat {level.id + 1}</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              data-start="true"
              onClick={onReplayLevel}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border-b-4 border-amber-800 bg-amber-500 px-6 py-3 text-base font-bold text-white shadow-md hover:bg-amber-600"
            >
              <Trophy className="h-5 w-5" aria-hidden="true" />
              <span>Main Lagi Tingkat Ini</span>
            </button>
          )}

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onReplayLevel}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#E5D5B8] bg-white px-4 py-2 text-sm font-bold text-stone-800 hover:bg-[#FAF2E1]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Ulangi</span>
            </button>
            <button
              type="button"
              onClick={onBackToTitle}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#E5D5B8] bg-white px-4 py-2 text-sm font-bold text-stone-700 hover:bg-[#FAF2E1]"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Menu Utama</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
