import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, MapPin, Phone, WhatsappLogo, EnvelopeSimple, Clock, ArrowUpRight, ShieldCheck } from "@phosphor-icons/react";
import { ORG_SIZES, INTERESTS, SECTORS } from "../data/options.js";
import { QUICK_PATHS } from "../data/more.js";
import { company, OFFICES } from "../data/company.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { sendEnquiry } from "../lib/api.js";
import Button from "../components/ui/Button.jsx";
import Icon from "../components/ui/Icon.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import { useForm, Field, Check, Honeypot, FormFailure, FormSuccess, EMAIL } from "../components/forms/fields.jsx";

// Buttons around the site link here with ?topic=… so the message arrives half-written.
const TOPICS = {
  "health-check": "I'd like to book a Privacy & Cyber Health Check.",
  discovery: "I'd like to book a Data Discovery Assessment.",
  call: "I'd like a 30-minute call with an expert.",
  proposal: "I'd like a proposal. Our scope: ",
  policies: "I'd like our privacy policy suite drafted and implemented.",
};

function EnquiryForm({ interest, topic }) {
  const f = useForm({ name: "", email: "", phone: "", organisation: "", country: "India", size: "", sector: "", interest: INTERESTS.includes(interest) ? interest : "", message: TOPICS[topic] || "", consent: false, marketingOptIn: false, website: "" });
  const validate = v => {
    const e = {};
    if (!v.name.trim()) e.name = "Please enter your full name.";
    if (!EMAIL.test(v.email.trim())) e.email = "Please enter a valid work email address.";
    if (v.phone.trim() && !/^[+\d][\d\s-]{6,18}$/.test(v.phone.trim())) e.phone = "Please enter a valid phone number, or leave it blank.";
    if (!v.organisation.trim()) e.organisation = "Please enter your organisation.";
    if (!v.interest) e.interest = "Please choose what you are interested in.";
    if (!v.message.trim()) e.message = "Please tell us briefly how we can help.";
    if (!v.consent) e.consent = "Please tick the box so we can respond to your enquiry.";
    return e;
  };

  if (f.status === "sent") return <FormSuccess>Got it. Your request is switched on, and one of our experts will reach out within one business day.</FormSuccess>;
  return (
    <form className="form" id="enquiry" onSubmit={e => f.submit(e, validate, v => sendEnquiry({ ...v, kind: "contact" }))} noValidate>
      <Field id="name" label="Name" required error={f.errors.name}><input value={f.values.name} onChange={f.set("name")} autoComplete="name" maxLength={120} {...f.aria("name")} /></Field>
      <Field id="email" label="Work email" required error={f.errors.email}><input type="email" value={f.values.email} onChange={f.set("email")} autoComplete="email" maxLength={254} {...f.aria("email")} /></Field>
      <Field id="phone" label="Phone" error={f.errors.phone}><input type="tel" value={f.values.phone} onChange={f.set("phone")} autoComplete="tel" maxLength={20} {...f.aria("phone")} /></Field>
      <Field id="organisation" label="Organisation" required error={f.errors.organisation}><input value={f.values.organisation} onChange={f.set("organisation")} autoComplete="organization" maxLength={160} {...f.aria("organisation")} /></Field>
      <Field id="country" label="Country"><input value={f.values.country} onChange={f.set("country")} autoComplete="country-name" maxLength={60} {...f.aria("country")} /></Field>
      <Field id="sector" label="Sector">
        <select value={f.values.sector} onChange={f.set("sector")} {...f.aria("sector")}>
          <option value="">Choose one</option>
          {SECTORS.map(s => <option key={s}>{s}</option>)}
        </select>
      </Field>
      <Field id="interest" label="I'm interested in" required error={f.errors.interest}>
        <select value={f.values.interest} onChange={f.set("interest")} {...f.aria("interest")}>
          <option value="">Choose one</option>
          {INTERESTS.map(s => <option key={s}>{s}</option>)}
        </select>
      </Field>
      <Field id="size" label="Organisation size">
        <select value={f.values.size} onChange={f.set("size")} {...f.aria("size")}>
          <option value="">Choose one</option>
          {ORG_SIZES.map(s => <option key={s} value={s}>{s} people</option>)}
        </select>
      </Field>
      <Field id="message" label="Message" required error={f.errors.message} full help="Please don't include personal data of customers or employees in this form.">
        <textarea rows={5} value={f.values.message} onChange={f.set("message")} maxLength={2000} {...f.aria("message")} />
      </Field>
      <Honeypot value={f.values.website} onChange={f.set("website")} />
      <Check id="consent" checked={f.values.consent} onChange={f.set("consent")} error={f.errors.consent} aria={f.aria("consent")}>
        I agree that DPDP Edge may use these details only to respond to my enquiry. You won't share them or add me to marketing lists without my permission. See the <Link to="/privacy">Privacy Notice</Link>.
      </Check>
      <Check id="marketingOptIn" checked={f.values.marketingOptIn} onChange={f.set("marketingOptIn")} aria={f.aria("marketingOptIn")}>
        I'd also like to receive the Edge Brief newsletter. (Optional)
      </Check>
      <Button type="submit" className="field--full" disabled={f.status === "sending"} icon={ArrowRight}>{f.status === "sending" ? "Sending..." : "Send my enquiry"}</Button>
      <FormFailure status={f.status} failure={f.failure} />
    </form>
  );
}

export default function Contact() {
  usePageMeta("Contact DPDP Edge | Let's switch trust on", "Tell us where you are on the journey. A DPDP Edge expert responds within one business day.", true);
  const [params] = useSearchParams();
  const interest = params.get("interest") || "";
  const topic = params.get("topic") || "";
  const tel = company.phone.replaceAll(" ", "");

  return (
    <main id="main">
      <PageHero title="Let's switch trust on."
        lead="Tell us where you are on the journey. We'll show you the fastest way forward." />
      <section className="section section--tight">
        <div className="wrap">
          <div className="paths">
            {QUICK_PATHS.map((p, i) => (
              <Reveal key={p.title} className={`card path-card${p.urgent ? " path-card--urgent" : ""}`} i={i}>
                <Icon icon={p.icon} className="card__icon" />
                <h2 className="h3">{p.title}</h2>
                <p>{p.text}</p>
                {p.urgent
                  ? <a className="text-link" href={`tel:${tel}`}>Call {company.phone}</a>
                  : <Link className="text-link" to={`/contact?interest=DPDP&topic=${p.topic}#enquiry`}>Start here <ArrowRight aria-hidden="true" /></Link>}
              </Reveal>
            ))}
          </div>
          <div className="contact">
            <Reveal className="card form-card"><EnquiryForm key={`${interest}-${topic}`} interest={interest} topic={topic} /></Reveal>
            <aside className="contact__side">
              <Reveal as="address" className="card contact__details">
                <h2 className="h3">Reach us directly</h2>
                {OFFICES.map(o => (
                  <p key={o.label}><Icon icon={MapPin} /><span><strong className="contact__office">{o.label}</strong>{o.address}<a className="text-link" href={o.mapsUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps <ArrowUpRight aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a></span></p>
                ))}
                <p><Icon icon={Phone} /><a href={`tel:${tel}`}>{company.phone}</a></p>
                <p><Icon icon={WhatsappLogo} /><a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp us<span className="sr-only"> (opens in a new tab)</span></a></p>
                <p><Icon icon={EnvelopeSimple} /><a href={`mailto:${company.email}`}>{company.email}</a></p>
                <p><Icon icon={Clock} /><span>{company.hours}</span></p>
              </Reveal>
              <Reveal className="card" i={1}>
                <h2 className="h3"><Icon icon={ShieldCheck} /> Questions about your own data?</h2>
                <p>Contact our Privacy Officer at <a href={`mailto:${company.privacyEmail}`}>{company.privacyEmail}</a> to access, correct or erase your data, or to raise a grievance.</p>
                <Link className="text-link" to="/data-rights">Submit a data rights request <ArrowRight aria-hidden="true" /></Link>
              </Reveal>
              <Reveal as="blockquote" className="pull-quote" i={2}>Every strong privacy programme starts with one honest conversation.</Reveal>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
