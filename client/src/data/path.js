// The Edge Privacy Path: 16 steps in 6 stages, each mapped to the DPDP Act and Rules.
// Section and Rule references come from the content brief; have the reviewing advocate confirm them.
export const STAGES = [
  { id: "illuminate", name: "Illuminate", plan: "Plan", hook: "You can't protect what you can't see." },
  { id: "architect", name: "Architect", plan: "Design", hook: "Privacy, built in from the blueprint." },
  { id: "activate", name: "Activate", plan: "Implement", hook: "Where design becomes daily reality." },
  { id: "validate", name: "Validate", plan: "Test", hook: "Trust, verified." },
  { id: "sustain", name: "Sustain", plan: "Comply", hook: "Privacy as a daily discipline." },
  { id: "prove", name: "Prove", plan: "Audit", hook: "Evidence that speaks for itself." },
];

export const STEPS = [
  { n: 1, stage: "illuminate", title: "Data Discovery", hook: "Shine a light on every byte.", objective: "Find every place personal data lives.",
    actions: ["Kick-off with leadership; appoint a privacy project owner", "Interview each function: sales, marketing, HR, finance, IT, customer service, operations", "Scan databases, cloud storage, SaaS apps, shared drives, email and endpoints", "Identify digitised paper records and offline-to-online flows", "Uncover shadow data: spreadsheets, duplicates, old exports and test copies", "List vendors and partners that hold your data"], who: "Functional heads, IT, privacy lead", deliverable: "Data Discovery Report" },
  { n: 2, stage: "illuminate", title: "Data Inventory & Classification", hook: "Know every record by name.", objective: "Catalogue what you hold and how sensitive it is.",
    actions: ["Record data categories: customers, employees, candidates, vendors, visitors, children", "Tag sensitivity: financial, health, biometric, identity numbers, location", "Flag children's data and data of persons with disabilities", "Assign a data owner and custodian for each category", "Note source, system, volume and storage location", "Set a process to keep the inventory current"], who: "Data owners, IT, privacy lead", deliverable: "Personal Data Inventory" },
  { n: 3, stage: "illuminate", title: "Data Flow Mapping", hook: "Follow the data, end to end.", objective: "Trace how data enters, moves and leaves.",
    actions: ["Map entry points: website, app, branch, call centre, HR, partners", "Trace internal flows between teams and systems", "Map sharing with processors and other fiduciaries", "Identify cross-border transfers and hosting locations", "Mark exit points: archive, return, deletion"], who: "IT, process owners, procurement", deliverable: "Visual Data Flow Maps" },
  { n: 4, stage: "illuminate", title: "Gap Assessment", hook: "Measure the distance to compliance.", objective: "Compare current practice with every obligation.",
    actions: ["Clause-by-clause review against the Act and Rules", "Overlay sector rules (RBI, SEBI, IRDAI, CERT-In) and GDPR where relevant", "Assess whether you may be a Significant Data Fiduciary", "Score each gap by impact and likelihood", "Build a prioritised roadmap with owners, timelines and budget", "Present findings to leadership for sign-off"], who: "Leadership, legal, compliance, IT", deliverable: "Gap Report & Remediation Roadmap" },
  { n: 5, stage: "architect", title: "Purpose Register & Lawful Basis", hook: "Every purpose, on the record.", objective: "Document why each processing activity exists.",
    actions: ["Define a specific purpose for every activity", "Assign a ground: consent or a legitimate use", "Remove processing with no valid purpose (minimisation)", "Record retention period and recipients for each purpose", "Maintain the register as a living document"], who: "Process owners, legal, privacy lead", deliverable: "Records of Processing & Purpose Register" },
  { n: 6, stage: "architect", title: "Privacy Impact Assessment", hook: "See the risk before it becomes real.", objective: "Assess high-risk processing before it goes live.",
    actions: ["Screen activities: large-scale, sensitive, children's data, profiling, AI, new technology", "Assess risks to individuals' rights and expectations", "Design controls to reduce each risk", "Record residual risk and leadership sign-off", "Repeat for every new product, app or vendor"], who: "Product, IT, legal, privacy lead", deliverable: "DPIA Reports" },
  { n: 7, stage: "architect", title: "Notice & Consent Architecture", hook: "Consent, crafted with clarity.", objective: "Design notices and consent people understand.",
    actions: ["Draft stand-alone, itemised, plain-language notices", "Offer notices in English and relevant Indian languages", "Design clear affirmative consent: no pre-ticked boxes, no bundling", "Build cookie banners and preference centres", "Make withdrawal as easy as giving consent", "Set up consent logs as evidence", "Plan verifiable parental consent for children; prepare for Consent Manager integration"], who: "Legal, marketing, product, IT", deliverable: "Notice Templates, Consent Journeys & Consent Logs" },
  { n: 8, stage: "activate", title: "Vendor & Third-Party Risk", hook: "Your standards, extended to every partner.", objective: "Make every processor protect your data as you would.",
    actions: ["Build a vendor inventory and tier by risk", "Run privacy and security due diligence", "Sign data processing agreements with security, breach, audit and deletion clauses", "Review high-risk vendors periodically", "Confirm return or deletion of data at exit"], who: "Procurement, legal, IT security", deliverable: "Vendor Risk Register & Signed DPAs" },
  { n: 9, stage: "activate", title: "Security Safeguards", hook: "Layer upon layer of protection.", objective: "Implement the safeguards the Rules require.",
    actions: ["Encryption, masking, obfuscation or tokenisation", "Role-based access control, MFA and privileged access management", "Logging, monitoring and periodic review", "Backups, continuity and recovery planning", "Log and data retention of at least one year for investigation", "Policies, training and periodic testing to keep controls effective"], who: "IT, security, privacy lead", deliverable: "Safeguards Implementation File" },
  { n: 10, stage: "activate", title: "Rights & Grievance Portal", hook: "Rights, delivered on demand.", objective: "Let people exercise rights easily, and respond reliably.",
    actions: ["One channel for access, correction, erasure, withdrawal and nomination", "Identity verification before acting", "Response timelines with reminders and escalation", "Publish DPO or contact person details", "Grievance redressal mechanism with closure tracking", "Full audit trail of every request"], who: "Customer service, HR, IT, privacy lead", deliverable: "Rights Workflow & Request Logs" },
  { n: 11, stage: "activate", title: "Breach Response Readiness", hook: "Calm and ready, even on the worst day.", objective: "Detect, contain and report a breach with speed and control.",
    actions: ["Incident response plan and decision tree", "Named response team and escalation matrix", "Notice templates for affected individuals and the Data Protection Board", "Detailed Board report within 72 hours", "Alignment with CERT-In 6-hour reporting where applicable", "Evidence preservation and post-incident review"], who: "IT security, legal, communications, leadership", deliverable: "Breach Response Plan & Playbook" },
  { n: 12, stage: "activate", title: "Retention & Erasure", hook: "Keep what matters. Release what doesn't.", objective: "Keep data only as long as needed, and prove it's gone.",
    actions: ["Retention schedule by data category and purpose", "Respect statutory retention under other laws", "Erase when consent is withdrawn or the purpose is served", "Make processors erase too", "48-hour pre-erasure notice where the Third Schedule applies", "Deletion logs as proof"], who: "Data owners, IT, legal", deliverable: "Retention Schedule & Deletion Logs" },
  { n: 13, stage: "validate", title: "Control Testing & Breach Drills", hook: "Pressure-test every promise.", objective: "Prove controls work before anyone else tests them.",
    actions: ["Test consent and cookie behaviour on websites and apps", "Mystery-shopper rights requests to check response times", "Tabletop breach simulation against the 72-hour clock", "Spot-checks on access, encryption and logs", "VAPT on systems holding personal data", "Fix and re-test"], who: "Privacy lead, IT security, internal audit", deliverable: "Test Report & Fix List" },
  { n: 14, stage: "sustain", title: "Training & Privacy Culture", hook: "From the boardroom to the front desk.", objective: "Make privacy a habit across every team.",
    actions: ["Board and leadership briefings on privacy and AI accountability", "Role-based workshops for HR, marketing, sales, IT and customer service", "A Privacy Champions network across teams", "Awareness campaigns and annual refreshers", "Training records as evidence"], who: "Leadership, HR, privacy lead", deliverable: "Training Records & Champions Network" },
  { n: 15, stage: "sustain", title: "Ongoing Governance & DPO Support", hook: "Always on, as you grow.", objective: "Keep the programme current as the business changes.",
    actions: ["Privacy governance structure and reporting to the board", "DPO appointment (mandatory for SDFs) or a published contact person", "Regulatory watch and update alerts", "Privacy KPIs and dashboards", "Periodic reviews when processes, products or vendors change"], who: "Leadership, DPO or privacy lead", deliverable: "Compliance Reports & Privacy Dashboard" },
  { n: 16, stage: "prove", title: "Independent Audit & Evidence Pack", hook: "Proof, ready on request.", objective: "Show that the programme works.",
    actions: ["Independent DPDP compliance audit (annual audit mandatory for SDFs)", "Vendor and processor audits", "ISO/IEC 27701 and 27001 readiness (certificates are issued by accredited bodies)", "A curated evidence pack for the Board, clients, investors and due diligence", "Management action plan and follow-up"], who: "Independent auditor, leadership, privacy lead", deliverable: "Audit Report & Evidence Pack" },
];

export const DURATIONS = [
  ["Discover & assess", "4 to 8 weeks", "Illuminate"],
  ["Design", "4 to 6 weeks", "Architect"],
  ["Implement", "8 to 16 weeks", "Activate"],
  ["Test & embed", "2 to 4 weeks", "Validate, Sustain"],
  ["Assure", "Ongoing / annual", "Prove"],
];
