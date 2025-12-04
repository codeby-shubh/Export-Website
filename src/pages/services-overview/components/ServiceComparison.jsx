import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ServiceComparison = ({ services }) => {
  const [selectedServices, setSelectedServices] = useState([services?.[0], services?.[1], services?.[2]]);

  const comparisonFeatures = [
    { name: 'Transit Time', key: 'transitTime' },
    { name: 'Cost Efficiency', key: 'costEfficiency' },
    { name: 'Tracking', key: 'tracking' },
    { name: 'Insurance', key: 'insurance' },
    { name: 'Customs Clearance', key: 'customsClearance' },
    { name: 'Door-to-Door', key: 'doorToDoor' },
    { name: '24/7 Support', key: 'support' }
  ];

  const renderFeatureValue = (value) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Icon name="Check" size={20} color="var(--color-success)" />
      ) : (
        <Icon name="X" size={20} color="var(--color-muted-foreground)" />
      );
    }
    return <span className="text-sm text-foreground">{value}</span>;
  };

  return (
    <div className="bg-card rounded-xl shadow-lg p-6 overflow-x-auto">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-foreground">Service Comparison</h3>
        <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
          Export Comparison
        </Button>
      </div>
      <div className="min-w-[800px]">
        <div className="grid grid-cols-4 gap-4 mb-4">
          <div className="font-semibold text-foreground">Features</div>
          {selectedServices?.map((service, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Icon name={service?.icon} size={24} color="var(--color-accent)" />
              </div>
              <h4 className="font-semibold text-foreground text-sm">{service?.title}</h4>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          {comparisonFeatures?.map((feature, index) => (
            <div 
              key={index} 
              className={`grid grid-cols-4 gap-4 p-3 rounded-lg ${
                index % 2 === 0 ? 'bg-muted/30' : 'bg-transparent'
              }`}
            >
              <div className="font-medium text-foreground text-sm">{feature?.name}</div>
              {selectedServices?.map((service, serviceIndex) => (
                <div key={serviceIndex} className="flex justify-center items-center">
                  {renderFeatureValue(service?.comparisonData?.[feature?.key])}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceComparison;