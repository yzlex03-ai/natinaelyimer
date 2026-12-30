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
