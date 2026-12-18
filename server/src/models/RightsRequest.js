import mongoose from "mongoose";
import { randomBytes } from "node:crypto";
import { RIGHTS_TYPES } from "../validation/enquiry.js";

// Kept 3 years after receipt as the record that we handled the request (stated in the Privacy Notice).
const RETENTION_DAYS = 3 * 365;

// e.g. DR-20261116-7K3Q9A: date plus 6 random characters (no 0/O, 1/I/L), unguessable and easy to read out on a call
export const newReference = () =>
  `DR-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${[...randomBytes(6)].map(b => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[b % 31]).join("")}`;

const rightsSchema = new mongoose.Schema(
  {
    reference: { type: String, required: true, unique: true },
    type: { type: String, enum: RIGHTS_TYPES, required: true },
    name: { type: String, required: true, maxlength: 120 },
    email: { type: String, required: true, maxlength: 254 },
    details: { type: String, required: true, maxlength: 3000 },
    status: { type: String, enum: ["open", "closed"], default: "open" },
    expireAt: { type: Date, default: () => new Date(Date.now() + RETENTION_DAYS * 864e5), index: { expires: 0 } },
  },
  { timestamps: true },
);

export const RightsRequest = mongoose.model("RightsRequest", rightsSchema);
