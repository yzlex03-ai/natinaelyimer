import type { Language } from './profile';

export type Insight = {
  slug: string;
  url: string;
  en: { title: string; summary: string };
  am: { title: string; summary: string };
  // The author's own text, unedited. A blank line starts a new paragraph.
  // An article gets its own page once at least one language is filled in.
  body: Partial<Record<Language, string>>;
};

export const verifiedInsights: Insight[] = [
  {
    slug: 'why-i-started-yzlex',
    url: 'https://www.linkedin.com/posts/natinael-yimer-121b81320_legaltech-artificialintelligence-ethiopia-activity-7496186308349050881-xH88',
    en: {
      title: 'Why I started YZlex',
      summary:
        'How watching legal professionals piece together scattered sources led me to build a research tool for Ethiopia.',
    },
    am: {
      title: 'YZlexን ለምን መሠረትኩ?',
      summary:
        'የሕግ ባለሙያዎች በየቦታው የተበተኑ የሕግ ምንጮችን ለማግኘት የሚያደርጉትን ጥረት ማየቴ እንዴት የሕግ ምርምር መሣሪያ ወደ መገንባት እንዳመራኝ አጋርቻለሁ።',
    },
    body: {},
  },
  {
    slug: 'searching-without-the-file-number',
    url: 'https://www.linkedin.com/posts/natinael-yimer-121b81320_legaltech-ethiopianlaw-yzlex-activity-7497527000362893312-pya7',
    en: {
      title: 'Searching for a ruling without the file number',
      summary:
        'What changes when you can describe a legal issue in your own words and follow the result back to the court’s reasoning?',
    },
    am: {
      title: 'የመዝገብ ቁጥሩን ሳያውቁ የፍርድ ቤት ውሳኔ መፈለግ',
      summary:
        'የሕግ ጉዳዩን በራስዎ አነጋገር ገልጸው መፈለግና ከፍለጋ ውጤቱ በቀጥታ ወደ ፍርድ ቤቱ የውሳኔ ምክንያት መሄድ ቢችሉ ምን ይለወጣል?',
    },
    body: {},
  },
];

export const homePath = (lang: Language) => (lang === 'am' ? '/am/' : '/');
export const articlePath = (post: Insight, lang: Language) =>
  homePath(lang) + 'writing/' + post.slug + '/';

/** The text for a language, or the original when it was written only in the other one. */
export function articleBody(post: Insight, lang: Language) {
  const other = lang === 'en' ? 'am' : 'en';
  const source = post.body[lang]?.trim() ? lang : other;
  const text = post.body[source]?.trim();
  if (!text) return null;
  return { lang: source, paragraphs: text.split(/\n[ \t]*\n\s*/) };
}

export function articleFromPath(pathname: string, posts = verifiedInsights) {
  const slug = pathname.match(/^(?:\/am)?\/writing\/([^/]+)\/?$/)?.[1];
  return posts.find((post) => post.slug === slug && articleBody(post, 'en'));
}
