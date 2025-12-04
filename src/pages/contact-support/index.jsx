import React, { useEffect } from 'react';
import Header from '../../components/Header';
import ContactHero from './components/ContactHero';
import ContactMethods from './components/ContactMethods';
import GlobalOffices from './components/GlobalOffices';
import ContactForm from './components/ContactForm';
import FAQSection from './components/FAQSection';
import SupportResources from './components/SupportResources';
import EmergencySupport from './components/EmergencySupport';
import Footer from './components/Footer';

const ContactSupport = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="main-content">
        <ContactHero />
        <ContactMethods />
        <GlobalOffices />
        <ContactForm />
        <FAQSection />
        <SupportResources />
        <EmergencySupport />
      </main>
      <Footer />
    </div>
  );
};

export default ContactSupport;