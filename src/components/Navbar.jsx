import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import ContactModal from "./ContactModal";
import "./Navbar.css";
import { useContact } from "../context/ContactContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const { openContact } = useContact();

  return (
    <header className={`navbar ${menuOpen ? "menu-open" : ""}`}>
      <div className="container navbar-inner">
        <a href="#" className="navbar-logo" onClick={closeMenu}>
          TCONGS<span>.</span>
        </a>

        {/* Desktop Navigation */}

        <nav className="desktop-nav">
          <a href="#services">Services</a>

          <a href="#work">Work</a>

          <a href="#about">About</a>

          <a href="#contact">Contact</a>
        </nav>

        <button className="navbar-cta" onClick={openContact}>
          Let's Talk
          <ArrowUpRight size={16} />
        </button>

        {/* Mobile button */}

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Navigation */}

      <div className={`mobile-nav ${menuOpen ? "active" : ""}`}>
        <nav>
          <a href="#" onClick={closeMenu}>
            Home
          </a>

          <a href="#services" onClick={closeMenu}>
            Services
          </a>

          <a href="#work" onClick={closeMenu}>
            Work
          </a>

          <a href="#about" onClick={closeMenu}>
            About
          </a>

          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </nav>

        <a href="#contact" className="mobile-nav-cta" onClick={closeMenu}>
          Let's Talk
          <ArrowUpRight size={18} />
        </a>
      </div>
      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </header>
  );
}

export default Navbar;
