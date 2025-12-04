import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ServiceComparisonTool = () => {
  const [selectedServices, setSelectedServices] = useState(['express', 'standard']);

  const services = [
    {
      id: 'express',
      name: 'Express Service',
      icon: 'Zap',
      price: 2499,
      transitTime: '1-3 days',
      features: [
        { name: 'Priority handling', included: true },
        { name: 'Real-time tracking', included: true },
        { name: 'Insurance included', included: true },
        { name: 'Customs clearance', included: true },
        { name: 'Door-to-door delivery', included: true },
        { name: 'Weekend delivery', included: true },
        { name: 'Dedicated support', included: true },
        { name: 'Warehousing', included: false }
      ],
      popular: false
    },
    {
      id: 'standard',
      name: 'Standard Service',
      icon: 'Package',
      price: 1299,
      transitTime: '5-7 days',
      features: [
        { name: 'Priority handling', included: false },
        { name: 'Real-time tracking', included: true },
        { name: 'Insurance included', included: true },
        { name: 'Customs clearance', included: true },
        { name: 'Door-to-door delivery', included: true },
        { name: 'Weekend delivery', included: false },
        { name: 'Dedicated support', included: true },
        { name: 'Warehousing', included: false }
      ],
      popular: true
    },
    {
      id: 'economy',
      name: 'Economy Service',
      icon: 'DollarSign',
      price: 799,
      transitTime: '10-15 days',
      features: [
        { name: 'Priority handling', included: false },
        { name: 'Real-time tracking', included: true },
        { name: 'Insurance included', included: false },
        { name: 'Customs clearance', included: true },
        { name: 'Door-to-door delivery', included: false },
        { name: 'Weekend delivery', included: false },
        { name: 'Dedicated support', included: false },
        { name: 'Warehousing', included: true }
      ],
      popular: false
    }
  ];

  const allFeatures = [
    'Priority handling',
    'Real-time tracking',
    'Insurance included',
    'Customs clearance',
    'Door-to-door delivery',
    'Weekend delivery',
    'Dedicated support',
    'Warehousing'
  ];

  const toggleService = (serviceId) => {
    if (selectedServices?.includes(serviceId)) {
      if (selectedServices?.length > 1) {
        setSelectedServices(selectedServices?.filter(id => id !== serviceId));
      }
    } else {
      if (selectedServices?.length < 3) {
        setSelectedServices([...selectedServices, serviceId]);
      }
    }
  };

  const selectedServiceData = services?.filter(s => selectedServices?.includes(s?.id));

  return (
    <div className="bg-card rounded-lg shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">Compare Service Levels</h3>
        <p className="text-sm text-muted-foreground">
          Select up to 3 services to compare features and pricing
        </p>
      </div>
      {/* Service Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {services?.map((service) => (
          <button
            key={service?.id}
            onClick={() => toggleService(service?.id)}
            className={`relative p-4 rounded-lg border-2 transition-all text-left ${
              selectedServices?.includes(service?.id)
                ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50'
            }`}
          >
            {service?.popular && (
              <span className="absolute -top-2 right-4 px-2 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded">
                Popular
              </span>
            )}
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                selectedServices?.includes(service?.id) ? 'bg-accent/20' : 'bg-muted'
              }`}>
                <Icon 
                  name={service?.icon} 
                  size={20} 
                  color={selectedServices?.includes(service?.id) ? 'var(--color-accent)' : 'var(--color-muted-foreground)'} 
                />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">{service?.name}</h4>
                <p className="text-xs text-muted-foreground">{service?.transitTime}</p>
              </div>
            </div>
            <div className="text-2xl font-bold text-accent">
              ${service?.price}
            </div>
          </button>
        ))}
      </div>
      {/* Comparison Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                Features
              </th>
              {selectedServiceData?.map((service) => (
                <th key={service?.id} className="text-center py-3 px-4">
                  <div className="text-sm font-semibold text-foreground">{service?.name}</div>
                  <div className="text-xs text-muted-foreground mt-1">{service?.transitTime}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {allFeatures?.map((feature, index) => (
              <tr key={feature} className={index % 2 === 0 ? 'bg-muted/30' : ''}>
                <td className="py-3 px-4 text-sm text-foreground">{feature}</td>
                {selectedServiceData?.map((service) => {
                  const featureData = service?.features?.find(f => f?.name === feature);
                  return (
                    <td key={service?.id} className="text-center py-3 px-4">
                      {featureData?.included ? (
                        <Icon name="Check" size={20} color="var(--color-success)" />
                      ) : (
                        <Icon name="X" size={20} color="var(--color-muted-foreground)" />
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr className="border-t-2 border-border">
              <td className="py-4 px-4 text-sm font-semibold text-foreground">Starting Price</td>
              {selectedServiceData?.map((service) => (
                <td key={service?.id} className="text-center py-4 px-4">
                  <div className="text-xl font-bold text-accent">${service?.price}</div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        {selectedServiceData?.map((service) => (
          <Button
            key={service?.id}
            variant="default"
            iconName="ArrowRight"
            iconPosition="right"
            className="bg-accent hover:bg-accent/90"
          >
            Select {service?.name}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default ServiceComparisonTool;