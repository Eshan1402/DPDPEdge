import { Eye, Target, Handshake, Crosshair, Binoculars, UsersThree, Phone, FileText, Siren, Buildings, ShieldCheck, Scales, Crown, ClipboardText, LockKey, Brain, GlobeHemisphereWest } from "@phosphor-icons/react";

// Who We Are
export const STORY = [
  "Every business today runs on personal data: customer records, employee files, app sign-ups, payment details. Yet few can answer a simple question: where is it, who touches it, and how is it protected?",
  "DPDP Edge was created to answer that question. As India's Digital Personal Data Protection Act came into force and privacy laws tightened around the world, we saw organisations struggling with advice split between lawyers, auditors and IT vendors. So we brought them under one roof: privacy law, governance, risk, compliance and cyber security, delivered as one programme by one accountable team.",
];
export const VISION = "To make privacy and data accountability a natural part of how every organisation works, so that people can trust the businesses they share their data with.";
export const MISSION = [
  "Help organisations comply with India's DPDP Act and global privacy laws with clarity and confidence",
  "Build governance and security that work in daily operations, not just on paper",
  "Make AI and data use accountable, explainable and fair",
  "Raise privacy awareness across boardrooms, businesses and the professional community",
];
export const VALUES = [
  { icon: Handshake, name: "Integrity", text: "We treat your data like our own reputation depends on it, because it does." },
  { icon: Eye, name: "Clarity", text: "Complex law, explained in plain words." },
  { icon: Target, name: "Accountability", text: "We own the outcome, not just the advice." },
  { icon: Crosshair, name: "Precision", text: "Every control mapped. Every clause covered." },
  { icon: Binoculars, name: "Foresight", text: "We prepare you for the law that's coming, not just the one that's here." },
  { icon: UsersThree, name: "Partnership", text: "Your goals set our agenda." },
];
export const DIFFERENCE = [
  ["One roof, every layer", "Legal, governance and security experts working as one team."],
  ["Built for the AI era", "Accountability for algorithms, not just records."],
  ["Global reach, local depth", "DPDP mastery with GDPR and global law coverage."],
  ["Proof, not promises", "Every engagement ends in documents you can show."],
  ["Practical first", "Controls designed for how your people actually work."],
];
// DPDP Edge is a Finbridge & MATAYO collaboration: one lead from each. Profiles follow fbglobal.in/about/team.
export const TEAM = [
  { name: "CA Anuruddh Tiwari", org: "Finbridge", photo: "/team/anuruddh-tiwari.jpg", role: "Chartered Accountant · Law Graduate · Data Privacy & DPDP Specialist",
    creds: "LL.B., B.Com (H), ACA, DISA, FAFD, AML Specialist, BRSR, PF&GA, DPCAC (ICAI)",
    bio: "Leads the data privacy practice, taking organisations from DPDP gap assessment to full compliance. About a decade across bank, statutory and concurrent audit, taxation and risk advisory, beginning at Ernst & Young." },
  { name: "Dr. G. Sudhakar", org: "MATAYO", photo: "/team/sudhakar.jpg", role: "Cyber Security & GRC Leader",
    creds: "ISO/IEC 27001 Lead Auditor, PCI DSS Implementer",
    bio: "A leader at MATAYO AI Solutions, working across ISO/IEC 27001, SOC 2, PCI DSS, GDPR and the DPDP Act. Specialises in privacy gap assessments, data discovery and mapping, third-party risk and audit readiness." },
];

// Partner With Us (unchanged programme)
export const PARTNER_TYPES = ["Chartered Accountant firms", "Company Secretary firms", "Law firms", "IT and cyber security companies", "Management consultants", "Industry associations"];
export const PARTNER_GETS = ["Joint delivery of DPDP assignments for their clients", "Proven methodology, templates and senior quality review", "Training for the partner's team", "Co-branded proposals and client presentations", "[Commercial model: revenue share or referral, to confirm]"];
export const PARTNER_STEPS = ["Register interest", "Introductory call", "Partner agreement", "Onboarding and training", "Joint client engagements"];

// Edge Academy
// [name, tagline, who it's for, icon]. The first is the featured pass on the Academy page.
export const TRACKS = [
  ["Corporate Training", "Built around your sector, your systems and your policies.", "Whole organisations, on-site or online", Buildings],
  ["Privacy Foundations", "Your first step into the privacy era.", "Everyone who handles data", ShieldCheck],
  ["DPDP Practitioner", "From reading the Act to running the programme.", "Compliance, legal, HR, IT teams", Scales],
  ["Board & Leadership", "Accountability starts at the top.", "Directors, CXOs, founders", Crown],
  ["GRC & Audit Professional", "Controls you can test, evidence you can show.", "Auditors, risk and compliance professionals", ClipboardText],
  ["Cyber Awareness", "Your people, your strongest firewall.", "All employees", LockKey],
  ["AI & Data Ethics", "Smart systems, sound judgement.", "Product, data and analytics teams", Brain],
  ["Global Privacy Essentials", "GDPR and beyond, made simple.", "Teams serving international clients", GlobeHemisphereWest],
];
export const WHY_LEARN = [
  ["Practitioners, not just trainers", "Taught by people who do the work."],
  ["Real cases, real templates", "Walk out with tools, not just notes."],
  ["Built for every level", "From front desk to boardroom."],
  ["Certificate of participation", "For each programme you complete."],
];

// Insights: the Edge Journal
export const SERIES = [
  ["Decoded", "The law, in plain words."],
  ["Edge Briefs", "Two minutes. One big idea."],
  ["Sector Lens", "Your industry, your rules."],
  ["Breach Files", "Lessons written in someone else's crisis."],
  ["AI & Accountability", "Every model, answerable."],
  ["Global Watch", "What the world's regulators are doing."],
  ["Toolkits", "Ready to use, ready to act."],
];
export const ARTICLES = [
  ["Decoded", "DPDP in 10 minutes: what every CEO must know before May 2027"],
  ["Edge Briefs", "Consent is not a checkbox: designing notices people actually read"],
  ["Decoded", "Are you a Significant Data Fiduciary? Five signs to watch"],
  ["Breach Files", "The 72-hour test: is your breach response ready?"],
  ["Sector Lens", "Children's data under DPDP: what edtech and gaming must change"],
  ["Global Watch", "DPDP vs GDPR: where they agree, where they part ways"],
  ["Toolkits", "Your vendors are your risk: a privacy checklist for processor contracts"],
  ["AI & Accountability", "AI on personal data: who is accountable when the algorithm decides?"],
  ["Edge Briefs", "Data retention: why deleting is now a compliance skill"],
  ["Edge Briefs", "Privacy, GRC and cyber: why the three must work as one"],
  ["Decoded", "CERT-In's 6-hour rule: what counts, who reports, how fast"],
  ["Edge Briefs", "Board-level privacy: 7 questions directors should ask this quarter"],
];
export const DOWNLOADS = ["DPDP Readiness Checklist", "Privacy Notice Template Guide", "Breach Response One-pager", "Vendor Privacy Questionnaire", "Rights Request Log Format", "Policy Suite Index"];

// Contact quick paths
export const QUICK_PATHS = [
  { icon: Phone, title: "Talk to an expert", text: "A 30-minute call, no strings attached.", topic: "call" },
  { icon: FileText, title: "Request a proposal", text: "Share your scope; get a clear plan and quote.", topic: "proposal" },
  { icon: Siren, title: "Report an urgent incident", text: "Facing a breach? Reach us right away.", urgent: true },
];
