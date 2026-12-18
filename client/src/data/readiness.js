// Readiness Check: 12 questions, Yes = 2, Partly = 1, No = 0 (max 24).
// Answers never leave the browser; only score, band and gap numbers are sent, and only if the visitor books a review.
export const ANSWERS = [
  { label: "Yes", value: 2 },
  { label: "Partly", value: 1 },
  { label: "No", value: 0 },
];
export const MAX_SCORE = 24;

// weight ranks the top three gaps (3 = highest penalty exposure)
export const QUESTIONS = [
  { group: "Privacy", q: "Do you know where all the personal data in your organisation is stored?", gap: "Without a data inventory, every other control is guesswork.", weight: 3 },
  { group: "Privacy", q: "Do your notices clearly tell people what you collect, why, and how to withdraw consent?", gap: "An itemised notice is a precondition for valid consent.", weight: 2 },
  { group: "Privacy", q: "Can people easily ask to see, correct or erase their data, and do you respond on time?", gap: "Data Principals can exercise these rights at any time.", weight: 2 },
  { group: "Privacy", q: "Do you know how long you keep each type of personal data, and do you delete it after?", gap: "Data must be erased when the purpose ends, unless law requires retention.", weight: 1 },
  { group: "Privacy", q: "Do your vendor contracts include data protection and breach clauses?", gap: "You remain responsible for data your processors handle.", weight: 2 },
  { group: "Privacy", q: "Do you process children's data, and if so, do you obtain parental consent?", help: "If you don't process children's data, answer Yes.", gap: "Breaches of obligations relating to children carry penalties of up to ₹200 crore.", weight: 3 },
  { group: "Governance", q: "Is someone clearly accountable for privacy and data protection?", gap: "Without an owner, no part of the programme stays current.", weight: 2 },
  { group: "Governance", q: "Do you have approved, up-to-date privacy and security policies?", gap: "Policies are the base for every control a regulator will test.", weight: 1 },
  { group: "Governance", q: "Have your teams been trained on privacy in the last 12 months?", gap: "Most incidents start with an everyday mistake by someone untrained.", weight: 1 },
  { group: "Security", q: "Is personal data encrypted or masked, with access limited to those who need it?", gap: "Failing to take security safeguards carries penalties of up to ₹250 crore.", weight: 3 },
  { group: "Security", q: "Do you keep access logs and review them regularly?", gap: "The Rules expect logs, kept for at least one year.", weight: 2 },
  { group: "Security", q: "Do you have a tested breach response plan, including Board and individual notifications?", gap: "Breaches must be reported to the Board and affected people, with a detailed report within 72 hours.", weight: 3 },
];

// Checked top-down: the first band whose min the score reaches.
export const BANDS = [
  { min: 20, name: "Switched on", on: true, message: "You're ahead of the curve. Let's make it audit-proof." },
  { min: 13, name: "Warming up", on: true, message: "Solid start, a few gaps to close before May 2027." },
  { min: 6, name: "Flickering", on: false, message: "Real risks are open. A gap assessment should come next." },
  { min: 0, name: "Switched off", on: false, message: "Time to act. Let's start with Data Discovery." },
];

// answers: array of answer values per question. Returns { score, band, gaps } where gaps are question indexes.
export function scoreReadiness(answers) {
  const score = answers.reduce((s, v) => s + v, 0);
  const band = BANDS.find(b => score >= b.min);
  const gaps = answers
    .map((v, i) => ({ i, v, w: QUESTIONS[i].weight }))
    .filter(a => a.v < 2)
    .sort((a, b) => a.v - b.v || b.w - a.w || a.i - b.i)
    .slice(0, 3)
    .map(a => a.i);
  return { score, band, gaps };
}
