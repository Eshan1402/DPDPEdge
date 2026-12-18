import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, WarningCircle } from "@phosphor-icons/react";
import Icon from "../ui/Icon.jsx";

// Shared form state: values, field errors, and submit status (idle | sending | sent | failed).
export function useForm(initial) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [failure, setFailure] = useState("");

  const set = key => e => {
    const v = e?.target ? (e.target.type === "checkbox" ? e.target.checked : e.target.value) : e;
    setValues(f => ({ ...f, [key]: v }));
    setErrors(er => ({ ...er, [key]: undefined }));
  };

  // validate() returns field errors; send() returns the api result.
  async function submit(e, validate, send) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { document.getElementById(`f-${first}`)?.focus(); return null; }
    setStatus("sending");
    const res = await send(values);
    if (res.ok) { setStatus("sent"); return res; }
    if (res.errors) setErrors(res.errors);
    setFailure(res.error || "Please check the highlighted fields.");
    setStatus("failed");
    return null;
  }

  const reset = () => { setValues(initial); setErrors({}); setStatus("idle"); };
  const aria = key => ({ id: `f-${key}`, "aria-invalid": errors[key] ? true : undefined, "aria-describedby": errors[key] ? `f-${key}-err` : undefined });
  return { values, errors, status, failure, set, submit, reset, aria };
}

export function Field({ id, label, required, error, full, help, children }) {
  return (
    <div className={`field${full ? " field--full" : ""}${error ? " is-invalid" : ""}`}>
      <label htmlFor={`f-${id}`}>{label}{required && <span className="req" aria-hidden="true"> *</span>}</label>
      {children}
      {help && <p className="field__help">{help}</p>}
      {error && <p className="field__err" id={`f-${id}-err`}>{error}</p>}
    </div>
  );
}

export function Check({ id, checked, onChange, error, children, aria }) {
  return (
    <div className={`field field--full consent${error ? " is-invalid" : ""}`}>
      <label className="consent__label">
        <input type="checkbox" checked={checked} onChange={onChange} {...aria} />
        <span>{children}</span>
      </label>
      {error && <p className="field__err" id={`f-${id}-err`}>{error}</p>}
    </div>
  );
}

export function ConsentText({ purpose }) {
  return <>I agree that DPDP Edge may use the details above to {purpose}, as described in the <Link to="/privacy">Privacy Notice</Link>. I can withdraw my consent at any time by writing to the privacy contact.</>;
}

// Bots fill every field; people never see this one.
export function Honeypot({ value, onChange }) {
  return <input type="text" name="website" value={value} onChange={onChange} tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr-only" />;
}

export function FormFailure({ status, failure }) {
  if (status !== "failed") return null;
  return <p className="form__error field--full" role="alert"><Icon icon={WarningCircle} /> {failure}</p>;
}

export function FormSuccess({ children }) {
  return <p className="form__ok" role="status"><Icon icon={CheckCircle} /> {children}</p>;
}

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
