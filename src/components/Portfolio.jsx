import { ArrowUpRight } from "lucide-react";
import "./Portfolio.css";

const projects = [
  {
    number: "01",
    title: "Digital Experience",
    category: "Web Design · Development",
    description:
      "A modern digital experience focused on clarity, performance and meaningful interactions.",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1400&q=85",
  },
  {
    number: "02",
    title: "Business Platform",
    category: "UI/UX · Web Application",
    description:
      "A scalable interface designed to simplify complex workflows and improve the user experience.",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1400&q=85",
  },
  {
    number: "03",
    title: "E-Commerce Experience",
    category: "Strategy · Design · Development",
    description:
      "A conversion-focused commerce experience designed for modern customers and growing brands.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85",
  },
  {
    number: "04",
    title: "Technology Product",
    category: "Product Design · Development",
    description:
      "A clean and intuitive product experience connecting technology, business goals and real users.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
  },
];

function Portfolio() {
  return (
    <section className="portfolio-section" id="work">
      <div className="portfolio-container">
        {/* Header */}

        <div className="portfolio-header">
          <div>
            <span className="portfolio-eyebrow">SELECTED WORK</span>

            <h2 className="portfolio-heading">
              A few things
              <br />
              we've built.
            </h2>
          </div>

          <div className="portfolio-header-side">
            <span className="portfolio-count">04 PROJECTS</span>

            <p>
              Digital products, experiences and technology solutions created to
              make an impact.
            </p>
          </div>
        </div>

        {/* Project grid */}

        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <article
              className={`portfolio-card ${
                index % 2 !== 0 ? "portfolio-card-offset" : ""
              }`}
              key={project.number}
            >
              {/* Image */}

              <div className="portfolio-image-wrap">
                <img
                  src={project.image}
                  alt={project.title}
                  className="portfolio-image"
                  loading="lazy"
                />

                <div className="portfolio-image-overlay"></div>

                <div className="portfolio-view">
                  <ArrowUpRight size={23} />
                </div>

                <span className="portfolio-project-number">
                  {project.number}
                </span>
              </div>

              {/* Content */}

              <div className="portfolio-content">
                <div className="portfolio-meta">
                  <span>{project.category}</span>
                </div>

                <div className="portfolio-title-row">
                  <h3>{project.title}</h3>

                  <span className="portfolio-small-arrow">
                    <ArrowUpRight size={16} />
                  </span>
                </div>

                <p>{project.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}

        <div className="portfolio-bottom">
          <span>WANT TO SEE MORE?</span>

          <div className="portfolio-bottom-line"></div>

          <button>
            VIEW OUR WORK
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
