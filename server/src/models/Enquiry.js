import mongoose from "mongoose";
import { KINDS, READINESS_BANDS } from "../validation/enquiry.js";

// Retention promised in the Privacy Notice: enquiries are deleted 12 months after receipt.
const RETENTION_DAYS = 365;

const enquirySchema = new mongoose.Schema(
  {
    kind: { type: String, enum: KINDS, required: true },
    name: { type: String, required: true, maxlength: 120 },
    email: { type: String, required: true, maxlength: 254 },
    phone: String,
    organisation: String,
    size: String,
    country: String,
    sector: String,
    interest: String,
    message: { type: String, maxlength: 2000 },
    marketingOptIn: { type: Boolean, default: false },
    readiness: { score: Number, band: { type: String, enum: READINESS_BANDS }, gaps: [Number] },
    partner: { firm: String, profession: String, city: String, clients: String, areas: [String] },
    consent: {
      given: { type: Boolean, required: true },
      noticeVersion: { type: String, required: true },
      at: { type: Date, required: true },
    },
    // MongoDB's TTL monitor deletes the document once this date passes
    expireAt: { type: Date, default: () => new Date(Date.now() + RETENTION_DAYS * 864e5), index: { expires: 0 } },
  },
  { timestamps: true },
);

export const Enquiry = mongoose.model("Enquiry", enquirySchema);
