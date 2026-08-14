import { useState } from "react";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";

import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    project: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        project: "",
      });
    }, 3000);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        {/* =================================
            HEADER
        ================================= */}

        <div className="contact-header">
          <span className="contact-eyebrow">START A PROJECT</span>

          <h2 className="contact-heading">
            Have an idea?
            <br />
            <span>Let's talk.</span>
          </h2>

          <p className="contact-intro">
            Tell us a little about what you're building, and let's explore how
            we can turn your idea into a meaningful digital experience.
          </p>
        </div>

        {/* =================================
            CONTACT CONTENT
        ================================= */}

        <div className="contact-layout">
          {/* LEFT SIDE */}

          <div className="contact-details">
            <div className="contact-detail">
              <div className="contact-icon">
                <Mail size={17} />
              </div>

              <div>
                <span>EMAIL</span>

                <a href="mailto:info@tcongsinfotech.com">
                  info@tcongsinfotech.com
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <Phone size={17} />
              </div>

              <div>
                <span>PHONE</span>

                <a href="tel:+910000000000">+91 00000 00000</a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <MapPin size={17} />
              </div>

              <div>
                <span>LOCATION</span>

                <p>India</p>
              </div>
            </div>

            <div className="contact-note">
              <div className="contact-note-dot"></div>

              <p>
                Usually replies within
                <strong> 1–2 business days.</strong>
              </p>
            </div>
          </div>

          {/* RIGHT SIDE */}

          <div className="contact-form-wrapper">
            {submitted ? (
              <div className="contact-success">
                <div className="success-icon">✓</div>

                <h3>Thank you!</h3>

                <p>
                  Your request has been received. We'll get back to you soon.
                </p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                {/* NAME */}

                <div className="form-field">
                  <label htmlFor="fullName">FULL NAME</label>

                  <input
                    id="fullName"
                    type="text"
                    name="fullName"
                    placeholder="Your name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* EMAIL */}

                <div className="form-field">
                  <label htmlFor="email">EMAIL ADDRESS</label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* PHONE */}

                <div className="form-field">
                  <label htmlFor="phone">PHONE NUMBER</label>

                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    placeholder="+91"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                {/* PROJECT */}

                <div className="form-field">
                  <label htmlFor="project">ABOUT YOUR PROJECT</label>

                  <textarea
                    id="project"
                    name="project"
                    placeholder="Tell us about your project..."
                    rows="5"
                    value={formData.project}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* SUBMIT */}

                <button type="submit" className="contact-submit">
                  <span>SEND REQUEST</span>

                  <span className="submit-arrow">
                    <ArrowUpRight size={17} />
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
