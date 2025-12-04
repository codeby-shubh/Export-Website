import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CTASection = () => {
  return (
    <section className="section-spacing bg-gradient-to-br from-primary via-secondary to-primary">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center text-primary-foreground"
        >
          <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Icon name="Rocket" size={40} color="var(--color-accent)" />
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Transform Your Logistics?
          </h2>
          
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
            Join thousands of businesses that trust GlobalForwarders for their international shipping needs. Get started with a free quote today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/get-quote">
              <Button
                variant="default"
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground w-full sm:w-auto"
                iconName="FileText"
                iconPosition="left"
              >
                Get Free Quote
              </Button>
            </Link>
            
            <Link to="/contact-support">
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary w-full sm:w-auto"
                iconName="Phone"
                iconPosition="left"
              >
                Talk to Expert
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-primary-foreground/20">
            <div className="flex flex-col items-center gap-3">
              <Icon name="Clock" size={32} color="var(--color-accent)" />
              <h3 className="text-lg font-semibold">24/7 Support</h3>
              <p className="text-sm text-primary-foreground/80">
                Round-the-clock assistance for your shipments
              </p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <Icon name="Shield" size={32} color="var(--color-accent)" />
              <h3 className="text-lg font-semibold">Secure Shipping</h3>
              <p className="text-sm text-primary-foreground/80">
                Full insurance coverage and cargo protection
              </p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <Icon name="Zap" size={32} color="var(--color-accent)" />
              <h3 className="text-lg font-semibold">Fast Processing</h3>
              <p className="text-sm text-primary-foreground/80">
                Quick quotes and expedited customs clearance
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;