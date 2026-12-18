import type { Language } from './profile';

const proclamation = '/library/cms41f3y50001ulhsybs1au3s';
export const screens = [
  {
    file: 'Welcome',
    path: '/',
    x: 41,
    y: 3.5,
    en: ['Open the library', 'Start on the YZlex homepage and select Legal Library.'],
    am: ['የሕግ ቤተ መጻሕፍቱን ይክፈቱ', 'ከYZlex መነሻ ገጽ ላይ የሕግ ቤተ መጻሕፍትን ይምረጡ።'],
  },
  {
    file: 'Library',
    path: '/library',
    x: 58,
    y: 56,
    en: [
      'Find the proclamation',
      'Choose Ethiopia’s Startup Proclamation No. 1396/2025 from the collection.',
    ],
    am: ['አዋጁን ያግኙ', 'ከሕግ ቤተ መጻሕፍቱ ዝርዝር የኢትዮጵያን የስታርትአፕ አዋጅ ይምረጡ።'],
  },
  {
    file: 'Proclamation',
    path: proclamation,
    x: 17,
    y: 59,
    en: [
      'Jump to Article 7',
      'Use the contents to go straight to the article on startup eligibility.',
    ],
    am: ['ወደ አንቀጽ ፯ ይሂዱ', 'የስታርትአፕ ስያሜ ለማግኘት ስለሚያስፈልጉት መስፈርቶች ለማንበብ ከማውጫው አንቀጽ ፯ን ይምረጡ።'],
  },
  {
    file: 'Article-EN',
    path: proclamation + '/7',
    x: 65.5,
    y: 42.4,
    en: [
      'Switch languages',
      'Select አማርኛ to read the same article in Amharic. The citation stays in view.',
    ],
    am: ['ቋንቋ ይቀይሩ', 'ተመሳሳዩን አንቀጽ በአማርኛ ለማንበብ «አማርኛ» የሚለውን ይምረጡ። የምንጩ መረጃ ከጎኑ ይታያል።'],
  },
  {
    file: 'Article-AM',
    path: proclamation + '/7',
    x: 48.2,
    y: 42.4,
    en: [
      'Compare the wording',
      'Switch back to English, or open Article 7 in YZlex to explore the full text.',
    ],
    am: ['የሁለቱን ቋንቋዎች አገላለጽ ያነጻጽሩ', 'ወደ እንግሊዝኛ ይመለሱ፣ ወይም የአንቀጽ ፯ን ሙሉ ጽሑፍ በYZlex ላይ ያንብቡ።'],
  },
] as const;
export const screenFile = (i: number, lang: Language) =>
  '/media/demo/YZlex-' + screens[i].file + (i === 0 && lang === 'am' ? '-AM' : '') + '.jpg';
export const sourceUrl = (i: number, lang: Language) =>
  'https://yzlex.com' + (i === 0 && lang === 'am' ? '/am' : screens[i].path);
export const advance = (i: number) => (i === screens.length - 1 ? 0 : i + 1);
