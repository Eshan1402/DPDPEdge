import { Router } from "express";
import mongoose from "mongoose";
import rateLimit from "express-rate-limit";
import { Enquiry } from "../models/Enquiry.js";
import { RightsRequest, newReference } from "../models/RightsRequest.js";
import { validateEnquiry, validateRightsRequest, NOTICE_VERSION } from "../validation/enquiry.js";

const limiter = () => rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: "draft-8", legacyHeaders: false,
  message: { error: "Too many submissions from this connection. Please try again later or email us." } });

const dbDown = res => res.status(503).json({ error: "We could not save your request right now. Please email info@fbglobal.in." });

export const enquiries = Router();
enquiries.post("/", limiter(), async (req, res, next) => {
  // honeypot: real visitors never see or fill this field
  if (req.body?.website) return res.status(201).json({ ok: true });
  const { data, errors } = validateEnquiry(req.body);
  if (errors) return res.status(422).json({ errors });
  if (mongoose.connection.readyState !== 1) return dbDown(res);
  try {
    // Newsletter sign-ups last until the person unsubscribes, so they skip the 12-month auto-delete (TTL ignores null).
    const keep = data.kind === "newsletter" ? { expireAt: null } : {};
    await Enquiry.create({ ...data, ...keep, consent: { given: true, noticeVersion: NOTICE_VERSION, at: new Date() } });
    res.status(201).json({ ok: true });
  } catch (err) {
    next(err);
  }
});

export const rightsRequests = Router();
rightsRequests.post("/", limiter(), async (req, res, next) => {
  if (req.body?.website) return res.status(201).json({ ok: true, reference: newReference() });
  const { data, errors } = validateRightsRequest(req.body);
  if (errors) return res.status(422).json({ errors });
  if (mongoose.connection.readyState !== 1) return dbDown(res);
  try {
    const doc = await RightsRequest.create({ ...data, reference: newReference() });
    res.status(201).json({ ok: true, reference: doc.reference });
  } catch (err) {
    next(err);
  }
});
