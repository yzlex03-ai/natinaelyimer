export const yzlex = {
  name: 'YZlex',
  url: { en: 'https://yzlex.com/', am: 'https://yzlex.com/am' },
  library: { en: 'https://yzlex.com/library', am: 'https://yzlex.com/am/library' },
  en: {
    role: 'Founder & CEO',
    text: [
      'I lead design and development at YZlex. A reader who remembers a dispute but has lost the file number can describe it in Amharic or English and search for the court’s reasoning.',
      'I designed the citation view so readers can keep an AI answer open while they check the passage it cites. Try the walkthrough below to see how the library connects a proclamation to a specific article.',
    ],
    primary: 'Explore YZlex',
    secondary: 'Open the legal library',
  },
  am: {
    role: 'መሥራችና ዋና ሥራ አስፈጻሚ',
    text: [
      'በYZlex የሶፍትዌሩን ዲዛይንና ልማት እመራለሁ። ጉዳዩን በራስዎ ቃላት በመግለጽ የኢትዮጵያን የሕግ ኮዶችና አዋጆች እንዲሁም የፌዴራል ጠቅላይ ፍርድ ቤት ሰበር ሰሚ ችሎት ውሳኔዎችን በሁለት ቋንቋዎች መፈለግ ይችላሉ።',
      'አንባቢዎች ሰው ሠራሽ አስተውሎት የሰጠውን መልስ ራሳቸው ማረጋገጥ እንዲችሉ እፈልጋለሁ። የተጠቀሰው ጽሑፍ በቤተ መጻሕፍቱ ውስጥ ካለ፣ ምንጩን ከፍተው ከመልሱ ጋር ማነጻጸር ይችላሉ።',
    ],
    primary: 'YZlexን ይጎብኙ',
    secondary: 'የሕግ ቤተ መጻሕፍቱን ይክፈቱ',
  },
};

export const gofa = {
  name: 'VisitGofa',
  url: 'https://github.com/yzlex03-ai/visitgofa',
  map: { en: '/media/demo/VisitGofa-Map-EN.jpg', am: '/media/demo/VisitGofa-Map-AM.jpg' },
  en: {
    role: 'In development',
    text: [
      'I’m building a travel guide to Gofa Zone in southern Ethiopia, in Amharic and English. It starts from Sawla, the zone’s administrative centre, and covers places such as Bulki, Melo Koza and Maze National Park.',
      'Each place guide lists its sources and tells visitors what to confirm locally. The site isn’t public yet, but you can follow the work on GitHub.',
    ],
    featuresTitle: 'Working in the current build',
    features: [
      ['Place guides', 'Fifteen guides to towns, forests, waterfalls and historic places, grouped by area.'],
      ['Trip planning', 'Sample trips of two, four and seven days, with a month-by-month page on seasons and roads.'],
      ['My trip sheet', 'Visitors save places in their own browser, print the list, and can reopen it without a signal.'],
    ],
    mapAlt:
      'VisitGofa map drawing with five places marked: Sawla, Bulki and Geze Gofa, Oyda, Melo Koza and Toba, and Maze National Park.',
    caption: 'The map opens as a light drawing to save mobile data. Positions are approximate.',
    action: 'View on GitHub',
  },
  am: {
    role: 'በዝግጅት ላይ',
    text: [
      'በደቡብ ኢትዮጵያ ስለሚገኘው የጎፋ ዞን በአማርኛና በእንግሊዝኛ የጉዞ መመሪያ እያዘጋጀሁ ነው። መመሪያው ከዞኑ የአስተዳደር ማዕከል ከሳውላ ተነስቶ እንደ ቡልቂ፣ መሎ ኮዛና ማዜ ብሔራዊ ፓርክ ያሉ ቦታዎችን ያስተዋውቃል።',
      'እያንዳንዱ የቦታ መመሪያ ምንጮቹንና ተጓዦች በአካባቢው ማረጋገጥ ያለባቸውን ይዘረዝራል። ድረ ገጹ ገና ለሕዝብ ክፍት አልሆነም፤ ሥራውን ግን በGitHub ላይ መከታተል ይችላሉ።',
    ],
    featuresTitle: 'አሁን የሚሠሩ ክፍሎች',
    features: [
      ['የቦታ መመሪያዎች', 'ስለ ከተሞች፣ ደኖች፣ ፏፏቴዎችና ታሪካዊ ቦታዎች የተዘጋጁ፣ በአካባቢ የተመደቡ አሥራ አምስት መመሪያዎች።'],
      ['የጉዞ ዕቅድ', 'የሁለት፣ የአራትና የሰባት ቀናት የናሙና ጉዞዎች፣ እንዲሁም ስለ ወቅቶችና መንገዶች በየወሩ የሚገልጽ ገጽ።'],
      ['የጉዞ ዝርዝሬ', 'ተጓዦች ቦታዎችን በራሳቸው አሳሽ ላይ ያስቀምጣሉ፣ ዝርዝሩን ያትማሉ፣ ያለ ኢንተርኔትም እንደገና ሊከፍቱት ይችላሉ።'],
    ],
    mapAlt:
      'አምስት ቦታዎች የተመለከቱበት የVisitGofa ካርታ፦ ሳውላ፣ ቡልቂና ገዜ ጎፋ፣ ኦይዳ፣ መሎ ኮዛና ቶባ፣ እና ማዜ ብሔራዊ ፓርክ።',
    caption: 'የሞባይል ዳታ ለመቆጠብ ካርታው መጀመሪያ በቀላል ሥዕል ይከፈታል። የቦታዎቹ አቀማመጥ ግምታዊ ነው።',
    action: 'በGitHub ላይ ይመልከቱ',
  },
};
