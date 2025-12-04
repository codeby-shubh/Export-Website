import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const QuickQuoteCalculator = () => {
  const [formData, setFormData] = useState({
    shipmentType: '',
    origin: '',
    destination: '',
    weight: '',
    serviceLevel: ''
  });

  const [estimatedPrice, setEstimatedPrice] = useState(null);
  const [estimatedDays, setEstimatedDays] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const shipmentTypes = [
    { value: 'air', label: 'Air Freight' },
    { value: 'ocean', label: 'Ocean Freight' },
    { value: 'road', label: 'Road Transport' },
    { value: 'rail', label: 'Rail Freight' }
  ];

  const popularRoutes = [
    { value: 'us-cn', label: 'USA to China' },
    { value: 'us-uk', label: 'USA to UK' },
    { value: 'cn-us', label: 'China to USA' },
    { value: 'uk-us', label: 'UK to USA' },
    { value: 'de-us', label: 'Germany to USA' },
    { value: 'jp-us', label: 'Japan to USA' },
    { value: 'in-us', label: 'India to USA' },
    { value: 'au-us', label: 'Australia to USA' }
  ];

  const serviceLevels = [
    { value: 'express', label: 'Express' },
    { value: 'standard', label: 'Standard' },
    { value: 'economy', label: 'Economy' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setEstimatedPrice(null);
    setEstimatedDays(null);
  };

  const calculateEstimate = () => {
    if (!formData?.shipmentType || !formData?.origin || !formData?.destination || !formData?.weight || !formData?.serviceLevel) {
      return;
    }

    setIsCalculating(true);

    // Simulate API call
    setTimeout(() => {
      // Mock calculation logic
      let basePrice = 500;
      const weight = parseFloat(formData?.weight);

      // Adjust by shipment type
      if (formData?.shipmentType === 'air') basePrice = 1200;
      else if (formData?.shipmentType === 'ocean') basePrice = 800;
      else if (formData?.shipmentType === 'road') basePrice = 600;
      else if (formData?.shipmentType === 'rail') basePrice = 700;

      // Adjust by service level
      if (formData?.serviceLevel === 'express') basePrice *= 1.5;
      else if (formData?.serviceLevel === 'economy') basePrice *= 0.7;

      // Weight calculation
      const pricePerKg = formData?.shipmentType === 'air' ? 8 : 2;
      const totalPrice = basePrice + (weight * pricePerKg);

      // Estimate delivery days
      let days = 7;
      if (formData?.shipmentType === 'air' && formData?.serviceLevel === 'express') days = 2;
      else if (formData?.shipmentType === 'air') days = 5;
      else if (formData?.shipmentType === 'ocean') days = 30;
      else if (formData?.shipmentType === 'road') days = 10;
      else if (formData?.shipmentType === 'rail') days = 15;

      if (formData?.serviceLevel === 'economy') days += 5;

      setEstimatedPrice(Math.round(totalPrice));
      setEstimatedDays(days);
      setIsCalculating(false);
    }, 1500);
  };

  const isFormValid = formData?.shipmentType && formData?.origin && formData?.destination && formData?.weight && formData?.serviceLevel;

  return (
    <div className="bg-card rounded-lg shadow-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
          <Icon name="Calculator" size={20} color="var(--color-accent)" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Quick Quote Calculator</h3>
          <p className="text-sm text-muted-foreground">Get instant pricing estimates</p>
        </div>
      </div>
      <div className="space-y-4">
        <Select
          label="Shipment Type"
          placeholder="Select shipping method"
          options={shipmentTypes}
          value={formData?.shipmentType}
          onChange={(value) => handleInputChange('shipmentType', value)}
        />

        <Select
          label="Route"
          placeholder="Select origin to destination"
          options={popularRoutes}
          value={formData?.origin}
          onChange={(value) => handleInputChange('origin', value)}
          searchable
        />

        <Input
          label="Weight (kg)"
          type="number"
          placeholder="Enter cargo weight"
          value={formData?.weight}
          onChange={(e) => handleInputChange('weight', e?.target?.value)}
        />

        <Select
          label="Service Level"
          placeholder="Select delivery speed"
          options={serviceLevels}
          value={formData?.serviceLevel}
          onChange={(value) => handleInputChange('serviceLevel', value)}
        />

        <Button
          variant="default"
          fullWidth
          onClick={calculateEstimate}
          disabled={!isFormValid}
          loading={isCalculating}
          iconName="Calculator"
          iconPosition="left"
          className="bg-accent hover:bg-accent/90"
        >
          Calculate Estimate
        </Button>
      </div>
      {estimatedPrice && estimatedDays && (
        <div className="mt-6 p-4 bg-accent/5 rounded-lg border border-accent/20">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-muted-foreground">Estimated Cost</span>
            <span className="text-2xl font-bold text-accent">${estimatedPrice?.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Estimated Transit Time</span>
            <span className="text-lg font-semibold text-foreground">{estimatedDays} days</span>
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground">
              * This is an estimated quote. Final pricing may vary based on additional factors such as fuel surcharges, customs duties, and special handling requirements.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickQuoteCalculator;