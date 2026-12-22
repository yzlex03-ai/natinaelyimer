import certificates from './courses.json';
const amDetails: Record<string, string> = {
  'Global Chapters - Ethiopia - AI Fundamentals': 'የግሎባል ቻፕተርስ ኢትዮጵያ ፕሮግራም',
  'Artificial Intelligence Fundamentals': 'የናኖዲግሪ ፕሮግራም',
  'Advent of Cyber 2025': '24 የሳይበር ደኅንነት ተግባራዊ ልምምዶችን አጠናቅቄአለሁ።',
  'Linux CLI Basics': 'የሊኑክስ ትዕዛዞችን ስለመጠቀም የአንድ ሰዓት ሥልጠና።',
  'Cybersecurity Basics': 'የሁለት ሰዓት መሠረታዊ የሳይበር ደኅንነት ሥልጠና።',
  'Adobe Premiere Pro Advanced Video Editing Course': 'የስድስት ሰዓት ተኩል የቪዲዮ አርትዖት ሥልጠና።',
};
export const courses = certificates.map(({ detail, preview, ...c }) => ({
  ...c,
  preview: '/media/training/' + preview,
  detail: { en: detail, am: amDetails[c.title] || detail },
}));

export const verifiedInsights = [
  {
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
  },
  {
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
  },
];
