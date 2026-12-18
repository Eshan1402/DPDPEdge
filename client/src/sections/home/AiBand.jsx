import { ArrowRight } from "@phosphor-icons/react";
import Button from "../../components/ui/Button.jsx";
import Reveal from "../../components/ui/Reveal.jsx";

export default function AiBand() {
  return (
    <section className="ai-band">
      <div className="wrap ai-band__inner">
        <Reveal as="p" className="ai-band__big">AI may make the decision. <em>You still own the answer.</em></Reveal>
        <Reveal className="ai-band__side" i={1}>
          <p>Algorithms now approve loans, screen candidates and personalise offers. Regulators expect you to explain what data trained them, why and with what safeguards. We help you build that answer before anyone asks.</p>
          <Button to="/services#ai" variant="outline" icon={ArrowRight}>Make your AI accountable</Button>
        </Reveal>
      </div>
    </section>
  );
}
