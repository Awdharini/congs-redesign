import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import ContactCTA from "./components/ContactCTA";
import Footer from "./components/Footer";
import { ContactProvider } from "./context/ContactContext";
import Process from "./components/Process";
import Contact from "./components/Contact";

import "./App.css";

function App() {
  return (
    <ContactProvider>
      <Navbar />

      <main>
        <Hero />

        <Services />

        <Portfolio />
        <Process />
        <Contact />
        <ContactCTA />
      </main>

      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-brand">TCONGS</div>

          <p>Building digital experiences that move businesses forward.</p>

          <div className="footer-bottom">
            <span>© 2026 TCONGS Infotech</span>

            <span>All rights reserved.</span>
          </div>
        </div>
      </footer>
    </ContactProvider>
  );
}

export default App;
