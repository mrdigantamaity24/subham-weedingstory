export const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

/**
 * Converts Western digits (0-9) in a number or string into Bengali numerals (০-৯).
 */
export function toBengaliDigits(value) {
  return String(value).replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)]);
}

/**
 * Formats digits according to the active language ('bn' -> Bengali digits, 'en' -> Western digits).
 */
export function formatDigits(value, lang = 'bn') {
  return lang === 'bn' ? toBengaliDigits(value) : String(value);
}

export const RECEPTION_MAP_URL = 'https://maps.app.goo.gl/WCK5R2Xc4S8kxtLL9?g_st=aw';

/**
 * January 2027 calendar grid (Jan 1, 2027 is Friday; 31 days total).
 * Week starts Sunday to Saturday.
 */
export const JANUARY_2027_DAYS = [
  null, null, null, null, null, 1, 2,
  3, 4, 5, 6, 7, 8, 9,
  10, 11, 12, 13, 14, 15, 16,
  17, 18, 19, 20, 21, 22, 23,
  24, 25, 26, 27, 28, 29, 30,
  31, null, null, null, null, null, null,
];

export const TRANSLATIONS = {
  bn: {
    metaTitle: 'একটি নতুন পথচলা — শুভম ও সুপর্ণা | শুভ বৌভাতের আমন্ত্রণ',
    navAriaLabel: 'প্রধান নেভিগেশন',
    navItems: [
      { id: 'hero', label: 'প্রচ্ছদ' },
      { id: 'story', label: 'আমাদের পরিচয়' },
      { id: 'wedding-date', label: 'শুভ বিবাহ' },
      { id: 'reception', label: 'বৌভাত' },
      { id: 'invitation', label: 'আমন্ত্রণ' },
    ],
    menuOpenAria: 'নেভিগেশন মেনু খুলুন',
    menuCloseAria: 'মেনু বন্ধ করুন',
    languageLabel: 'ভাষা নির্বাচন করুন',
    music: {
      idle: 'আবহ সুর',
      playing: 'সুর বাজছে',
      startAria: 'বাঙালি আবহ সঙ্গীত চালু করুন',
      stopAria: 'আবহ সঙ্গীত বন্ধ করুন',
      startTitle: 'মৃদু আবহ সঙ্গীত শুনুন',
      stopTitle: 'সঙ্গীত বন্ধ করুন',
    },
    hero: {
      conceptTitle: 'একটি নতুন পথচলা — শুভম ও সুপর্ণা',
      heading: 'শুভ বিবাহ',
      groomName: 'শুভম দাস',
      connector: 'ও',
      brideName: 'সুপর্ণা দে',
      subtitle: 'দুটি হৃদয়ের একসাথে পথচলা শুরু হোক ভালোবাসা, বিশ্বাস আর অনন্ত সুখের বন্ধনে।',
      receptionPillPrefix: 'শুভ বৌভাত (সাদর আমন্ত্রণ):',
      weddingNotePrefix: 'শুভ বিবাহ:',
      scrollLabel: 'নিচে স্ক্রল করুন',
      scrollAria: 'পরবর্তী অংশে যান',
    },
    dates: {
      weddingDate: '২৯ জানুয়ারি, ২০২৭',
      weddingDay: 'শুক্রবার',
      receptionDate: '৩১ জানুয়ারি, ২০২৭',
      receptionDay: 'রবিবার',
    },
    story: {
      eyebrow: 'আমাদের পরিচয়',
      heading: 'একটি নতুন গল্পের শুরু',
      subtitle: 'দুটি পরিবারের স্নেহ, আশীর্বাদ ও ভালোবাসায় গাঁথা দুই মনের চিরন্তন মিলনের কাহিনী।',
      nameLabel: 'নাম:',
      fatherLabel: 'পিতা:',
      motherLabel: 'মাতা:',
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
    },
    weddingDate: {
      eyebrow: 'শুভ দিনক্ষণ',
      heading: 'শুভ বিবাহের শুভক্ষণ',
      subtitleBefore: 'মাঙ্গলিক শঙ্খধ্বনিতে শুভ পরিণয় ২৯ জানুয়ারি — আর প্রিয়জনদের সাদর বৌভাত আমন্ত্রণ',
      subtitleAfter: '।',
      cardBadge: 'আপনাদের সাদর আমন্ত্রণ — শুভ বৌভাত',
      receptionPillSuffix: 'বৌভাত উৎসব',
      weddingPrefix: 'শুভ বিবাহ:',
      cardNote: 'শুভম ও সুপর্ণার শুভ বৌভাতের এই আনন্দঘন দিনে বরের নিজ বাসভবনে আপনাদের সাদর আমন্ত্রণ।',
      calendarMonth: 'জানুয়ারি, ২০২৭',
      calendarTag: 'আমন্ত্রণ: ৩১ জানুয়ারি',
      weekdays: ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'],
      receptionTag: 'বৌভাত',
      weddingTag: 'বিবাহ',
      legendReception: '৩১ জানুয়ারি — শুভ বৌভাত (আমন্ত্রণ)',
      legendWedding: '২৯ জানুয়ারি — শুভ বিবাহ',
    },
    reception: {
      eyebrow: 'বিশেষ প্রীতিভোজ ও বৌভাত উৎসব',
      heading: 'শুভ বৌভাতের আমন্ত্রণ',
      dateLabel: 'বৌভাতের শুভ তারিখ (রবিবার)',
      venueBadge: 'আমন্ত্রণ স্থান',
      venueTitle: 'বরের নিজ বাসভবন',
      addressLabel: 'সম্পূর্ণ ঠিকানা',
      address: 'বাসাপাড়া, মুরানসোল, বেলপাহাড়ি, বিনপুর–২, ঝাড়গ্রাম, পশ্চিমবঙ্গ – ৭২১৫০১',
      mapButtonLabel: 'গুগল ম্যাপে স্থানটি দেখুন',
    },
    invitation: {
      eyebrow: 'প্রীতি ও শুভেচ্ছা বার্তা',
      heading: 'সপরিবারে আপনাদের সাদর আমন্ত্রণ',
      description:
        'আমাদের পরিবারের এই আনন্দঘন শুভ মুহূর্তে আপনাদের উপস্থিতি ও আশীর্বাদ একান্তভাবে কাম্য। আপনাদের ভালোবাসা ও শুভকামনায় আমাদের নতুন জীবনের পথচলা আরও সুন্দর হয়ে উঠুক।',
      receptionLabel: 'শুভ বৌভাত • সাদর আমন্ত্রণ',
      weddingLabel: 'শুভ বিবাহ',
      signOff: 'বিনীত নিবেদক — দাস পরিবারবর্গ',
    },
    countdown: {
      eyebrow: 'সময় গণনা',
      heading: 'আর মাত্র কিছুদিনের অপেক্ষা',
      subtitle: 'শুভ বৌভাত উৎসবের মধুর ক্ষণ এগিয়ে আসছে প্রতিটি মুহূর্তে।',
      receptionBadge: 'আমন্ত্রিত উৎসব — শুভ বৌভাত',
      receptionStarted: 'শুভ বৌভাত উৎসব শুরু হয়েছে!',
      weddingPrefix: 'শুভ বিবাহ —',
      weddingStarted: 'শুভ মুহূর্ত শুরু হয়েছে!',
      units: {
        days: 'দিন',
        hours: 'ঘণ্টা',
        minutes: 'মিনিট',
        seconds: 'সেকেন্ড',
      },
    },
    footer: {
      blessingQuote: 'ভালোবাসার এই নতুন যাত্রায় আপনাদের আশীর্বাদই আমাদের সবচেয়ে বড় প্রাপ্তি।',
      coupleSign: 'শুভম ও সুপর্ণা',
      footerLine: 'সস্নেহে ও সশ্রদ্ধায়, দুই পরিবার',
    },
    entrance: {
      eyebrow: 'শুভ আমন্ত্রণ',
      title: 'শুভম ও সুপর্ণা',
      subtitle: 'একটি নতুন পথচলার আনন্দঘন গল্পে আপনাকে স্বাগতম',
      message: 'মৃদু বাঙালি আবহ সুরের সাথে কি আমাদের আমন্ত্রণপত্রটি উপভোগ করতে চান?',
      withMusic: 'আবহ সুর সহ প্রবেশ করুন',
      withoutMusic: 'সুর ছাড়াই প্রবেশ করুন',
    },
  },

  en: {
    metaTitle: 'A New Journey Together — Subham & Suparna | Wedding Reception Invitation',
    navAriaLabel: 'Primary Navigation',
    navItems: [
      { id: 'hero', label: 'Home' },
      { id: 'story', label: 'Our Story' },
      { id: 'wedding-date', label: 'Dates' },
      { id: 'reception', label: 'Reception' },
      { id: 'invitation', label: 'Invitation' },
    ],
    menuOpenAria: 'Open navigation menu',
    menuCloseAria: 'Close navigation menu',
    languageLabel: 'Select language',
    music: {
      idle: 'Music',
      playing: 'Playing',
      startAria: 'Play gentle Bengali instrumental music',
      stopAria: 'Pause background music',
      startTitle: 'Play gentle background music',
      stopTitle: 'Pause music',
    },
    hero: {
      conceptTitle: 'A New Journey Together — Subham & Suparna',
      heading: 'Auspicious Wedding',
      groomName: 'Subham Das',
      connector: '&',
      brideName: 'Suparna Dey',
      subtitle:
        'May the journey of two hearts walking together begin in a bond of love, trust, and eternal happiness.',
      receptionPillPrefix: 'Wedding Reception (Cordial Invitation):',
      weddingNotePrefix: 'Wedding Ceremony:',
      scrollLabel: 'Scroll Down',
      scrollAria: 'Scroll to our story',
    },
    dates: {
      weddingDate: '29 January, 2027',
      weddingDay: 'Friday',
      receptionDate: '31 January, 2027',
      receptionDay: 'Sunday',
    },
    story: {
      eyebrow: 'Meet the Couple',
      heading: 'The Beginning of a New Story',
      subtitle:
        'A timeless union of two hearts woven with the warmth, blessings, and love of two families.',
      nameLabel: 'Name:',
      fatherLabel: 'Father:',
      motherLabel: 'Mother:',
      groom: {
        roleLabel: 'Subham — The Groom',
        name: 'Subham Das',
        father: 'Goutam Das',
        mother: 'Suchitra Das',
        note: "Gentle in nature, warm at heart, and raised with family love—ready to walk life's beautiful path together.",
      },
      bride: {
        roleLabel: 'Suparna — The Bride',
        name: 'Suparna Dey',
        father: 'Netai Dey',
        mother: 'Indira Dey',
        note: 'Graced with a serene smile, affection, and warmth—bringing gentle light into a new home.',
      },
    },
    weddingDate: {
      eyebrow: 'Auspicious Dates',
      heading: 'The Auspicious Moments',
      subtitleBefore:
        'With sacred conch-shell blessings, the wedding takes place on 29 January — and we warmly invite you to the Reception on',
      subtitleAfter: '.',
      cardBadge: 'Your Cordial Invitation — Wedding Reception',
      receptionPillSuffix: 'Reception Celebration',
      weddingPrefix: 'Wedding Ceremony:',
      cardNote:
        "You are warmly invited to the Groom's residence on this joyful occasion of Subham & Suparna's Wedding Reception.",
      calendarMonth: 'January, 2027',
      calendarTag: 'Invited: 31 Jan',
      weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      receptionTag: 'Reception',
      weddingTag: 'Wedding',
      legendReception: '31 January — Reception (Invited)',
      legendWedding: '29 January — Wedding',
    },
    reception: {
      eyebrow: 'Grand Reception Celebration',
      heading: 'Wedding Reception Invitation',
      dateLabel: 'Auspicious Reception Date (Sunday)',
      venueBadge: 'Venue',
      venueTitle: "Groom's Own Residence",
      addressLabel: 'Full Address',
      address: 'Basapara, Muransol, Belpahari, Binpur-II, Jhargram, West Bengal – 721501',
      mapButtonLabel: 'View Location on Google Maps',
    },
    invitation: {
      eyebrow: 'Warm Invitation & Blessings',
      heading: 'Cordial Invitation to You & Your Family',
      description:
        'Your gracious presence and heartfelt blessings on this joyous occasion mean the world to our family. May your love and good wishes make the beginning of our new journey together even more wonderful.',
      receptionLabel: 'Wedding Reception • Cordial Invitation',
      weddingLabel: 'Wedding Ceremony',
      signOff: 'Warmly Invited By — The Das Family',
    },
    countdown: {
      eyebrow: 'Countdown',
      heading: 'Just a Few Days to Go',
      subtitle:
        'The joyful moments of the Wedding Reception are drawing closer with every passing second.',
      receptionBadge: 'Invited Celebration — Wedding Reception',
      receptionStarted: 'The Wedding Reception has begun!',
      weddingPrefix: 'Wedding Ceremony —',
      weddingStarted: 'The wedding ceremony has begun!',
      units: {
        days: 'Days',
        hours: 'Hours',
        minutes: 'Minutes',
        seconds: 'Seconds',
      },
    },
    footer: {
      blessingQuote: 'In this new journey of love, your blessings are our greatest treasure.',
      coupleSign: 'Subham & Suparna',
      footerLine: 'With Warmth & Respect, Both Families',
    },
    entrance: {
      eyebrow: 'Cordial Invitation',
      title: 'Subham & Suparna',
      subtitle: 'Welcome to the storybook celebration of our new journey together',
      message: 'Would you like to experience our wedding invitation with gentle background music?',
      withMusic: 'Enter With Music',
      withoutMusic: 'Enter Without Music',
    },
  },
};
