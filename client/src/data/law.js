// Law Hub copy. Every legal statement must be checked against the Gazette text by an advocate before launch.

// Official texts. Drop the PDFs into client/public/docs/ and keep these paths; an empty href shows a placeholder.
// Latest official updates on the Rules, from MeitY.
export const MEITY_UPDATES = "https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa";

export const LAW_DOCS = [
  { title: "Digital Personal Data Protection Act, 2023", note: "Full text, as published in the Gazette", href: "https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf" },
  { title: "Digital Personal Data Protection Rules, 2025", note: "Notified on 13 November 2025", href: "https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf" },
];

export const ACT_IDEAS = [
  ["Data Fiduciary", "The one who decides why and how. Responsible for compliance, even when a processor does the work."],
  ["Data Principal", "The person the data belongs to. For children, parents or lawful guardians act for them."],
  ["Data Processor", "The one who acts on a Data Fiduciary's instructions."],
  ["Consent", "Free, specific, informed, unconditional and unambiguous, with a clear affirmative action."],
  ["Legitimate uses", "Limited situations where processing can happen without consent."],
  ["Significant Data Fiduciary", "Bigger data, bigger duties. Notified by the government based on volume, sensitivity and risk."],
  ["Data Protection Board of India", "The enforcer. Inquires into breaches and imposes penalties."],
];

export const LAW_TIMELINE = [
  { date: "2023-08-11", label: "11 Aug 2023", title: "DPDP Act receives Presidential assent" },
  { date: "2025-01-03", label: "3 Jan 2025", title: "Draft DPDP Rules published for consultation" },
  { date: "2025-11-13", label: "13 Nov 2025", title: "DPDP Rules notified; Board provisions take effect" },
  { date: "2026-11-13", label: "13 Nov 2026", title: "Consent Manager provisions take effect" },
  { date: "2027-05-13", label: "13 May 2027", title: "Core obligations for Data Fiduciaries take full effect" },
];

// Headline + body pairs, opened on click.
export const SPECIAL_DUTIES = [
  { title: "Extra care for children", points: [
    "Obtain verifiable consent of a parent or lawful guardian before processing a child's data",
    "Do not process data in a way likely to harm a child's well-being",
    "No tracking, behavioural monitoring or targeted advertising directed at children",
    "Certain classes of entities and purposes are exempted under the Rules (for example, specified healthcare and educational activities)"] },
  { title: "Significant Data Fiduciaries: bigger data, bigger duties", points: [
    "Appoint a Data Protection Officer based in India, answerable to the board of directors",
    "Appoint an independent data auditor",
    "Conduct a Data Protection Impact Assessment and an audit once every 12 months, and report key findings to the Board",
    "Carry out due diligence that algorithmic software does not pose a risk to Data Principals' rights",
    "Follow any data localisation conditions notified for specified personal data"] },
  { title: "Breach intimation, in detail", points: [
    "To each affected Data Principal, without delay: what happened, the likely consequences, steps taken to reduce the risk, safety measures they can take, and a contact who can answer questions",
    "To the Data Protection Board, without delay: a description of the breach",
    "To the Board within 72 hours (or longer if the Board allows): detailed facts, reasons, mitigation, findings about who caused it, steps to prevent recurrence, and a report on notices given to individuals"] },
  { title: "Retention and erasure for large platforms", points: [
    "E-commerce entities and social media intermediaries with at least 2 crore registered users in India, and online gaming intermediaries with at least 50 lakh, must erase personal data after three years of inactivity (subject to the Rules)",
    "The user must be informed at least 48 hours before erasure"] },
];

export const RIGHTS = [
  { title: "Right to notice", hook: "Know before you share.", points: [
    "A clear, stand-alone notice before or at the time consent is sought",
    "The notice itemises the personal data and the specific purpose",
    "It explains how to withdraw consent, exercise rights and complain to the Board",
    "Available in English or any language in the Eighth Schedule of the Constitution"],
    must: "Draft itemised, plain-language notices and offer language options." },
  { title: "Right to give and withdraw consent", hook: "As easy to leave as to join.", points: [
    "Consent must be free, specific, informed, unconditional and unambiguous, by clear affirmative action",
    "Consent can be withdrawn at any time, with the same ease as it was given",
    "After withdrawal, the business and its processors stop processing within a reasonable time, unless the law permits otherwise",
    "Consent can be managed through a registered Consent Manager"],
    must: "Build one-click withdrawal and stop downstream processing." },
  { title: "Right to access information", hook: "Know what they know.", points: [
    "A summary of the personal data being processed and the processing activities",
    "The identities of all other Data Fiduciaries and Data Processors the data was shared with, and what was shared",
    "Any other information prescribed"],
    must: "Keep a live inventory and sharing register so you can answer fast." },
  { title: "Right to correction, completion, updating and erasure", hook: "Fix it. Complete it. Erase it.", points: [
    "Correct inaccurate or misleading data",
    "Complete incomplete data and update data",
    "Erase data no longer needed for the purpose, unless retention is required by law"],
    must: "Verify identity, act on requests and confirm completion." },
  { title: "Right to grievance redressal", hook: "A real answer from a real person.", points: [
    "Raise a grievance with the Data Fiduciary or Consent Manager",
    "A response within the prescribed period (the Rules set an outer limit of 90 days)",
    "This channel must be used first, before approaching the Data Protection Board"],
    must: "Publish the grievance contact and track every complaint to closure." },
  { title: "Right to nominate", hook: "Someone to speak for you.", points: [
    "Nominate another person to exercise rights in case of death or incapacity"],
    must: "Provide a simple nomination facility." },
];
export const DUTIES = ["Comply with all applicable laws while exercising rights", "Do not impersonate another person", "Do not suppress material information when providing data for official documents", "Do not file false or frivolous grievances or complaints", "Provide only verifiably authentic information when seeking correction or erasure"];

// Seven rings of safeguards, innermost first.
export const SAFEGUARDS = [
  { name: "Secure the data itself", hook: "Unreadable to the wrong eyes.", rule: "Encryption, obfuscation, masking or virtual tokens mapped to personal data.",
    practice: ["Encryption at rest and in transit (databases, backups, laptops, APIs)", "Masking in non-production and reporting environments", "Tokenisation of identifiers such as Aadhaar, PAN and card data", "Key management with restricted access"] },
  { name: "Control access", hook: "The right access, for the right people, at the right time.", rule: "Measures to control access to the computer resources used to process personal data.",
    practice: ["Role-based access on a need-to-know basis", "Multi-factor authentication for systems holding personal data", "Privileged access management for administrators", "Joiner-mover-leaver process and periodic access reviews"] },
  { name: "Watch every access", hook: "Nothing moves unseen.", rule: "Visibility on access through logs, monitoring and review, to detect, investigate and prevent unauthorised access.",
    practice: ["Centralised logging of access to personal data", "Alerts for unusual access or bulk downloads", "Regular log review with documented findings"] },
  { name: "Stay resilient", hook: "Bend, don't break.", rule: "Reasonable measures for continued processing if confidentiality, integrity or availability is compromised, including backups.",
    practice: ["Regular, tested and protected backups", "Business continuity and disaster recovery plans", "Ransomware resilience and recovery drills"] },
  { name: "Keep the evidence", hook: "Memory that lasts a year.", rule: "Retain logs and personal data needed to investigate unauthorised access for at least one year, unless another law requires otherwise.",
    practice: ["Log retention policy of at least 12 months", "Tamper-protected storage for logs", "Alignment with CERT-In's 180-day log rule where it applies"] },
  { name: "Bind your partners", hook: "Your standards, extended to every vendor.", rule: "Appropriate provisions in contracts with Data Processors to take reasonable security safeguards.",
    practice: ["Data processing agreements with security, breach notice and audit clauses", "Vendor due diligence before onboarding", "Return or deletion of data at contract end"] },
  { name: "Make it work in practice", hook: "Controls that live, not lie on paper.", rule: "Technical and organisational measures to ensure the safeguards are effectively observed.",
    practice: ["Information security and privacy policies, approved and communicated", "Staff training and awareness", "Periodic testing, internal audits and remediation tracking"] },
];

export const POLICIES = ["Privacy Policy", "Privacy Notice(s)", "Consent Management Policy", "Cookie Policy", "Data Retention & Erasure Policy", "Data Subject Rights Procedure", "Grievance Redressal Policy", "Breach Response Plan", "Information Security Policy", "Access Control Policy", "Vendor & Processor Management Policy", "Children's Data Policy", "Cross-border Transfer Policy", "Employee Data Policy", "AI & Automated Processing Policy"];

export const GLOBAL_LAWS = [
  ["EU & UK", "GDPR and UK GDPR: fines up to €20 million or 4% of global turnover, and breach notice to the authority within 72 hours."],
  ["United States", "State laws such as California's CCPA/CPRA, plus sector laws such as HIPAA for health data."],
  ["Middle East", "UAE PDPL and Saudi Arabia's PDPL."],
  ["Asia-Pacific", "Singapore's PDPA and other national privacy laws."],
  ["AI rules", "The EU AI Act, phased in from 2025."],
];
export const CYBER_RULES = [
  ["CERT-In Directions (2022)", "Report specified cyber incidents within 6 hours, and keep ICT logs for 180 days in India."],
  ["RBI", "IT governance, risk, controls and assurance directions for regulated entities."],
  ["SEBI", "The Cybersecurity and Cyber Resilience Framework (CSCRF) for regulated entities."],
  ["IRDAI", "Information and cyber security guidelines for insurers."],
  ["IT Act, 2000", "The broader legal base for cyber offences and intermediaries."],
];
