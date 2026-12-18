import {
  ShieldCheck, GlobeHemisphereWest, Scales, LockKey, Brain, ClipboardText, Headset, ChalkboardTeacher,
} from "@phosphor-icons/react";

export const NAV = [
  { to: "/about", label: "Who We Are" },
  { to: "/services", label: "Services" },
  { to: "/privacy-path", label: "Privacy Path" },
  { to: "/law-hub", label: "Law Hub" },
  { to: "/academy", label: "Academy" },
  { to: "/insights", label: "Insights" },
  { to: "/contact", label: "Contact" },
];

// Book-a-call links carry a topic so the contact form arrives pre-filled.
export const HEALTH_CHECK = "/contact?interest=DPDP&topic=health-check";
export const CONSULT = "/contact";

export const HERO_LINES = ["Protect it.", "Govern it.", "Secure it.", "Prove it."];

// Verified figures only: replace the [placeholders] before launch.
// ISO dates drive the timeline's "now" position.
export const URGENCY = [
  { date: "2023-08-11", label: "11 Aug 2023", title: "DPDP Act receives assent" },
  { date: "2025-11-13", label: "13 Nov 2025", title: "DPDP Rules notified" },
  { date: "2026-11-13", label: "13 Nov 2026", title: "Consent Manager framework now live" },
  { date: "2027-05-13", label: "13 May 2027", title: "Core obligations take full effect", countdown: true },
];

// The Edge Trust Stack: id matches the pillar anchors on the Services page.
export const TRUST_STACK = [
  { id: "dpdp", icon: ShieldCheck, name: "DPDP Compliance", tone: "gold" },
  { id: "global", icon: GlobeHemisphereWest, name: "Global Privacy", tone: "gold" },
  { id: "grc", icon: Scales, name: "GRC", tone: "teal" },
  { id: "cyber", icon: LockKey, name: "Cyber Security", tone: "blue" },
  { id: "ai", icon: Brain, name: "AI Governance", tone: "gold" },
  { id: "audit", icon: ClipboardText, name: "Audit & Assurance", tone: "teal" },
  { id: "managed", icon: Headset, name: "Managed Office", tone: "amber" },
  { id: "academy", icon: ChalkboardTeacher, name: "Edge Academy", tone: "amber" },
];
export const STACK_LINE = "Privacy sets the promise. Governance builds the habit. Security makes it unbreakable.";

export const DAY_ACTS = [
  { act: "Act 1", title: "Collect", hook: "Every form is a doorway.",
    body: "Website, app, store counter, call centre, HR and partners: every one is a point where personal data enters your business.",
    sources: ["Website", "App", "Store counter", "Call centre", "HR", "Partners"] },
  { act: "Act 2", title: "Consent", hook: "Ask clearly. Record faithfully. Honour always.",
    body: "A clear notice appears, the toggle switches on, consent is logged as evidence, and withdrawal stays one tap away.",
    sources: ["Notice shown", "Consent given", "Consent logged", "Withdraw anytime"] },
  { act: "Act 3", title: "Safeguard", hook: "Rings of protection.",
    body: "Encryption, access control, logging, backups and vendor contracts light up around the data, layer upon layer.",
    sources: ["Encryption", "Access control", "Logging", "Backups", "Vendor contracts"] },
];

export const LIFECYCLE = [
  { name: "Collect", risk: "Collecting more than the purpose needs.", control: "An itemised notice and data minimisation at every entry point." },
  { name: "Store", risk: "Data spread across systems nobody tracks.", control: "A live inventory, encryption and need-to-know access." },
  { name: "Use", risk: "Using data beyond the purpose people agreed to.", control: "A purpose register checked before every new use." },
  { name: "Share", risk: "Vendors with weaker safeguards than yours.", control: "Processing contracts, due diligence and periodic vendor reviews." },
  { name: "Transfer", risk: "Sending data to a country the government restricts.", control: "Transfer mapping checked against government notifications." },
  { name: "Retain", risk: "Keeping data long after its purpose has ended.", control: "A retention schedule with owners and periodic reviews." },
  { name: "Erase", risk: "Copies left behind in backups and with vendors.", control: "Deletion logs and written confirmation from processors." },
];

export const WHY_US = [
  { title: "Law + governance + security, together", text: "No gaps between advisors." },
  { title: "Global view, local depth", text: "DPDP mastered, global laws mapped." },
  { title: "Outcome-first", text: "Every engagement ends in proof you can show." },
  { title: "Built for the AI era", text: "Beyond privacy, into accountability." },
];
