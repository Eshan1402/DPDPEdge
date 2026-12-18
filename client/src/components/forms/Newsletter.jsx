import { ArrowRight } from "@phosphor-icons/react";
import { sendEnquiry } from "../../lib/api.js";
import Button from "../ui/Button.jsx";
import { useForm, Field, Check, ConsentText, Honeypot, FormFailure, FormSuccess, EMAIL } from "./fields.jsx";

// "The Edge Brief": name, work email and an unticked consent box. Kept until the person unsubscribes.
export default function Newsletter() {
  const f = useForm({ name: "", email: "", consent: false, website: "" });
  const validate = v => {
    const e = {};
    if (!v.name.trim()) e.name = "Please enter your name.";
    if (!EMAIL.test(v.email.trim())) e.email = "Please enter a valid work email address.";
    if (!v.consent) e.consent = "Please tick the box to subscribe.";
    return e;
  };
  if (f.status === "sent") return <FormSuccess>You're subscribed. The next Edge Brief will reach your inbox. You can unsubscribe from any email.</FormSuccess>;
  return (
    <form className="form" onSubmit={e => f.submit(e, validate, v => sendEnquiry({ ...v, kind: "newsletter" }))} noValidate>
      <Field id="name" label="Name" required error={f.errors.name}><input value={f.values.name} onChange={f.set("name")} autoComplete="name" maxLength={120} {...f.aria("name")} /></Field>
      <Field id="email" label="Work email" required error={f.errors.email}><input type="email" value={f.values.email} onChange={f.set("email")} autoComplete="email" maxLength={254} {...f.aria("email")} /></Field>
      <Honeypot value={f.values.website} onChange={f.set("website")} />
      <Check id="consent" checked={f.values.consent} onChange={f.set("consent")} error={f.errors.consent} aria={f.aria("consent")}>
        <ConsentText purpose="send me the Edge Brief newsletter by email" />
      </Check>
      <Button type="submit" className="field--full" disabled={f.status === "sending"} icon={ArrowRight}>{f.status === "sending" ? "Subscribing..." : "Subscribe"}</Button>
      <FormFailure status={f.status} failure={f.failure} />
    </form>
  );
}
