/**
 * Every business fact on the website comes from this one file.
 * Change it here and the pages, schema, llms.txt and WhatsApp links follow.
 */
export const site = {
  name: 'Sandhu Fitness Center',
  nameHi: 'संधू फिटनेस सेंटर',
  town: 'Shahabad Markanda',
  phone: '+918222800555',
  phoneDisplay: '082228 00555',
  // Digits only, with country code. Change it if WhatsApp runs on another number.
  whatsapp: '918222800555',
  street: 'New Anaj Mandi Road, Majri Mohalla',
  locality: 'Shahabad Markanda',
  district: 'Kurukshetra',
  region: 'Haryana',
  postcode: '136135',
  geo: { lat: 30.1690416, lng: 76.8780593 },
  plusCode: '5V9H+J6 Shahbad, Haryana',
  hours: {
    open: '05:00',
    close: '20:30',
    display: '5 AM to 8:30 PM',
    // Google shows these hours for Saturday. List the days once the gym confirms
    // them and they are added to the schema, e.g. ['Monday', 'Tuesday'].
    confirmedDays: [] as string[],
  },
  links: {
    instagram: 'https://www.instagram.com/sandhu_fitness_center',
    google: 'https://www.google.com/maps?cid=11834372668181715459',
    justdial:
      'https://www.justdial.com/Shahbad/SANDHU-FITNESS-CENTER-Majri-Mohalla/9999P1744-1744-230102180624-C7N8_BZDET',
    directions:
      'https://www.google.com/maps/dir/?api=1&destination=30.1690416%2C76.8780593',
    mapEmbed:
      'https://www.google.com/maps?q=Sandhu+fitness+center+Shahbad+Haryana&ll=30.1690416,76.8780593&z=16&output=embed',
  },
  ratings: {
    asOf: 'December 2026',
    google: { score: '5.0', count: 47 },
    justdial: { score: '4.9', count: 44 },
  },
};

/** Set `price` (for example '₹1,000') and the Join page prints it. */
export const plans: { name: string; length: string; note: string; price: string | null }[] = [
  { name: 'One month', length: '1 month', note: 'Try the gym properly before you commit to longer.', price: null },
  { name: 'Three months', length: '3 months', note: 'Long enough to see your lifts and your clothes change.', price: null },
  { name: 'Six months', length: '6 months', note: 'For a weight gain or fat loss goal with a date on it.', price: null },
  { name: 'One year', length: '12 months', note: 'For people who already know they will turn up.', price: null },
  { name: 'Personal training', length: 'personal training', note: 'A trainer with you for the session. Ask about slots.', price: null },
];

export const address = `${site.street}, ${site.locality}, ${site.region} ${site.postcode}`;

export const wa = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
