import { ArrowUpRight } from "lucide-react";
import "./Process.css";

const processSteps = [
  {
    number: "01",
    title: "DISCOVER",
    description:
      "We understand your business, goals, users and the problem we need to solve.",
  },
  {
    number: "02",
    title: "STRATEGY",
    description:
      "We define the right digital strategy, technology and experience for your project.",
  },
  {
    number: "03",
    title: "DESIGN",
    description:
      "We transform ideas into clean, intuitive and engaging digital experiences.",
  },
  {
    number: "04",
    title: "DEVELOP",
    description:
      "Our team turns the approved design into a fast, responsive and reliable product.",
  },
  {
    number: "05",
    title: "DELIVER",
    description:
      "We test, refine and launch the final product while keeping quality at the centre.",
  },
];

function Process() {
  return (
    <section className="process-section" id="process">
      <div className="process-container">
        {/* HEADER */}

        <div className="process-header">
          <div className="process-label">OUR APPROACH</div>

          <h2 className="process-title">
            From idea
            <br />
            <span>to impact.</span>
          </h2>

          <p className="process-description">
            A simple, transparent process designed to turn ambitious ideas into
            meaningful digital products.
          </p>
        </div>

        {/* PROCESS LIST */}

        <div className="process-list">
          {processSteps.map((step) => (
            <div className="process-card" key={step.number}>
              <div className="process-number">{step.number}</div>

              <div className="process-content">
                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </div>

              <div className="process-arrow">
                <ArrowUpRight size={20} />
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM CTA */}

        <div className="process-cta">
          <div>
            <span>READY TO BUILD?</span>

            <h3>
              Let's create something
              <br />
              valuable together.
            </h3>
          </div>

          <a href="#contact">
            GET STARTED
            <span>
              <ArrowUpRight size={17} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Process;
