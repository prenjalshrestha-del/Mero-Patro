
export type Festival = {
  year: number;
  month: number;
  day: number;

  dateAD: string;

  name: string;
  englishName: string;

  category: 'national' | 'religious' | 'cultural';

  description: string;

  isPublicHoliday: boolean;
};

export const festivals: Festival[] = [
  {
    year: 2083,
    month: 1,
    day: 1,

    dateAD: '2026-04-14',

    name: 'नेपाली नयाँ वर्ष',
    englishName: 'Nepali New Year',

    category: 'national',

    description:
      'नेपालको नयाँ वर्षको सुरुवात। यो दिन नयाँ आशा, उमङ्ग र उत्साहका साथ मनाइन्छ।',

    isPublicHoliday: true,
  },
  {
    year: 2083,
    month: 9,
    day: 15,

    dateAD: '2026-12-30',

    name: 'तमु ल्होसार',
    englishName: 'Tamu Lhosar',

    category: 'cultural',

    description:
      'गुरुङ समुदायको नयाँ वर्षको पर्व। यस दिन परम्परागत पोशाक, नाचगान, शुभकामना र पारिवारिक जमघटका साथ उत्सव मनाइन्छ।',

    isPublicHoliday: true,
  },
];
