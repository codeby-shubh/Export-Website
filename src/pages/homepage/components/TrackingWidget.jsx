import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const TrackingWidget = () => {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [isTracking, setIsTracking] = useState(false);

  const handleTrack = (e) => {
    e?.preventDefault();
    if (trackingNumber?.trim()) {
      setIsTracking(true);
      setTimeout(() => {
        setIsTracking(false);
        alert(`Tracking shipment: ${trackingNumber}\n\nThis is a demo. In production, this would redirect to the tracking page with real-time shipment data.`);
      }, 1500);
    }
  };

  return (
    <section className="section-spacing bg-primary">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Search" size={32} color="var(--color-accent)" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Track Your Shipment
            </h2>
            <p className="text-lg text-primary-foreground/80">
              Get real-time updates on your cargo location and estimated delivery time
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card rounded-lg p-6 md:p-8 shadow-xl"
          >
            <form onSubmit={handleTrack} className="space-y-6">
              <Input
                type="text"
                label="Tracking Number"
                placeholder="Enter your tracking number (e.g., GF2025120001)"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e?.target?.value)}
                description="You can find your tracking number in the confirmation email"
                required
              />

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  type="submit"
                  variant="default"
                  size="lg"
                  loading={isTracking}
                  iconName="Search"
                  iconPosition="left"
                  className="bg-accent hover:bg-accent/90 flex-1"
                >
                  Track Shipment
                </Button>
                
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  iconName="Phone"
                  iconPosition="left"
                  className="flex-1"
                  onClick={() => window.location.href = '/contact-support'}
                >
                  Contact Support
                </Button>
              </div>
            </form>

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground text-center mb-4">
                Quick access to common tracking queries:
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setTrackingNumber("GF2025120001")}
                  className="px-4 py-2 bg-muted rounded-md text-sm font-medium text-foreground hover:bg-muted/80 transition-colors"
                >
                  Sample: GF2025120001
                </button>
                <button
                  type="button"
                  onClick={() => setTrackingNumber("GF2025120002")}
                  className="px-4 py-2 bg-muted rounded-md text-sm font-medium text-foreground hover:bg-muted/80 transition-colors"
                >
                  Sample: GF2025120002
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TrackingWidget;