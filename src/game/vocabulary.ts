export type VocabIconId =
  | 'pen'
  | 'house'
  | 'lion'
  | 'sun'
  | 'fish'
  | 'desk'
  | 'book'
  | 'mosque'
  | 'star'
  | 'chair'
  | 'school'
  | 'bag'
  | 'garden'
  | 'ruler'
  | 'plane';

export interface ArabicWordItem {
  id: string;
  arabic: string;
  letters: string[];
  transliteration: string;
  meaning: string;
  category: string;
  iconId: VocabIconId;
  tip: string;
}

export interface DifficultyLevel {
  id: number;
  code: 'mudah' | 'sedang' | 'menantang';
  title: string;
  subtitle: string;
  gradeLabel: string;
  letterRangeLabel: string;
  basePoints: number;
  accentHex: string;
  words: ArabicWordItem[];
}

export const DIFFICULTY_LEVELS: DifficultyLevel[] = [
  {
    id: 1,
    code: 'mudah',
    title: 'Bintang Kecil',
    subtitle: 'Kata pendek 3 huruf yang sering ditemui sehari-hari',
    gradeLabel: 'Kelas 1–2 SD',
    letterRangeLabel: '3 Huruf',
    basePoints: 100,
    accentHex: '#0D9488',
    words: [
      {
        id: 'l1-qalam',
        arabic: 'قَلَمٌ',
        letters: ['قَ', 'لَ', 'مٌ'],
        transliteration: 'Qalamun',
        meaning: 'Pulpen / Pena',
        category: 'Alat Tulis',
        iconId: 'pen',
        tip: 'Dimulai dengan huruf Qaf berharakat fathah (قَ).',
      },
      {
        id: 'l1-bayt',
        arabic: 'بَيْتٌ',
        letters: ['بَ', 'يْ', 'تٌ'],
        transliteration: 'Baytun',
        meaning: 'Rumah',
        category: 'Lingkungan',
        iconId: 'house',
        tip: 'Huruf tengahnya Ya sukun (يْ) dibaca lembut.',
      },
      {
        id: 'l1-asad',
        arabic: 'أَسَدٌ',
        letters: ['أَ', 'سَ', 'دٌ'],
        transliteration: 'Asadun',
        meaning: 'Singa',
        category: 'Hewan',
        iconId: 'lion',
        tip: 'Huruf pertama Alif hamzah fathah (أَ).',
      },
      {
        id: 'l1-shams',
        arabic: 'شَمْسٌ',
        letters: ['شَ', 'مْ', 'سٌ'],
        transliteration: 'Shamsun',
        meaning: 'Matahari',
        category: 'Alam',
        iconId: 'sun',
        tip: 'Diakhiri huruf Sin dhammatain (سٌ).',
      },
      {
        id: 'l1-samak',
        arabic: 'سَمَكٌ',
        letters: ['سَ', 'مَ', 'كٌ'],
        transliteration: 'Samakun',
        meaning: 'Ikan',
        category: 'Hewan',
        iconId: 'fish',
        tip: 'Ketiga hurufnya berbunyi a-a-un: Sa-ma-kun.',
      },
    ],
  },
  {
    id: 2,
    code: 'sedang',
    title: 'Penjelajah Pintar',
    subtitle: 'Kosakata sekolah & alam berisi 4 huruf hijaiyah',
    gradeLabel: 'Kelas 3–4 SD',
    letterRangeLabel: '4 Huruf',
    basePoints: 150,
    accentHex: '#D97706',
    words: [
      {
        id: 'l2-maktab',
        arabic: 'مَكْتَبٌ',
        letters: ['مَ', 'كْ', 'تَ', 'بٌ'],
        transliteration: 'Maktabun',
        meaning: 'Meja Belajar',
        category: 'Ruang Kelas',
        iconId: 'desk',
        tip: 'Mim fathah (مَ) diikuti Kaf sukun (كْ): Mak-tabun.',
      },
      {
        id: 'l2-kitab',
        arabic: 'كِتَابٌ',
        letters: ['كِ', 'تَ', 'ا', 'بٌ'],
        transliteration: 'Kitābun',
        meaning: 'Buku',
        category: 'Alat Tulis',
        iconId: 'book',
        tip: 'Ada huruf Alif panjang (ا) setelah تَ agar dibaca panjang.',
      },
      {
        id: 'l2-masjid',
        arabic: 'مَسْجِدٌ',
        letters: ['مَ', 'سْ', 'جِ', 'دٌ'],
        transliteration: 'Masjidun',
        meaning: 'Masjid',
        category: 'Tempat Ibadah',
        iconId: 'mosque',
        tip: 'Huruf ketiga Jim kasrah (جِ): Mas-ji-dun.',
      },
      {
        id: 'l2-najmah',
        arabic: 'نَجْمَةٌ',
        letters: ['نَ', 'جْ', 'مَ', 'ةٌ'],
        transliteration: 'Najmatun',
        meaning: 'Bintang',
        category: 'Alam',
        iconId: 'star',
        tip: 'Diakhiri Ta marbutah (ةٌ) di sebelah kiri.',
      },
      {
        id: 'l2-kursi',
        arabic: 'كُرْسِيٌّ',
        letters: ['كُ', 'رْ', 'سِ', 'يٌّ'],
        transliteration: 'Kursiyyun',
        meaning: 'Kursi',
        category: 'Ruang Kelas',
        iconId: 'chair',
        tip: 'Diawali Kaf dhammah (كُ) dan diakhiri Ya bertasydid (يٌّ).',
      },
    ],
  },
  {
    id: 3,
    code: 'menantang',
    title: 'Juara Bahasa',
    subtitle: 'Tantangan kata panjang 5 huruf untuk murid teladan',
    gradeLabel: 'Kelas 5–6 SD',
    letterRangeLabel: '5 Huruf',
    basePoints: 220,
    accentHex: '#0F766E',
    words: [
      {
        id: 'l3-madrasah',
        arabic: 'مَدْرَسَةٌ',
        letters: ['مَ', 'دْ', 'رَ', 'سَ', 'ةٌ'],
        transliteration: 'Madrasatun',
        meaning: 'Sekolah',
        category: 'Sekolah',
        iconId: 'school',
        tip: 'Susun dari kanan: مَ + دْ + رَ + سَ + ةٌ.',
      },
      {
        id: 'l3-mihfazhah',
        arabic: 'مِحْفَظَةٌ',
        letters: ['مِ', 'حْ', 'فَ', 'ظَ', 'ةٌ'],
        transliteration: 'Mihfazhatun',
        meaning: 'Tas Sekolah',
        category: 'Perlengkapan',
        iconId: 'bag',
        tip: 'Diawali Mim kasrah (مِ) dan Ha sukun (حْ).',
      },
      {
        id: 'l3-hadiqah',
        arabic: 'حَدِيقَةٌ',
        letters: ['حَ', 'دِ', 'ي', 'قَ', 'ةٌ'],
        transliteration: 'Hadīqatun',
        meaning: 'Taman Indah',
        category: 'Alam',
        iconId: 'garden',
        tip: 'Huruf Ya (ي) memanjangkan bunyi di tengah kata.',
      },
      {
        id: 'l3-mistharah',
        arabic: 'مِسْطَرَةٌ',
        letters: ['مِ', 'سْ', 'طَ', 'رَ', 'ةٌ'],
        transliteration: 'Mistharatun',
        meaning: 'Penggaris',
        category: 'Alat Tulis',
        iconId: 'ruler',
        tip: 'Perhatikan huruf Tha fathah (طَ) sebelum Ra (رَ).',
      },
      {
        id: 'l3-thairah',
        arabic: 'طَائِرَةٌ',
        letters: ['طَ', 'ا', 'ئِ', 'رَ', 'ةٌ'],
        transliteration: 'Thā’iratun',
        meaning: 'Pesawat Terbang',
        category: 'Transportasi',
        iconId: 'plane',
        tip: 'Hamzah kasrah di atas Ya (ئِ) berada di tengah kata.',
      },
    ],
  },
];
