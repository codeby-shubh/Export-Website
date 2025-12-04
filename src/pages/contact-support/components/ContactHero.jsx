import React from 'react';
import Icon from '../../../components/AppIcon';

const ContactHero = () => {
  return (
    <section className="relative bg-primary text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
      </div>
      
      <div className="container-custom relative z-10 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-accent/20 rounded-full mb-6">
            <Icon name="Headphones" size={40} color="var(--color-accent)" />
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            We're Here to Help
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8">
            Our global support team is available 24/7 to assist with your logistics needs. Whether you need urgent shipment support or have questions about our services, we're just a message away.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Icon name="Clock" size={20} color="var(--color-accent)" />
              <span>24/7 Support</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="Globe" size={20} color="var(--color-accent)" />
              <span>Global Coverage</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="Zap" size={20} color="var(--color-accent)" />
              <span>Fast Response</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;