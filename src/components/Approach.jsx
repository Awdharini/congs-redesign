import { ArrowUpRight } from "lucide-react";
import "./Approach.css";

function Approach() {
  const approaches = [
    {
      number: "01",
      title: "Strategy",
      description:
        "We start by understanding your business, your users and the problem we need to solve.",
    },
    {
      number: "02",
      title: "Technology",
      description:
        "We choose the right technology and build scalable digital solutions around your goals.",
    },
    {
      number: "03",
      title: "Design",
      description:
        "Every interaction is designed to be clear, intuitive and meaningful for your users.",
    },
    {
      number: "04",
      title: "Growth",
      description:
        "We create digital experiences that are built to evolve with your business.",
    },
  ];

  return (
    <section className="approach-section">
      <div className="container">
        <div className="approach-layout">
          <div className="approach-intro">
            <span className="section-label">WHY TCONGS</span>

            <h2>
              We don't just build
              <br />
              digital products.
              <br />
              <span>We build momentum.</span>
            </h2>

            <p>
              A successful digital product is more than beautiful screens and
              clean code. It needs to understand people, solve problems and
              create measurable value.
            </p>
          </div>

          <div className="approach-list">
            {approaches.map((item) => (
              <div className="approach-item" key={item.number}>
                <div className="approach-number">{item.number}</div>

                <div className="approach-content">
                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </div>

                <div className="approach-arrow">
                  <ArrowUpRight size={19} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Approach;
