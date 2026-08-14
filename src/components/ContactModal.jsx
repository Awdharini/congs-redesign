import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";

import "./ContactModal.css";

function ContactModal({ isOpen, onClose }) {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    about_project: "",
    math_answer: "",
  });

  const [errors, setErrors] = useState({});

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [submitted, setSubmitted] = useState(false);

  const [math, setMath] = useState({
    first: 0,
    second: 0,
  });

  // Generate verification question
  const generateMath = () => {
    const first = Math.floor(Math.random() * 10) + 1;

    const second = Math.floor(Math.random() * 10) + 1;

    setMath({
      first,
      second,
    });

    setForm((previous) => ({
      ...previous,
      math_answer: "",
    }));
  };

  // Generate question when modal opens
  useEffect(() => {
    if (isOpen) {
      generateMath();

      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close with Escape
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape" && isOpen) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const validate = () => {
    const newErrors = {};

    const name = form.full_name.trim();

    const email = form.email.trim();

    const phone = form.phone.trim();

    const project = form.about_project.trim();

    if (!name) {
      newErrors.full_name = "Name is required";
    } else if (!/^[a-zA-Z\s]{3,60}$/.test(name)) {
      newErrors.full_name = "Enter a valid name";
    }

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!phone) {
      newErrors.phone = "Phone number is required";
    } else if (phone.replace(/\D/g, "").length < 7) {
      newErrors.phone = "Enter a valid phone number";
    }

    if (!project) {
      newErrors.about_project = "Project description is required";
    } else if (project.length < 10) {
      newErrors.about_project = "Please enter at least 10 characters";
    } else if (project.length > 1000) {
      newErrors.about_project = "Maximum 1000 characters";
    }

    const expected = math.first + math.second;

    if (Number(form.math_answer) !== expected) {
      newErrors.math_answer = "Incorrect answer";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      /*
       * Temporary frontend submission.
       *
       * We will replace this with:
       *
       * /api/contact
       *
       * when we connect the Vercel backend.
       */

      await new Promise((resolve) => setTimeout(resolve, 1200));

      console.log("TCONGS Lead:", {
        ...form,
        page: window.location.pathname,
        source: "homepage",
      });

      setSubmitted(true);
    } catch (error) {
      setErrors({
        form: "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetModal = () => {
    setSubmitted(false);

    setForm({
      full_name: "",
      email: "",
      phone: "",
      about_project: "",
      math_answer: "",
    });

    setErrors({});

    generateMath();
  };

  const handleClose = () => {
    if (isSubmitting) {
      return;
    }

    resetModal();

    onClose();
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="contact-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div
        className="contact-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
      >
        <button
          type="button"
          className="contact-modal-close"
          onClick={handleClose}
          aria-label="Close contact form"
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <>
            <div className="contact-modal-header">
              <span className="section-label">START A PROJECT</span>

              <h2 id="contact-modal-title">Let's talk.</h2>

              <p>
                Tell us a little about your project and we'll get back to you.
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              {errors.form && <div className="form-error">{errors.form}</div>}

              <div className="form-field">
                <label htmlFor="full_name">Full Name</label>

                <input
                  id="full_name"
                  name="full_name"
                  type="text"
                  placeholder="Your full name"
                  value={form.full_name}
                  onChange={handleChange}
                  autoComplete="name"
                />

                {errors.full_name && (
                  <span className="field-error">{errors.full_name}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="email">Email Address</label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                />

                {errors.email && (
                  <span className="field-error">{errors.email}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="phone">Phone Number</label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                />

                {errors.phone && (
                  <span className="field-error">{errors.phone}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="about_project">About Your Project</label>

                <textarea
                  id="about_project"
                  name="about_project"
                  rows="5"
                  maxLength="1000"
                  placeholder="Tell us about your idea, goals or requirements..."
                  value={form.about_project}
                  onChange={handleChange}
                />

                <div className="character-count">
                  {form.about_project.length}/1000
                </div>

                {errors.about_project && (
                  <span className="field-error">{errors.about_project}</span>
                )}
              </div>

              <div className="verification">
                <label htmlFor="math_answer">Human Verification</label>

                <div className="verification-row">
                  <span className="math-question">
                    {math.first} + {math.second} =
                  </span>

                  <input
                    id="math_answer"
                    name="math_answer"
                    type="number"
                    value={form.math_answer}
                    onChange={handleChange}
                    placeholder="?"
                  />
                </div>

                {errors.math_answer && (
                  <span className="field-error">{errors.math_answer}</span>
                )}
              </div>

              <button
                type="submit"
                className="contact-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Submit Inquiry"}

                {!isSubmitting && <ArrowUpRight size={18} />}
              </button>
            </form>
          </>
        ) : (
          <div className="contact-success">
            <div className="success-icon">
              <CheckCircle2 size={30} />
            </div>

            <span className="section-label">THANK YOU</span>

            <h2>
              We've received
              <br />
              your enquiry.
            </h2>

            <p>
              Thank you for reaching out to TCONGS. Our team will review your
              requirements and get back to you soon.
            </p>

            <div className="success-actions">
              <a href="#" className="success-primary">
                Schedule a Call
                <ArrowUpRight size={17} />
              </a>

              <a href="#" className="success-secondary">
                Connect on WhatsApp
              </a>
            </div>

            <button className="success-close" onClick={handleClose}>
              Back to website
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ContactModal;
