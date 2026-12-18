// POST JSON. Resolves { ok, ...body } or { errors } (field messages) or { error } (general message).
async function post(url, payload) {
  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const body = await res.json().catch(() => ({}));
    if (res.ok) return { ok: true, ...body };
    if (body.errors) return { errors: body.errors };
    return { error: body.error || "We could not send this. Please email info@fbglobal.in." };
  } catch {
    return { error: "You appear to be offline. Please try again, or email info@fbglobal.in." };
  }
}

export const sendEnquiry = payload => post("/api/enquiries", payload);
export const sendRightsRequest = payload => post("/api/rights-requests", payload);
