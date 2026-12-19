// ─────────────────────────────────────────────────────────────
// Everything you will want to change lives in this one file.
// See CLAUDE.md for why each piece is the way it is.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Aqmer – Maths & Physics Tutor',
  shortName: 'Aqmer',
  // Shown in Google results and in the WhatsApp link preview.
  // Keep under ~155 characters; lead with board + grade proof.
  description:
    'A* A-level Maths, Further Maths & Physics. Online GCSE, IGCSE, A-level and IAL tutoring for UAE families. Free 20-min consultation and written study plan.',

  // The WhatsApp link-preview card (og:title / og:description). WhatsApp shows
  // the title in bold (max 2 lines) and ~80 characters of description.
  // This card IS the ad when the link is pasted into a group chat.
  previewTitle: 'A* Maths & Physics tutor · GCSE, IGCSE, A-level & IAL',
  previewDescription: 'Online lessons from AED 150/hour. Free 20-min consultation and written study plan.',

  // WhatsApp number: international format, digits only, no "+" or spaces.
  whatsappNumber: '971567635358',
  // The same number as people read it. Shown at the bottom of the page as a tel: link.
  phoneDisplay: '+971 56 763 5358',

  // LinkedIn: lets parents check you're a real person outside this site.
  linkedin: 'https://www.linkedin.com/in/aqmeraamir/',

  // TODO: optional email, shown next to the phone number. Leave '' to hide it.
  email: '',

  // TODO: a real, recent, friendly head-and-shoulders photo (square, ~600px,
  // saved as public/aqmer.jpg). Leave empty to show an "A" monogram instead.
  // A real face next to the offer is one of the best-supported trust signals
  // (see CLAUDE.md, rule 9). No stock photos, ever.
  photo: '',

  // TODO: once the MoHRE private tutor work permit is issued, put its number
  // here. A badge then appears under the hero. Leave empty until then:
  // never claim a permit you don't hold.
  mohrePermit: '',

  // Profiles on other sites (Superprof, Google Business Profile...). Shown in
  // the footer once they exist so parents can check you outside this site.
  profiles: [] as { label: string; url: string }[],

  // Pre-filled WhatsApp message. A template the parent can complete in
  // seconds; it also tells you year, subject and board before you reply.
  whatsappMessage:
    "Hi Aqmer, I'd like to book a free 20-minute consultation. My child is in Year __, studying __ (exam board: __).",
};

export const prices = {
  currency: 'AED',
  payAsYouGoSurcharge: 20,
  tiers: [
    {
      id: 'gcse',
      level: 'GCSE / IGCSE',
      perHour: 150,
      note: 'Years 10–11',
    },
    {
      id: 'alevel',
      level: 'A-level / IAL',
      perHour: 180,
      note: 'Years 12–13',
    },
  ],
  blocks: [4, 8],
};

// Real exam results only. Never add anything that isn't on a certificate.
// The full results table. The hero shows a short version (heroGrades below).
export const results = [
  { qual: 'A level Mathematics', board: 'Pearson Edexcel', grade: 'A*' },
  { qual: 'A level Further Mathematics', board: 'Pearson Edexcel', grade: 'A*' },
  { qual: 'A level Physics', board: 'AQA', grade: 'A*' },
  { qual: 'A level Computer Science', board: 'AQA', grade: 'A*', note: 'Full marks on the NEA' },
  { qual: 'Extended Project (EPQ)', board: '', grade: 'A*' },
  { qual: 'GCSEs', board: '', grade: '999999998', note: 'Maths, Double Science, English Language, English Literature, Computer Science, Business, French' },
  { qual: 'SAT Math', board: 'College Board', grade: '800/800', note: '1510 overall' },
];

// Hero line: red-pen grades, one row per level. GCSE sits beside A-level
// so GCSE parents see themselves on the first screen too. The GCSE row is
// just the grade string (Aqmer's choice: subject labels looked messy).
// Optional third value: what a screen reader says instead of the digits.
export const heroGrades = [
  { level: 'A-level', items: [['A*', 'Maths'], ['A*', 'Further Maths'], ['A*', 'Physics'], ['A*', 'Computer Science']] },
  { level: 'GCSE', items: [['999999998', '', 'eight grade 9s and one grade 8']] },
];

// Shown under the results table. Keep it only if you can actually show the
// certificates when a parent asks (it's a strong trust signal if true).
export const resultsNote = 'Certificates available to see on request.';

// Exam boards are listed once for every subject (parents only need to see
// their own board named). Keep "other boards on request" in the line.
export const boards = 'AQA, Edexcel, OCR and Cambridge (CAIE). Other boards on request.';

export const subjects = [
  { subject: 'Maths', levels: 'GCSE, IGCSE, A-level, IAL' },
  { subject: 'Further Maths', levels: 'GCSE, IGCSE, A-level, IAL' },
  { subject: 'Physics', levels: 'GCSE, IGCSE, A-level, IAL' },
  { subject: 'Computer Science', levels: 'GCSE, IGCSE, A-level (including the NEA)' },
  { subject: 'Chemistry', levels: 'GCSE, IGCSE' },
  { subject: 'Biology', levels: 'GCSE, IGCSE' },
];

// Shown under the subjects table.
export const otherSubjects = 'Other subjects on request.';

// ─────────────────────────────────────────────────────────────
// TESTIMONIALS
// The section stays hidden until this list has at least one entry.
// Add only real quotes, with the family's written permission.
// Use first name + year/role only (e.g. "Sara, parent of a Year 11 student").
// Example (copy, uncomment, edit):
// {
//   quote: 'After six lessons ... ',
//   name: 'Sara',
//   role: 'Parent of a Year 11 student, Dubai',
//   detail: 'IGCSE Maths (Edexcel)',
// },
// ─────────────────────────────────────────────────────────────
export const testimonials: {
  quote: string;
  name: string;
  role: string;
  detail?: string;
}[] = [];

// TODO: fill these in before going live (German law, § 5 DDG).
// See README → "Before going live".
export const legal = {
  fullName: 'Aqmer [SURNAME]',
  addressLines: ['[Street and number]', '[Postcode] Karlsruhe', 'Germany'],
  phone: '+971 56 763 5358',
  email: 'hello@example.com',
};
