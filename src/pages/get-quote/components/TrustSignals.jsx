import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const certifications = [
    {
      icon: 'Shield',
      title: 'ISO 9001:2015',
      description: 'Quality Management Certified'
    },
    {
      icon: 'Award',
      title: 'IATA Accredited',
      description: 'International Air Transport'
    },
    {
      icon: 'Lock',
      title: 'C-TPAT Certified',
      description: 'Customs-Trade Partnership'
    },
    {
      icon: 'CheckCircle',
      title: 'FMC Licensed',
      description: 'Federal Maritime Commission'
    }
  ];

  const stats = [
    { value: '50K+', label: 'Shipments Handled', icon: 'Package' },
    { value: '150+', label: 'Countries Served', icon: 'Globe' },
    { value: '98%', label: 'On-Time Delivery', icon: 'Clock' },
    { value: '24/7', label: 'Customer Support', icon: 'Headphones' }
  ];

  return (
    <div className="space-y-6">
      {/* Certifications */}
      <div className="bg-card rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Industry Certifications
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {certifications?.map((cert, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon name={cert?.icon} size={20} color="var(--color-accent)" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground text-sm">{cert?.title}</h4>
                <p className="text-xs text-muted-foreground">{cert?.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Stats */}
      <div className="bg-card rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Why Choose Us
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {stats?.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Icon name={stat?.icon} size={20} color="var(--color-accent)" />
              </div>
              <div className="text-2xl font-bold text-accent">{stat?.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat?.label}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Security Badge */}
      <div className="bg-gradient-to-br from-success/10 to-accent/10 rounded-lg border border-success/30 p-4">
        <div className="flex items-center gap-3">
          <Icon name="ShieldCheck" size={32} color="var(--color-success)" />
          <div>
            <h4 className="font-semibold text-foreground text-sm">Secure & Confidential</h4>
            <p className="text-xs text-muted-foreground">
              Your information is protected with enterprise-grade encryption
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustSignals;