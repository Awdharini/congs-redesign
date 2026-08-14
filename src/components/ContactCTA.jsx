import { ArrowUpRight, Mail } from "lucide-react";
import "./ContactCTA.css";
import { useContact } from "../context/ContactContext";

function ContactCTA() {
  const { openContact } = useContact();

  return (
    <section className="contact-cta" id="contact">
      <div className="contact-glow"></div>

      <div className="container">
        <div className="contact-cta-inner">
          <div className="contact-cta-label">
            <span className="contact-dot"></span>
            HAVE A PROJECT IN MIND?
          </div>

          <h2>
            Let's build something
            <br />
            <span>meaningful.</span>
          </h2>

          <p>
            Tell us about your idea, challenge or opportunity. Let's explore how
            we can turn it into a digital experience that creates real impact.
          </p>

          <div className="contact-actions">
            <button className="contact-primary" onClick={openContact}>
              Start a Conversation
              <ArrowUpRight size={19} />
            </button>

            <a href="mailto:hello@tcongsinfotech.com" className="contact-email">
              <Mail size={17} />
              hello@tcongsinfotech.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactCTA;
