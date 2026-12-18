export const NOTICE_VERSION = "3.0";

// Option lists are shared with the client (client/src/data/options.js keeps the same values).
export const ORG_SIZES = ["1-50", "51-500", "500+"];
export const INTERESTS = ["DPDP", "Global Privacy", "GRC", "Cyber Security", "AI Governance", "Audit", "Managed Office", "Training", "Partnership", "Other"];
export const PROFESSIONS = ["Chartered Accountant firm", "Company Secretary firm", "Law firm", "IT / cyber security company", "Management consultant", "Industry association", "Other"];
export const READINESS_BANDS = ["Switched off", "Flickering", "Warming up", "Switched on"];
export const READINESS_MAX = 24;
const READINESS_QUESTIONS = 12;
export const RIGHTS_TYPES = ["Access to information", "Correction or update", "Erasure", "Nomination", "Withdraw consent", "Grievance"];
export const KINDS = ["contact", "readiness", "partner", "newsletter"];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[+\d][\d\s-]{6,18}$/;
const str = v => (typeof v === "string" ? v.trim() : "");
const oneOf = (v, list) => list.includes(v);

function base(body, errors) {
  const name = str(body.name), email = str(body.email).toLowerCase();
  if (!name || name.length > 120) errors.name = "Please enter your name.";
  if (!EMAIL.test(email) || email.length > 254) errors.email = "Please enter a valid work email address.";
  return { name, email };
}

// Returns { data } when valid, { errors: { field: message } } otherwise. Only whitelisted fields survive.
export function validateEnquiry(body = {}) {
  const errors = {};
  const kind = str(body.kind) || "contact";
  if (!oneOf(kind, KINDS)) return { errors: { kind: "Unknown form." } };
  const data = { kind, ...base(body, errors) };

  if (kind === "contact") {
    Object.assign(data, {
      phone: str(body.phone), organisation: str(body.organisation), size: str(body.size), country: str(body.country).slice(0, 60),
      sector: str(body.sector).slice(0, 80), interest: str(body.interest), message: str(body.message),
      marketingOptIn: body.marketingOptIn === true,
    });
    if (data.phone && !PHONE.test(data.phone)) errors.phone = "Please enter a valid phone number, or leave it blank.";
    if (!data.organisation || data.organisation.length > 160) errors.organisation = "Please enter your organisation.";
    if (data.size && !oneOf(data.size, ORG_SIZES)) errors.size = "Please choose an organisation size.";
    if (!oneOf(data.interest, INTERESTS)) errors.interest = "Please choose what you are interested in.";
    if (!data.message || data.message.length > 2000) errors.message = "Please tell us briefly how we can help (up to 2000 characters).";
  }

  if (kind === "readiness") {
    const r = body.readiness || {};
    data.organisation = str(body.organisation);
    data.readiness = { score: r.score, band: str(r.band), gaps: Array.isArray(r.gaps) ? r.gaps : [] };
    if (!data.organisation || data.organisation.length > 160) errors.organisation = "Please enter your company.";
    const okScore = Number.isInteger(r.score) && r.score >= 0 && r.score <= READINESS_MAX;
    const okGaps = data.readiness.gaps.length <= 3 && data.readiness.gaps.every(g => Number.isInteger(g) && g >= 0 && g < READINESS_QUESTIONS);
    if (!okScore || !oneOf(data.readiness.band, READINESS_BANDS) || !okGaps) errors.readiness = "Your results could not be read. Please retake the check.";
  }

  if (kind === "partner") {
    const p = body.partner || {};
    data.message = str(body.message);
    data.partner = {
      firm: str(p.firm), profession: str(p.profession), city: str(p.city), clients: str(p.clients).slice(0, 40),
      areas: Array.isArray(p.areas) ? p.areas.filter(a => oneOf(a, INTERESTS)) : [],
    };
    if (!data.partner.firm || data.partner.firm.length > 160) errors.firm = "Please enter your firm's name.";
    if (!oneOf(data.partner.profession, PROFESSIONS)) errors.profession = "Please choose your profession.";
    if (!data.partner.city || data.partner.city.length > 80) errors.city = "Please enter your city.";
    if (data.message.length > 2000) errors.message = "Please keep your message under 2000 characters.";
  }

  if (body.consent !== true) errors.consent = "Please tick the box so we can respond.";
  return Object.keys(errors).length ? { errors } : { data };
}

// Data Principal rights requests: no consent box, the legal basis is our duty under the Act.
export function validateRightsRequest(body = {}) {
  const errors = {};
  const data = { ...base(body, errors), type: str(body.type), details: str(body.details) };
  if (!oneOf(data.type, RIGHTS_TYPES)) errors.type = "Please choose the type of request.";
  if (!data.details || data.details.length > 3000) errors.details = "Please describe your request (up to 3000 characters).";
  return Object.keys(errors).length ? { errors } : { data };
}
