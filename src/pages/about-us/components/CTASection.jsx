import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CTASection = () => {
  return (
    <section className="section-spacing bg-primary text-primary-foreground">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Partner with Industry Leaders?
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed">
            Join thousands of businesses worldwide who trust GlobalForwarders for their international logistics needs. Let's discuss how we can support your global expansion.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/get-quote">
              <Button
                variant="default"
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                iconName="FileText"
                iconPosition="left"
              >
                Request a Quote
              </Button>
            </Link>
            <Link to="/contact-support">
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                iconName="Phone"
                iconPosition="left"
              >
                Contact Our Team
              </Button>
            </Link>
          </div>
          <div className="mt-12 pt-8 border-t border-primary-foreground/20">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center">
                <Icon name="Clock" size={32} className="mb-3" />
                <div className="text-sm text-primary-foreground/70">
                  24/7 Support Available
                </div>
              </div>
              <div className="flex flex-col items-center">
                <Icon name="Shield" size={32} className="mb-3" />
                <div className="text-sm text-primary-foreground/70">
                  Fully Insured Shipments
                </div>
              </div>
              <div className="flex flex-col items-center">
                <Icon name="Globe" size={32} className="mb-3" />
                <div className="text-sm text-primary-foreground/70">
                  150+ Countries Served
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;