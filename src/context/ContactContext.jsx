import { createContext, useContext, useState } from "react";

import ContactModal from "../components/ContactModal";

const ContactContext = createContext(null);

export function ContactProvider({ children }) {
  const [contactOpen, setContactOpen] = useState(false);

  const openContact = () => {
    setContactOpen(true);
  };

  const closeContact = () => {
    setContactOpen(false);
  };

  return (
    <ContactContext.Provider
      value={{
        contactOpen,
        openContact,
        closeContact,
      }}
    >
      {children}

      <ContactModal isOpen={contactOpen} onClose={closeContact} />
    </ContactContext.Provider>
  );
}

export function useContact() {
  const context = useContext(ContactContext);

  if (!context) {
    throw new Error("useContact must be used inside ContactProvider");
  }

  return context;
}
