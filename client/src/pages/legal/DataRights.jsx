import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle } from "@phosphor-icons/react";
import { RIGHTS_TYPES } from "../../data/options.js";
import { company } from "../../data/company.js";
import { usePageMeta } from "../../hooks/usePageMeta.js";
import { sendRightsRequest } from "../../lib/api.js";
import Button from "../../components/ui/Button.jsx";
import Icon from "../../components/ui/Icon.jsx";
import PageHero from "../../components/ui/PageHero.jsx";
import Fill from "../../components/legal/Fill.jsx";
import { useForm, Field, Honeypot, FormFailure, EMAIL } from "../../components/forms/fields.jsx";

export default function DataRights() {
  usePageMeta("Data Rights Request", "Ask DPDP Edge to share, correct or erase your personal data, nominate someone, withdraw consent or raise a grievance.");
  const f = useForm({ name: "", email: "", type: "", details: "", website: "" });
  const [reference, setReference] = useState("");
  const validate = v => {
    const e = {};
    if (!v.name.trim()) e.name = "Please enter your name.";
    if (!EMAIL.test(v.email.trim())) e.email = "Please enter the email address you used with us.";
    if (!v.type) e.type = "Please choose the type of request.";
    if (!v.details.trim()) e.details = "Please describe your request.";
    return e;
  };
  const onSubmit = async e => {
    const res = await f.submit(e, validate, sendRightsRequest);
    if (res?.reference) setReference(res.reference);
  };

  return (
    <main id="main">
      <PageHero title="Data Rights Request"
        lead="Ask us to share, correct or erase the personal data we hold about you, nominate someone, withdraw consent, or raise a grievance. You will get a reference number straight away." />
      <section className="section section--tight">
        <div className="wrap contact">
          <div className="card form-card">
            {f.status === "sent" ? (
              <div className="reference" role="status">
                <Icon icon={CheckCircle} className="card__icon" />
                <h2 className="h3">Request received</h2>
                <p>Your reference number is</p>
                <p className="reference__code">{reference}</p>
                <p>Please keep it for your records. We acknowledge requests within 2 working days and may ask you to confirm your identity before acting on them.</p>
              </div>
            ) : (
              <form className="form" onSubmit={onSubmit} noValidate>
                <Field id="name" label="Full name" required error={f.errors.name}><input value={f.values.name} onChange={f.set("name")} autoComplete="name" maxLength={120} {...f.aria("name")} /></Field>
                <Field id="email" label="Email address" required error={f.errors.email} help="The address you used when you contacted us."><input type="email" value={f.values.email} onChange={f.set("email")} autoComplete="email" maxLength={254} {...f.aria("email")} /></Field>
                <Field id="type" label="Type of request" required error={f.errors.type} full>
                  <select value={f.values.type} onChange={f.set("type")} {...f.aria("type")}>
                    <option value="">Choose one</option>
                    {RIGHTS_TYPES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </Field>
                <Field id="details" label="Details of your request" required error={f.errors.details} full help="For a nomination, include the nominee's name and contact details.">
                  <textarea rows={5} value={f.values.details} onChange={f.set("details")} maxLength={3000} {...f.aria("details")} />
                </Field>
                <Honeypot value={f.values.website} onChange={f.set("website")} />
                <p className="field--full form__notice">We use these details only to handle your request and keep a record that we did, for 3 years. See our <Link to="/privacy">Privacy Notice</Link>.</p>
                <Button type="submit" className="field--full" disabled={f.status === "sending"} icon={ArrowRight}>{f.status === "sending" ? "Sending..." : "Submit request"}</Button>
                <FormFailure status={f.status} failure={f.failure} />
              </form>
            )}
          </div>
          <aside className="contact__side">
            <div className="card">
              <h2 className="h3">Prefer email?</h2>
              <p>Write to <a href={`mailto:${company.privacyEmail}`}>{company.privacyEmail}</a> with the type of request in the subject line.</p>
            </div>
            <div className="card">
              <h2 className="h3">Not satisfied?</h2>
              <p>After using our grievance process, you can complain to the Data Protection Board of India. We respond within <Fill k="grievanceDays" /> days at most.</p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
