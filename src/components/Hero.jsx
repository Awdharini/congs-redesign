import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useContact } from "../context/ContactContext";
import "./Hero.css";

function Hero() {
  const { openContact } = useContact();

  const scrollToWork = () => {
    const section = document.getElementById("work");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="hero-section" id="home">
      {/* Background effects */}
      <div className="hero-grid"></div>

      <div className="hero-glow hero-glow-green"></div>

      <div className="hero-glow hero-glow-purple"></div>

      <div className="hero-noise"></div>

      <div className="hero-container">
        {/* Top label */}

        <div className="hero-top">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot"></span>
            DIGITAL PRODUCT & TECHNOLOGY STUDIO
          </div>

          <span className="hero-year">2026</span>
        </div>

        {/* Main heading */}

        <div className="hero-main">
          <h1 className="hero-title">
            <span className="hero-title-line">We build</span>

            <span className="hero-title-line hero-title-indent">digital</span>

            <span className="hero-title-line">
              <span className="hero-gradient-text">experiences.</span>
            </span>
          </h1>

          {/* Right side visual */}

          <div className="hero-visual">
            <div className="hero-orbit orbit-one"></div>

            <div className="hero-orbit orbit-two"></div>

            <div className="hero-orbit orbit-three"></div>

            <div className="hero-core">
              <div className="hero-core-inner">
                <span>TC</span>
              </div>
            </div>

            <div className="hero-floating-card card-one">
              <span className="floating-number">01</span>

              <span>Strategy</span>
            </div>

            <div className="hero-floating-card card-two">
              <span className="floating-number">02</span>

              <span>Design</span>
            </div>

            <div className="hero-floating-card card-three">
              <span className="floating-number">03</span>

              <span>Technology</span>
            </div>
          </div>
        </div>

        {/* Bottom content */}

        <div className="hero-bottom">
          <div className="hero-description">
            <p>
              We combine strategy, design and technology to create digital
              products that help ambitious businesses move forward.
            </p>
          </div>

          <div className="hero-actions">
            <button className="hero-primary-button" onClick={openContact}>
              <span>Start a project</span>

              <span className="hero-button-icon">
                <ArrowUpRight size={18} />
              </span>
            </button>

            <button className="hero-secondary-button" onClick={scrollToWork}>
              <span className="hero-secondary-icon">
                <ArrowDown size={17} />
              </span>
              Explore our work
            </button>
          </div>

          <div className="hero-scroll">
            <span>SCROLL TO EXPLORE</span>

            <div className="hero-scroll-line"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
