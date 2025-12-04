import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const ServiceBuilder = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    cargoType: '',
    origin: '',
    destination: '',
    weight: '',
    dimensions: '',
    serviceType: '',
    additionalServices: []
  });

  const cargoTypes = [
    { value: 'general', label: 'General Cargo' },
    { value: 'perishable', label: 'Perishable Goods' },
    { value: 'hazardous', label: 'Hazardous Materials' },
    { value: 'oversized', label: 'Oversized Cargo' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'automotive', label: 'Automotive Parts' }
  ];

  const serviceTypes = [
    { value: 'air', label: 'Air Freight - Express' },
    { value: 'ocean', label: 'Ocean Freight - Standard' },
    { value: 'road', label: 'Road Transport' },
    { value: 'rail', label: 'Rail Freight' },
    { value: 'multimodal', label: 'Multimodal Solution' }
  ];

  const additionalServices = [
    { id: 'insurance', label: 'Cargo Insurance', description: 'Full coverage protection' },
    { id: 'customs', label: 'Customs Clearance', description: 'Expert documentation handling' },
    { id: 'warehousing', label: 'Warehousing', description: 'Secure storage facilities' },
    { id: 'packaging', label: 'Custom Packaging', description: 'Professional packing services' },
    { id: 'tracking', label: 'Premium Tracking', description: 'Real-time GPS monitoring' }
  ];

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleServiceToggle = (serviceId) => {
    setFormData(prev => ({
      ...prev,
      additionalServices: prev?.additionalServices?.includes(serviceId)
        ? prev?.additionalServices?.filter(id => id !== serviceId)
        : [...prev?.additionalServices, serviceId]
    }));
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Cargo Details</h3>
              <div className="space-y-4">
                <Select
                  label="Cargo Type"
                  placeholder="Select cargo type"
                  options={cargoTypes}
                  value={formData?.cargoType}
                  onChange={(value) => setFormData({ ...formData, cargoType: value })}
                  required
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Weight (kg)"
                    type="number"
                    placeholder="Enter weight"
                    value={formData?.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e?.target?.value })}
                    required
                  />
                  <Input
                    label="Dimensions (L×W×H cm)"
                    type="text"
                    placeholder="e.g., 100×80×60"
                    value={formData?.dimensions}
                    onChange={(e) => setFormData({ ...formData, dimensions: e?.target?.value })}
                    required
                  />
                </div>
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Route & Service</h3>
              <div className="space-y-4">
                <Input
                  label="Origin"
                  type="text"
                  placeholder="Enter origin city/port"
                  value={formData?.origin}
                  onChange={(e) => setFormData({ ...formData, origin: e?.target?.value })}
                  required
                />
                <Input
                  label="Destination"
                  type="text"
                  placeholder="Enter destination city/port"
                  value={formData?.destination}
                  onChange={(e) => setFormData({ ...formData, destination: e?.target?.value })}
                  required
                />
                <Select
                  label="Service Type"
                  placeholder="Select service type"
                  options={serviceTypes}
                  value={formData?.serviceType}
                  onChange={(value) => setFormData({ ...formData, serviceType: value })}
                  required
                />
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Additional Services</h3>
              <div className="space-y-3">
                {additionalServices?.map((service) => (
                  <div key={service?.id} className="flex items-start gap-3 p-4 rounded-lg border border-border hover:bg-muted/30 transition-colors">
                    <Checkbox
                      checked={formData?.additionalServices?.includes(service?.id)}
                      onChange={() => handleServiceToggle(service?.id)}
                    />
                    <div className="flex-1">
                      <label className="font-medium text-foreground cursor-pointer">
                        {service?.label}
                      </label>
                      <p className="text-sm text-muted-foreground mt-1">{service?.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-card rounded-xl shadow-lg p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Custom Service Builder</h2>
        <p className="text-muted-foreground">Create your personalized logistics solution in 3 easy steps</p>
      </div>
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {[1, 2, 3]?.map((stepNumber) => (
            <React.Fragment key={stepNumber}>
              <div className="flex flex-col items-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all ${
                    step >= stepNumber
                      ? 'bg-accent text-white' :'bg-muted text-muted-foreground'
                  }`}
                >
                  {stepNumber}
                </div>
                <span className="text-xs mt-2 text-muted-foreground">
                  {stepNumber === 1 ? 'Cargo' : stepNumber === 2 ? 'Route' : 'Services'}
                </span>
              </div>
              {stepNumber < 3 && (
                <div
                  className={`flex-1 h-1 mx-4 rounded transition-all ${
                    step > stepNumber ? 'bg-accent' : 'bg-muted'
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="min-h-[400px]">
        {renderStep()}
      </div>
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={step === 1}
          iconName="ChevronLeft"
          iconPosition="left"
        >
          Previous
        </Button>
        <div className="text-sm text-muted-foreground">
          Step {step} of 3
        </div>
        {step < 3 ? (
          <Button
            variant="default"
            onClick={handleNext}
            iconName="ChevronRight"
            iconPosition="right"
            className="bg-accent hover:bg-accent/90"
          >
            Next
          </Button>
        ) : (
          <Button
            variant="default"
            iconName="Send"
            iconPosition="right"
            className="bg-accent hover:bg-accent/90"
          >
            Get Quote
          </Button>
        )}
      </div>
    </div>
  );
};

export default ServiceBuilder;