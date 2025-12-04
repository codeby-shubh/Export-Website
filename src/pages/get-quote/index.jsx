import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import QuoteWizard from './components/QuoteWizard';
import QuickQuoteCalculator from './components/QuickQuoteCalculator';
import ServiceComparisonTool from './components/ServiceComparisonTool';
import EmergencyQuoteCard from './components/EmergencyQuoteCard';
import TrustSignals from './components/TrustSignals';

const GetQuote = () => {
  const [activeTab, setActiveTab] = useState('wizard');
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const handleQuoteComplete = (formData) => {
    setSubmittedData(formData);
    setQuoteSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const tabs = [
    { id: 'wizard', label: 'Full Quote Request', icon: 'FileText' },
    { id: 'calculator', label: 'Quick Calculator', icon: 'Calculator' },
    { id: 'compare', label: 'Compare Services', icon: 'BarChart3' }
  ];

  if (quoteSubmitted) {
    return (
      <>
        <Helmet>
          <title>Quote Submitted - GlobalForwarders</title>
          <meta name="description" content="Your quote request has been successfully submitted" />
        </Helmet>
        <Header />
        <div className="main-content bg-background">
          <div className="container-custom section-spacing">
            <div className="max-w-3xl mx-auto">
              <div className="bg-card rounded-lg shadow-xl p-8 md:p-12 text-center">
                <div className="w-20 h-20 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Icon name="CheckCircle" size={48} color="var(--color-success)" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Quote Request Submitted!
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Thank you for choosing GlobalForwarders. Your quote request has been received and our team is already working on it.
                </p>

                <div className="bg-muted/30 rounded-lg p-6 mb-8 text-left">
                  <h3 className="text-lg font-semibold text-foreground mb-4">What happens next?</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-sm font-bold text-accent">1</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground text-sm">Immediate Confirmation</h4>
                        <p className="text-sm text-muted-foreground">
                          You'll receive an email confirmation at <span className="font-semibold text-foreground">{submittedData?.email}</span> within 5 minutes
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-sm font-bold text-accent">2</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground text-sm">Expert Review</h4>
                        <p className="text-sm text-muted-foreground">
                          Our logistics specialists will review your requirements and prepare a detailed quote
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-sm font-bold text-accent">3</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground text-sm">Personalized Quote</h4>
                        <p className="text-sm text-muted-foreground">
                          {submittedData?.urgency === 'urgent' 
                            ? 'You\'ll receive your detailed quote within 24 hours'
                            : submittedData?.urgency === 'standard' 
                            ? 'You\'ll receive your detailed quote within 2-3 business days' 
                            : 'You\'ll receive your detailed quote within 3-5 business days'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-accent/5 border border-accent/20 rounded-lg p-4 mb-8">
                  <div className="flex items-center gap-3 justify-center">
                    <Icon name="Info" size={20} color="var(--color-accent)" />
                    <p className="text-sm text-foreground">
                      Reference Number: <span className="font-bold text-accent">GF-{Date.now().toString().slice(-8)}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    variant="default"
                    onClick={() => {
                      setQuoteSubmitted(false);
                      setSubmittedData(null);
                      setActiveTab('wizard');
                    }}
                    iconName="Plus"
                    iconPosition="left"
                    className="bg-accent hover:bg-accent/90"
                  >
                    Request Another Quote
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => window.location.href = '/homepage'}
                    iconName="Home"
                    iconPosition="left"
                  >
                    Return to Homepage
                  </Button>
                </div>

                <div className="mt-8 pt-8 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-2">Need immediate assistance?</p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a href="tel:+18005557874" className="text-sm font-semibold text-accent hover:underline">
                      +1 (800) 555-7874
                    </a>
                    <span className="hidden sm:inline text-muted-foreground">|</span>
                    <a href="mailto:quotes@globalforwarders.com" className="text-sm font-semibold text-accent hover:underline">
                      quotes@globalforwarders.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Get a Quote - GlobalForwarders | International Freight Forwarding</title>
        <meta 
          name="description" 
          content="Request a customized shipping quote from GlobalForwarders. Compare service levels, calculate costs instantly, and get expert logistics solutions for your international freight needs." 
        />
        <meta name="keywords" content="freight quote, shipping quote, logistics pricing, international shipping cost, freight calculator" />
      </Helmet>

      <Header />

      <div className="main-content bg-background">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-16 md:py-24">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-accent/20 px-4 py-2 rounded-full mb-6">
                <Icon name="Zap" size={16} />
                <span className="text-sm font-semibold">Get Your Quote in Minutes</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Request Your Custom Shipping Quote
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
                Whether you need a detailed quote or quick estimate, our intelligent quoting system provides transparent pricing and expert logistics solutions tailored to your needs.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <div className="flex items-center gap-2 text-sm">
                  <Icon name="Clock" size={16} color="var(--color-accent)" />
                  <span>Response within 24 hours</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Icon name="Shield" size={16} color="var(--color-accent)" />
                  <span>No hidden fees</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Icon name="Award" size={16} color="var(--color-accent)" />
                  <span>Expert consultation included</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12 md:py-16">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Quote Forms */}
              <div className="lg:col-span-2">
                {/* Tab Navigation */}
                <div className="bg-card rounded-lg shadow-md p-2 mb-6">
                  <div className="flex flex-col sm:flex-row gap-2">
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-md transition-all ${
                          activeTab === tab.id
                            ? 'bg-accent text-accent-foreground shadow-md'
                            : 'text-muted-foreground hover:bg-muted'
                        }`}
                      >
                        <Icon name={tab.icon} size={18} />
                        <span className="font-medium text-sm">{tab.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tab Content */}
                <div className="fade-in">
                  {activeTab === 'wizard' && <QuoteWizard onComplete={handleQuoteComplete} />}
                  {activeTab === 'calculator' && <QuickQuoteCalculator />}
                  {activeTab === 'compare' && <ServiceComparisonTool />}
                </div>

                {/* Emergency Quote Card */}
                <div className="mt-8">
                  <EmergencyQuoteCard />
                </div>
              </div>

              {/* Right Column - Trust Signals & Info */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 space-y-6">
                  <TrustSignals />

                  {/* Contact Info Card */}
                  <div className="bg-card rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-4">
                      Need Help?
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <Icon name="Phone" size={20} color="var(--color-accent)" />
                        <div>
                          <p className="text-sm font-semibold text-foreground">Call Us</p>
                          <a href="tel:+18005557874" className="text-sm text-accent hover:underline">
                            +1 (800) 555-7874
                          </a>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Icon name="Mail" size={20} color="var(--color-accent)" />
                        <div>
                          <p className="text-sm font-semibold text-foreground">Email Us</p>
                          <a href="mailto:quotes@globalforwarders.com" className="text-sm text-accent hover:underline">
                            quotes@globalforwarders.com
                          </a>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Icon name="MessageSquare" size={20} color="var(--color-accent)" />
                        <div>
                          <p className="text-sm font-semibold text-foreground">Live Chat</p>
                          <button className="text-sm text-accent hover:underline">
                            Start conversation
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* FAQ Quick Links */}
                  <div className="bg-card rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-4">
                      Common Questions
                    </h3>
                    <div className="space-y-3">
                      <button className="w-full text-left text-sm text-muted-foreground hover:text-accent transition-colors">
                        How long does it take to get a quote?
                      </button>
                      <button className="w-full text-left text-sm text-muted-foreground hover:text-accent transition-colors">
                        What information do I need to provide?
                      </button>
                      <button className="w-full text-left text-sm text-muted-foreground hover:text-accent transition-colors">
                        Are there any hidden fees?
                      </button>
                      <button className="w-full text-left text-sm text-muted-foreground hover:text-accent transition-colors">
                        Can I modify my quote request?
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer CTA */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Ship with Confidence?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Join thousands of businesses that trust GlobalForwarders for their international logistics needs. Get started with a free quote today.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                variant="default"
                size="lg"
                iconName="FileText"
                iconPosition="left"
                className="bg-accent hover:bg-accent/90"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                Start Your Quote
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Phone"
                iconPosition="left"
                onClick={() => window.location.href = '/contact-support'}
              >
                Speak to an Expert
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default GetQuote;