import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/Header';
import HeroSection from './components/HeroSection';
import StatsSection from './components/StatsSection';
import ServicesPreview from './components/ServicesPreview';
import TrackingWidget from './components/TrackingWidget';
import TestimonialsSection from './components/TestimonialsSection';
import CaseStudiesCarousel from './components/CaseStudiesCarousel';
import GlobalNetworkPreview from './components/GlobalNetworkPreview';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

const Homepage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>DMSP - International Freight Forwarding & Logistics Solutions</title>
        <meta
          name="description"
          content="Trusted international freight forwarding and logistics partner since 1995. Ocean freight, air cargo, ground transportation, and customs brokerage services across 150+ countries."
        />
        <meta
          name="keywords"
          content="freight forwarding, international shipping, logistics, ocean freight, air cargo, customs brokerage, supply chain"
        />
      </Helmet>

      <Header />
      
      <main className="main-content">
        <HeroSection />
        <StatsSection />
        <ServicesPreview />
        <TrackingWidget />
        <TestimonialsSection />
        <CaseStudiesCarousel />
        <GlobalNetworkPreview />
        <CTASection />
      </main>

      <Footer />
    </>
  );
};

export default Homepage;