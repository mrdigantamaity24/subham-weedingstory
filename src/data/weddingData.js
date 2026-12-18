export const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

/**
 * Converts Western digits (0-9) in a number or string into Bengali numerals (০-৯).
 */
export function toBengaliDigits(value) {
  return String(value).replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)]);
}

export const NAV_ITEMS = [
  { id: 'hero', label: 'প্রচ্ছদ' },
  { id: 'story', label: 'আমাদের পরিচয়' },
  { id: 'wedding-date', label: 'শুভ বিবাহ' },
  { id: 'reception', label: 'বৌভাত' },
  { id: 'invitation', label: 'আমন্ত্রণ' },
];

export const COUPLE_DATA = {
  conceptTitle: 'একটি নতুন পথচলা — শুভম ও সুপর্ণা',
  heroHeading: 'শুভ বিবাহ',
  groomName: 'শুভম দাস',
  brideName: 'সুপর্ণা দে',
  connector: 'ও',
  heroSubtitle: 'দুটি হৃদয়ের একসাথে পথচলা শুরু হোক ভালোবাসা, বিশ্বাস আর অনন্ত সুখের বন্ধনে।',
  weddingDateDisplay: '২৯ জানুয়ারি, ২০২৭',
  weddingDayDisplay: 'শুক্রবার',
  weddingIsoLocal: '2027-01-29T00:00:00',

  groom: {
    roleLabel: 'শুভম — বর পরিচিতি',
    name: 'শুভম দাস',
    father: 'গৌতম দাস',
    mother: 'সুচিত্রা দাস',
    note: 'শান্ত স্বভাব, উষ্ণ হৃদয় ও পরিবারের ভালোবাসায় গড়ে ওঠা এক সুন্দর জীবনপথের সহযাত্রী।',
  },
  bride: {
    roleLabel: 'সুপর্ণা — কনে পরিচিতি',
    name: 'সুপর্ণা দে',
    father: 'নিতাই দে',
    mother: 'ইন্দিরা দে',
    note: 'স্নিগ্ধ হাসি, মমতা ও মাধুর্যে ভরা এক স্নেহময়ী কন্যা, যে নতুন সংসারে বয়ে আনবে আলোর পরশ।',
  },
};

export const RECEPTION_DATA = {
  heading: 'শুভ বৌভাতের আমন্ত্রণ',
  dateDisplay: '৩১ জানুয়ারি, ২০২৭',
  dayDisplay: 'রবিবার',
  receptionIsoLocal: '2027-01-31T00:00:00',
  venueTitle: 'বরের নিজ বাসভবন',
  address: 'বাসাপাড়া, মুরানসোল, বেলপাহাড়ি, বিনপুর–২, ঝাড়গ্রাম, পশ্চিমবঙ্গ – ৭২১৫০১',
  mapButtonLabel: 'গুগল ম্যাপে স্থানটি দেখুন',
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'বাসাপাড়া, মুরানসোল, বেলপাহাড়ি, বিনপুর–২, ঝাড়গ্রাম, পশ্চিমবঙ্গ – ৭২১৫০১'
  )}`,
};

export const INVITATION_DATA = {
  heading: 'সপরিবারে আপনাদের সাদর আমন্ত্রণ',
  description:
    'আমাদের পরিবারের এই আনন্দঘন শুভ মুহূর্তে আপনাদের উপস্থিতি ও আশীর্বাদ একান্তভাবে কাম্য। আপনাদের ভালোবাসা ও শুভকামনায় আমাদের নতুন জীবনের পথচলা আরও সুন্দর হয়ে উঠুক।',
};

export const CLOSING_DATA = {
  blessingQuote: 'ভালোবাসার এই নতুন যাত্রায় আপনাদের আশীর্বাদই আমাদের সবচেয়ে বড় প্রাপ্তি।',
  coupleSign: 'শুভম ও সুপর্ণা',
  footerLine: 'সস্নেহে ও সশ্রদ্ধায়, দুই পরিবার',
};

/**
 * January 2027 calendar grid (Jan 1, 2027 is Friday; 31 days total).
 * Week starts Sunday (রবি) to Saturday (শনি).
 */
export const JANUARY_2027_WEEKDAYS = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'];

export const JANUARY_2027_DAYS = [
  null, null, null, null, null, 1, 2,
  3, 4, 5, 6, 7, 8, 9,
  10, 11, 12, 13, 14, 15, 16,
  17, 18, 19, 20, 21, 22, 23,
  24, 25, 26, 27, 28, 29, 30,
  31, null, null, null, null, null, null,
];
