// Facts to confirm before launch stay in [brackets]; they render with a dashed underline as a reminder.
export const company = {
  dataFiduciary: "Finbridge Advisors Private Limited",
  finbridgeLegal: "Finbridge Advisors Private Limited",
  matayoLegal: "Matayo-ai",
  address: "C-40, 2nd Floor, Ten Tower, Sector 15, Vasundhara, Ghaziabad, Uttar Pradesh",
  phone: "+91 95659 29111",
  whatsapp: "919565929111",
  email: "info@fbglobal.in",
  privacyEmail: "privacy@dpdpedge.in",
  privacyOfficer: "CA Anuruddh Tiwari",
  hours: "Monday to Saturday, 10:00 am to 6:30 pm IST",
  grievanceDays: "[90]",
  jurisdictionCity: "New Delhi",
  hostingProvider: "[Hosting provider]",
  databaseProvider: "[Database provider, for example MongoDB Atlas]",
  emailProvider: "[Email provider]",
  finbridgeUrl: "https://fbglobal.in",
  matayoUrl: "https://matayo-ai.com/",
  instagramUrl: "https://www.instagram.com/ask_dpdp/",
  linkedinUrl: "https://www.linkedin.com/company/143943784",
  calendarUrl: "",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ten+Tower+Sector+15+Vasundhara+Ghaziabad",
};

// Offices, as listed on fbglobal.in/contact.
export const OFFICES = [
  { label: "Head Office", address: "\u201CTapasya\u201D, Arun Nagar, Ward No. 14, Rewa, Madhya Pradesh 486001",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Tapasya+Arun+Nagar+Rewa+Madhya+Pradesh+486001" },
  { label: "NCR Office", address: company.address, mapsUrl: company.mapsUrl },
];

export const DEADLINE = new Date("2027-05-13T00:00:00+05:30");
export const LEGAL_UPDATED = "17 December 2026";
export const NOTICE_VERSION = "3.0";
export const HUB_REVIEWED = ""; // date of the advocate's review of the Law Hub; the line stays hidden until set
