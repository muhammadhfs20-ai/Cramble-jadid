import { motion } from 'motion/react';
import { Play, Star, Trophy, Volume2, VolumeX } from 'lucide-react';
import type { SavedGameProgress } from '../game/rules';
import { DIFFICULTY_LEVELS } from '../game/vocabulary';
import { MascotKiko } from './MascotKiko';

interface TitleScreenProps {
  selectedLevelId: number;
  onSelectLevel: (levelId: number) => void;
  onStartGame: () => void;
  progress: SavedGameProgress;
  muted: boolean;
  onToggleMute: () => void;
}

export function TitleScreen({
  selectedLevelId,
  onSelectLevel,
  onStartGame,
  progress,
  muted,
  onToggleMute,
}: TitleScreenProps) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#FFFBF2]">
      {/* Illustrated Key-Art Backdrop with calm sky negative space */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <img
          src="/src/assets/images/storybook_title_bg_1797325217455.jpg"
          alt="Ilustrasi taman belajar bahasa Arab yang cerah"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-bottom opacity-90"
        />
        {/* Measured warm cream scrim for >=4.5:1 text contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,251,242,0.92) 0%, rgba(255,251,242,0.82) 52%, rgba(255,251,242,0.95) 100%)',
          }}
        />
      </div>

      {/* Top right utility bar */}
      <div className="relative z-10 mx-auto flex max-w-5xl items-center justify-between px-6 pt-5">
        <div className="flex items-center gap-3 text-sm font-semibold text-stone-700">
          <Trophy className="h-4 w-4 text-amber-600" aria-hidden="true" />
          <span className="tabular-nums">
            Rekor Terbaik: {progress.totalBestScore} Poin
          </span>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.currentTarget.blur();
            onToggleMute();
          }}
          aria-label={muted ? 'Nyalakan suara permainan' : 'Matikan suara permainan'}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5D5B8] bg-white/95 text-stone-700 shadow-sm transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>
      </div>

      {/* Hero Centerpiece */}
      <main className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 pt-4 pb-10">
        {/* Custom Inline SVG Emblem + Title Lockup */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="flex flex-col items-center text-center"
        >
          <div className="mb-2 flex items-center gap-3">
            <svg
              width="44"
              height="44"
              viewBox="0 0 48 48"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect
                x="4"
                y="4"
                width="40"
                height="40"
                rx="12"
                fill="#0D9488"
                stroke="#134E4A"
                strokeWidth="2.5"
              />
              <path
                d="M24 12 L27.2 19.2 L35 20 L29.2 25.3 L30.8 33 L24 29.1 L17.2 33 L18.8 25.3 L13 20 L20.8 19.2 Z"
                fill="#FBBF24"
                stroke="#78350F"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-arabic text-2xl font-bold text-teal-800" dir="rtl" lang="ar">
              رَتِّبِ الْكَلِمَةَ
            </span>
          </div>

          <h1
            className="max-w-2xl text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Susun Kata Bahasa Arab
          </h1>
          <p className="mt-2 max-w-xl text-base font-medium text-stone-700 sm:text-lg">
            Bantu Kiko menyusun huruf hijaiyah berharakat dari kanan ke kiri,
            kumpulkan bintang, dan raih skor tertinggi.
          </p>
        </motion.div>

        {/* Mascot + Primary Action Row */}
        <div className="mt-5 flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
          <MascotKiko
            mood="happy"
            message="Ahlan wa sahlan! Pilih tingkat kesulitanmu ya!"
            size="md"
          />

          <div className="flex flex-col items-center sm:items-start">
            <button
              type="button"
              data-start="true"
              onClick={onStartGame}
              className="inline-flex min-h-[54px] items-center gap-3 rounded-2xl border-b-4 border-teal-900 bg-teal-600 px-8 py-3.5 text-lg font-bold text-white shadow-md transition-transform hover:scale-[1.03] hover:bg-teal-700 active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 whitespace-nowrap shrink-0"
            >
              <Play className="h-5 w-5 fill-current" aria-hidden="true" />
              <span>Mulai Bermain</span>
            </button>
            <p className="mt-2.5 text-sm font-medium text-stone-600">
              Terpilih: Tingkat {selectedLevelId} ·{' '}
              {DIFFICULTY_LEVELS.find((l) => l.id === selectedLevelId)?.title}
            </p>
          </div>
        </div>

        {/* Progressive Difficulty Selector Cards */}
        <section
          aria-label="Pilih Tingkat Kesulitan"
          className="mt-7 grid w-full grid-cols-1 gap-4 md:grid-cols-3"
        >
          {DIFFICULTY_LEVELS.map((level) => {
            const isSelected = level.id === selectedLevelId;
            const record = progress.levels[level.id];
            const earnedStars = record?.bestStars ?? 0;

            return (
              <button
                key={level.id}
                type="button"
                onClick={() => onSelectLevel(level.id)}
                aria-pressed={isSelected}
                className={`flex flex-col items-start rounded-2xl border-2 p-5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 ${
                  isSelected
                    ? 'border-teal-700 bg-white shadow-md -translate-y-0.5'
                    : 'border-[#E5D5B8] bg-white/90 hover:border-teal-500 hover:bg-white'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className="text-xs font-bold tracking-wide text-stone-500"
                  >
                    Tingkat {level.id} · {level.gradeLabel} · {level.letterRangeLabel}
                  </span>
                  <div className="flex items-center gap-0.5" aria-label={`${earnedStars} dari 3 bintang`}>
                    {[1, 2, 3].map((starIdx) => (
                      <Star
                        key={starIdx}
                        className={`h-4 w-4 ${
                          starIdx <= earnedStars
                            ? 'fill-amber-400 text-amber-500'
                            : 'text-stone-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h2 className="mt-2 text-xl font-bold text-stone-900">
                  {level.title}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-stone-600">
                  {level.subtitle}
                </p>

                <div className="mt-4 flex w-full items-center justify-between border-t border-[#F3E8D2] pt-3 text-xs font-semibold text-stone-600">
                  <span className="tabular-nums">
                    +{level.basePoints} Poin Dasar
                  </span>
                  <span className="tabular-nums text-teal-800">
                    {record?.bestScore
                      ? `Terbaik: ${record.bestScore}`
                      : isSelected
                      ? 'Siap Dimainkan'
                      : 'Pilih Tingkat'}
                  </span>
                </div>
              </button>
            );
          })}
        </section>

        {/* Single-line control hint in bottom safe margin */}
        <p className="mt-6 text-center text-xs font-medium text-stone-600">
          Klik Huruf untuk Menyusun · Enter Mulai / Periksa · Esc Jeda
        </p>
      </main>
    </div>
  );
}
