import { ArrowUpRight, ArrowUp } from "lucide-react";

import "./Footer.css";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* =================================
            MAIN FOOTER
        ================================= */}

        <div className="footer-main">
          <div className="footer-brand">
            <a href="#" className="footer-logo">
              TCONGS
            </a>

            <h2>
              Technology that
              <br />
              <span>moves businesses forward.</span>
            </h2>

            <a href="#contact" className="footer-cta">
              START A PROJECT
              <span>
                <ArrowUpRight size={16} />
              </span>
            </a>
          </div>

          {/* =================================
              NAVIGATION
          ================================= */}

          <div className="footer-navigation">
            <div className="footer-column">
              <span className="footer-column-title">EXPLORE</span>

              <a href="#">Home</a>

              <a href="#services">Services</a>

              <a href="#work">Work</a>

              <a href="#process">Process</a>

              <a href="#contact">Contact</a>
            </div>

            <div className="footer-column">
              <span className="footer-column-title">SERVICES</span>

              <a href="#services">Web & App Development</a>

              <a href="#services">UI / UX Design</a>

              <a href="#services">Digital Transformation</a>

              <a href="#services">E-Commerce Solutions</a>
            </div>
          </div>
        </div>

        {/* =================================
            SOCIAL LINKS
        ================================= */}

        <div className="footer-social">
          <span className="footer-social-label">CONNECT</span>

          <div className="footer-social-links">
            <a href="#" target="_blank" rel="noreferrer">
              LinkedIn
              <ArrowUpRight size={14} />
            </a>

            <a href="#" target="_blank" rel="noreferrer">
              Instagram
              <ArrowUpRight size={14} />
            </a>

            <a href="mailto:info@tcongsinfotech.com">
              Email
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* =================================
            BOTTOM
        ================================= */}

        <div className="footer-bottom">
          <span>© 2026 TCONGS INFOTECH. ALL RIGHTS RESERVED.</span>

          <div className="footer-bottom-right">
            <a href="#">Privacy Policy</a>

            <button onClick={scrollToTop} className="back-top">
              BACK TO TOP
              <span>
                <ArrowUp size={14} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
