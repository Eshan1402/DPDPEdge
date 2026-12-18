import { ArrowRight, Check } from "@phosphor-icons/react";
import { PARTNER_TYPES, PARTNER_GETS, PARTNER_STEPS } from "../data/more.js";
import { PROFESSIONS, INTERESTS } from "../data/options.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { sendEnquiry } from "../lib/api.js";
import Button from "../components/ui/Button.jsx";
import Copy from "../components/ui/Copy.jsx";
import Icon from "../components/ui/Icon.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import SectionHead from "../components/ui/SectionHead.jsx";
import { useForm, Field, Check as CheckBox, ConsentText, Honeypot, FormFailure, FormSuccess, EMAIL } from "../components/forms/fields.jsx";

const EMPTY = { name: "", email: "", firm: "", profession: "", city: "", clients: "", areas: [], message: "", consent: false, website: "" };

function PartnerForm() {
  const f = useForm(EMPTY);
  const toggleArea = a => f.set("areas")(f.values.areas.includes(a) ? f.values.areas.filter(x => x !== a) : [...f.values.areas, a]);
  const validate = v => {
    const e = {};
    if (!v.name.trim()) e.name = "Please enter your name.";
    if (!EMAIL.test(v.email.trim())) e.email = "Please enter a valid work email address.";
    if (!v.firm.trim()) e.firm = "Please enter your firm's name.";
    if (!v.profession) e.profession = "Please choose your profession.";
    if (!v.city.trim()) e.city = "Please enter your city.";
    if (!v.consent) e.consent = "Please tick the box so we can respond.";
    return e;
  };
  const send = v => sendEnquiry({ kind: "partner", name: v.name, email: v.email, message: v.message, consent: v.consent, website: v.website,
    partner: { firm: v.firm, profession: v.profession, city: v.city, clients: v.clients, areas: v.areas } });

  if (f.status === "sent") return <FormSuccess>Thank you for your interest. We will contact you within one working day to set up an introductory call.</FormSuccess>;
  return (
    <form className="form" onSubmit={e => f.submit(e, validate, send)} noValidate>
      <Field id="name" label="Name" required error={f.errors.name}><input value={f.values.name} onChange={f.set("name")} autoComplete="name" maxLength={120} {...f.aria("name")} /></Field>
      <Field id="email" label="Work email" required error={f.errors.email}><input type="email" value={f.values.email} onChange={f.set("email")} autoComplete="email" maxLength={254} {...f.aria("email")} /></Field>
      <Field id="firm" label="Firm" required error={f.errors.firm}><input value={f.values.firm} onChange={f.set("firm")} autoComplete="organization" maxLength={160} {...f.aria("firm")} /></Field>
      <Field id="profession" label="Profession" required error={f.errors.profession}>
        <select value={f.values.profession} onChange={f.set("profession")} {...f.aria("profession")}>
          <option value="">Choose one</option>
          {PROFESSIONS.map(p => <option key={p}>{p}</option>)}
        </select>
      </Field>
      <Field id="city" label="City" required error={f.errors.city}><input value={f.values.city} onChange={f.set("city")} autoComplete="address-level2" maxLength={80} {...f.aria("city")} /></Field>
      <Field id="clients" label="Number of clients"><input inputMode="numeric" value={f.values.clients} onChange={f.set("clients")} maxLength={40} {...f.aria("clients")} /></Field>
      <fieldset className="field field--full">
        <legend>Areas of interest</legend>
        <div className="chip-select">
          {INTERESTS.filter(i => i !== "Partnership").map(a => (
            <label key={a} className={`chip-option${f.values.areas.includes(a) ? " is-on" : ""}`}>
              <input type="checkbox" checked={f.values.areas.includes(a)} onChange={() => toggleArea(a)} /><span>{a}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <Field id="message" label="Message" full error={f.errors.message}><textarea rows={4} value={f.values.message} onChange={f.set("message")} maxLength={2000} {...f.aria("message")} /></Field>
      <Honeypot value={f.values.website} onChange={f.set("website")} />
      <CheckBox id="consent" checked={f.values.consent} onChange={f.set("consent")} error={f.errors.consent} aria={f.aria("consent")}>
        <ConsentText purpose="respond to my partnership enquiry" />
      </CheckBox>
      <Button type="submit" className="field--full" disabled={f.status === "sending"} icon={ArrowRight}>{f.status === "sending" ? "Sending..." : "Become a Partner"}</Button>
      <FormFailure status={f.status} failure={f.failure} />
    </form>
  );
}

export default function Partner() {
  usePageMeta("DPDP Partner Programme for CA, CS & Law Firms", "Deliver DPDP compliance to your clients with DPDP Edge's methodology and expert team.", true);
  return (
    <main id="main">
      <PageHero title="Offer DPDP compliance to your clients, with an expert team behind you"
        lead="Every business your firm serves now needs DPDP compliance. The DPDP Edge Partner Programme lets CA, CS, legal and IT firms deliver it confidently, without building a specialist team from scratch.">
        <Button href="#apply" icon={ArrowRight}>Become a Partner</Button>
      </PageHero>

      <section className="section">
        <div className="wrap split">
          <div>
            <SectionHead title="Built for the firms clients already trust" />
            <Reveal as="ul" className="tags tags--lg">{PARTNER_TYPES.map(t => <li key={t}>{t}</li>)}</Reveal>
          </div>
          <div>
            <Reveal as="h3" className="h3">What partners get</Reveal>
            <Reveal as="ul" className="ticks ticks--lg" i={1}>
              {PARTNER_GETS.map(g => <li key={g}><Icon icon={Check} weight="bold" /><span><Copy>{g}</Copy></span></li>)}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="wrap">
          <SectionHead title="Five steps to your first joint engagement" />
          <ol className="steps-row">
            {PARTNER_STEPS.map((s, i) => <Reveal as="li" key={s} i={i}><span aria-hidden="true">{i + 1}</span>{s}</Reveal>)}
          </ol>
        </div>
      </section>

      <section className="section" id="apply">
        <div className="wrap split">
          <SectionHead title="Tell us about your firm" lead="We will set up an introductory call to see how we can work together." />
          <Reveal className="card form-card"><PartnerForm /></Reveal>
        </div>
      </section>
    </main>
  );
}
