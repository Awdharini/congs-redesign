import { ArrowUpRight, Plus } from "lucide-react";
import { useState } from "react";
import "./Services.css";

const services = [
  {
    number: "01",
    title: "Web & App Development",
    shortTitle: "Web & App Development",
    description:
      "High-performance websites and applications designed around your business goals, users and long-term growth.",
    tags: ["Websites", "Web Apps", "Mobile Apps"],
  },
  {
    number: "02",
    title: "UI / UX Design",
    shortTitle: "UI / UX Design",
    description:
      "Intuitive and engaging digital experiences that combine strong visual design with simple, meaningful user journeys.",
    tags: ["UX Research", "UI Design", "Prototyping"],
  },
  {
    number: "03",
    title: "Digital Transformation",
    shortTitle: "Digital Transformation",
    description:
      "Technology solutions that help businesses modernize their processes, improve efficiency and create better digital experiences.",
    tags: ["Strategy", "Automation", "Technology"],
  },
  {
    number: "04",
    title: "E-Commerce Solutions",
    shortTitle: "E-Commerce Solutions",
    description:
      "Scalable commerce experiences built to make shopping simpler, faster and more engaging across every device.",
    tags: ["Online Stores", "Payments", "Commerce"],
  },
];

function Services() {
  const [activeService, setActiveService] = useState(null);

  const toggleService = (index) => {
    setActiveService(activeService === index ? null : index);
  };

  return (
    <section className="services-section" id="services">
      <div className="services-container">
        {/* Header */}

        <div className="services-header">
          <div>
            <span className="services-eyebrow">WHAT WE DO</span>

            <h2 className="services-heading">
              Technology
              <br />
              with purpose.
            </h2>
          </div>

          <div className="services-intro">
            <span className="services-intro-number">04</span>

            <p>
              From strategy and design to development and digital
              transformation, we create experiences that solve real problems.
            </p>
          </div>
        </div>

        {/* Services list */}

        <div className="services-list">
          {services.map((service, index) => {
            const isActive = activeService === index;

            return (
              <article
                className={`service-item ${isActive ? "service-active" : ""}`}
                key={service.number}
              >
                <button
                  className="service-main"
                  onClick={() => toggleService(index)}
                  aria-expanded={isActive}
                >
                  <div className="service-number">{service.number}</div>

                  <div className="service-title-wrap">
                    <h3>{service.title}</h3>
                  </div>

                  <div className="service-arrow">
                    <ArrowUpRight size={21} />
                  </div>

                  <div className="service-mobile-plus">
                    <Plus
                      size={18}
                      className={isActive ? "plus-rotated" : ""}
                    />
                  </div>
                </button>

                {/* Expanded content */}

                <div
                  className={`service-details ${
                    isActive ? "service-details-open" : ""
                  }`}
                >
                  <div className="service-details-inner">
                    <p className="service-description">{service.description}</p>

                    <div className="service-tags">
                      {service.tags.map((tag) => (
                        <span className="service-tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}

        <div className="services-bottom">
          <span>HAVE A PROJECT IN MIND?</span>

          <span className="services-bottom-line"></span>

          <span>LET'S BUILD IT.</span>
        </div>
      </div>
    </section>
  );
}

export default Services;
