
export type UpcomingFestival = {
  name: string;
  englishName: string;
  bsDate: string;
  dateAD: string;
  category: 'national' | 'religious' | 'cultural';
  description: string;
};

export const upcomingFestivals: UpcomingFestival[] = [
  {
    name: 'तमु ल्होसार',
    englishName: 'Tamu Lhosar',
    bsDate: '१५ पुष २०८३',
    dateAD: '2026-12-30',
    category: 'cultural',
    description: 'गुरुङ समुदायको नयाँ वर्षको पर्व।',
  },
  {
    name: 'माघे संक्रान्ति',
    englishName: 'Maghe Sankranti',
    bsDate: '१ माघ २०८३',
    dateAD: '2027-01-15',
    category: 'cultural',
    description: 'माघ महिनाको सुरुवातमा मनाइने विशेष पर्व।',
  },
  {
    name: 'सोनाम ल्होसार',
    englishName: 'Sonam Lhosar',
    bsDate: '२४ माघ २०८३',
    dateAD: '2027-02-07',
    category: 'cultural',
    description: 'तामाङ समुदायको नयाँ वर्षको पर्व।',
  },
  {
    name: 'महाशिवरात्रि',
    englishName: 'Maha Shivaratri',
    bsDate: '२२ फागुन २०८३',
    dateAD: '2027-03-06',
    category: 'religious',
    description: 'भगवान शिवको आराधना गर्ने पवित्र पर्व।',
  },
  {
    name: 'ग्याल्पो ल्होसार',
    englishName: 'Gyalpo Lhosar',
    bsDate: '२५ फागुन २०८३',
    dateAD: '2027-03-09',
    category: 'cultural',
    description: 'हिमाली समुदायले मनाउने नयाँ वर्षको पर्व।',
  },
];
