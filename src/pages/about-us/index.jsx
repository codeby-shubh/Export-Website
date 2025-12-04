import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/Header';
import HeroSection from './components/HeroSection';
import CompanyTimeline from './components/CompanyTimeline';
import LeadershipTeam from './components/LeadershipTeam';
import CertificationsCompliance from './components/CertificationsCompliance';
import SustainabilityInitiatives from './components/SustainabilityInitiatives';
import AwardsRecognition from './components/AwardsRecognition';
import CompanyCulture from './components/CompanyCulture';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

const AboutUs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>About Us - GlobalForwarders | Trusted International Logistics Since 1995</title>
        <meta
          name="description"
          content="Learn about GlobalForwarders' 30-year heritage in international freight forwarding. Meet our leadership team, explore our sustainability initiatives, and discover our industry certifications and awards."
        />
        <meta
          name="keywords"
          content="about globalforwarders, logistics company history, freight forwarding leadership, international shipping certifications, sustainable logistics, logistics awards"
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="main-content">
          <HeroSection />
          <CompanyTimeline />
          <LeadershipTeam />
          <CertificationsCompliance />
          <SustainabilityInitiatives />
          <AwardsRecognition />
          <CompanyCulture />
          <CTASection />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default AboutUs;