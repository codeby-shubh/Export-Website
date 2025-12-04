import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const QuoteWizard = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Shipment Type
    shipmentType: '',
    serviceLevel: '',
    
    // Step 2: Origin & Destination
    originCountry: '',
    originCity: '',
    originZipCode: '',
    destinationCountry: '',
    destinationCity: '',
    destinationZipCode: '',
    
    // Step 3: Cargo Details
    cargoType: '',
    weight: '',
    weightUnit: 'kg',
    dimensions: { length: '', width: '', height: '' },
    dimensionUnit: 'cm',
    quantity: '1',
    cargoValue: '',
    currency: 'USD',
    
    // Step 4: Additional Services
    insurance: false,
    customsClearance: false,
    warehousing: false,
    packagingService: false,
    
    // Step 5: Contact Information
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    preferredContact: 'email',
    urgency: 'standard'
  });

  const [errors, setErrors] = useState({});

  const steps = [
    { number: 1, title: 'Shipment Type', icon: 'Package' },
    { number: 2, title: 'Route Details', icon: 'MapPin' },
    { number: 3, title: 'Cargo Info', icon: 'Box' },
    { number: 4, title: 'Services', icon: 'Settings' },
    { number: 5, title: 'Contact', icon: 'User' }
  ];

  const shipmentTypes = [
    { value: 'air', label: 'Air Freight', description: 'Fast delivery for time-sensitive cargo' },
    { value: 'ocean', label: 'Ocean Freight', description: 'Cost-effective for large shipments' },
    { value: 'road', label: 'Road Transport', description: 'Flexible door-to-door service' },
    { value: 'rail', label: 'Rail Freight', description: 'Eco-friendly bulk transport' }
  ];

  const serviceLevels = [
    { value: 'express', label: 'Express Service', description: '1-3 days delivery' },
    { value: 'standard', label: 'Standard Service', description: '5-7 days delivery' },
    { value: 'economy', label: 'Economy Service', description: '10-15 days delivery' }
  ];

  const countries = [
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'cn', label: 'China' },
    { value: 'de', label: 'Germany' },
    { value: 'jp', label: 'Japan' },
    { value: 'in', label: 'India' },
    { value: 'au', label: 'Australia' },
    { value: 'ca', label: 'Canada' },
    { value: 'fr', label: 'France' },
    { value: 'sg', label: 'Singapore' }
  ];

  const cargoTypes = [
    { value: 'general', label: 'General Cargo' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'automotive', label: 'Automotive Parts' },
    { value: 'pharmaceuticals', label: 'Pharmaceuticals' },
    { value: 'perishable', label: 'Perishable Goods' },
    { value: 'hazardous', label: 'Hazardous Materials' },
    { value: 'machinery', label: 'Heavy Machinery' },
    { value: 'textiles', label: 'Textiles & Apparel' }
  ];

  const weightUnits = [
    { value: 'kg', label: 'Kilograms (kg)' },
    { value: 'lbs', label: 'Pounds (lbs)' },
    { value: 'tons', label: 'Metric Tons' }
  ];

  const dimensionUnits = [
    { value: 'cm', label: 'Centimeters (cm)' },
    { value: 'in', label: 'Inches (in)' },
    { value: 'm', label: 'Meters (m)' }
  ];

  const currencies = [
    { value: 'USD', label: 'US Dollar (USD)' },
    { value: 'EUR', label: 'Euro (EUR)' },
    { value: 'GBP', label: 'British Pound (GBP)' },
    { value: 'CNY', label: 'Chinese Yuan (CNY)' },
    { value: 'JPY', label: 'Japanese Yen (JPY)' }
  ];

  const contactMethods = [
    { value: 'email', label: 'Email' },
    { value: 'phone', label: 'Phone Call' },
    { value: 'whatsapp', label: 'WhatsApp' }
  ];

  const urgencyLevels = [
    { value: 'urgent', label: 'Urgent (24 hours)', description: 'Need immediate response' },
    { value: 'standard', label: 'Standard (2-3 days)', description: 'Normal processing time' },
    { value: 'flexible', label: 'Flexible', description: 'No rush, best rates preferred' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleDimensionChange = (dimension, value) => {
    setFormData(prev => ({
      ...prev,
      dimensions: { ...prev?.dimensions, [dimension]: value }
    }));
  };

  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 1:
        if (!formData?.shipmentType) newErrors.shipmentType = 'Please select a shipment type';
        if (!formData?.serviceLevel) newErrors.serviceLevel = 'Please select a service level';
        break;
      case 2:
        if (!formData?.originCountry) newErrors.originCountry = 'Origin country is required';
        if (!formData?.originCity) newErrors.originCity = 'Origin city is required';
        if (!formData?.destinationCountry) newErrors.destinationCountry = 'Destination country is required';
        if (!formData?.destinationCity) newErrors.destinationCity = 'Destination city is required';
        break;
      case 3:
        if (!formData?.cargoType) newErrors.cargoType = 'Cargo type is required';
        if (!formData?.weight) newErrors.weight = 'Weight is required';
        if (!formData?.dimensions?.length) newErrors.length = 'Length is required';
        if (!formData?.dimensions?.width) newErrors.width = 'Width is required';
        if (!formData?.dimensions?.height) newErrors.height = 'Height is required';
        break;
      case 4:
        // Optional step, no validation needed
        break;
      case 5:
        if (!formData?.companyName) newErrors.companyName = 'Company name is required';
        if (!formData?.contactName) newErrors.contactName = 'Contact name is required';
        if (!formData?.email) newErrors.email = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
          newErrors.email = 'Please enter a valid email address';
        }
        if (!formData?.phone) newErrors.phone = 'Phone number is required';
        break;
      default:
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 5) {
        setCurrentStep(currentStep + 1);
      } else {
        onComplete(formData);
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Select Shipment Type</h3>
              <Select
                label="Shipment Type"
                placeholder="Choose your shipping method"
                options={shipmentTypes}
                value={formData?.shipmentType}
                onChange={(value) => handleInputChange('shipmentType', value)}
                error={errors?.shipmentType}
                required
              />
            </div>
            <div>
              <Select
                label="Service Level"
                placeholder="Choose delivery speed"
                options={serviceLevels}
                value={formData?.serviceLevel}
                onChange={(value) => handleInputChange('serviceLevel', value)}
                error={errors?.serviceLevel}
                required
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Origin Details</h3>
              <div className="space-y-4">
                <Select
                  label="Origin Country"
                  placeholder="Select country"
                  options={countries}
                  value={formData?.originCountry}
                  onChange={(value) => handleInputChange('originCountry', value)}
                  error={errors?.originCountry}
                  searchable
                  required
                />
                <Input
                  label="Origin City"
                  type="text"
                  placeholder="Enter city name"
                  value={formData?.originCity}
                  onChange={(e) => handleInputChange('originCity', e?.target?.value)}
                  error={errors?.originCity}
                  required
                />
                <Input
                  label="ZIP/Postal Code"
                  type="text"
                  placeholder="Enter postal code"
                  value={formData?.originZipCode}
                  onChange={(e) => handleInputChange('originZipCode', e?.target?.value)}
                />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Destination Details</h3>
              <div className="space-y-4">
                <Select
                  label="Destination Country"
                  placeholder="Select country"
                  options={countries}
                  value={formData?.destinationCountry}
                  onChange={(value) => handleInputChange('destinationCountry', value)}
                  error={errors?.destinationCountry}
                  searchable
                  required
                />
                <Input
                  label="Destination City"
                  type="text"
                  placeholder="Enter city name"
                  value={formData?.destinationCity}
                  onChange={(e) => handleInputChange('destinationCity', e?.target?.value)}
                  error={errors?.destinationCity}
                  required
                />
                <Input
                  label="ZIP/Postal Code"
                  type="text"
                  placeholder="Enter postal code"
                  value={formData?.destinationZipCode}
                  onChange={(e) => handleInputChange('destinationZipCode', e?.target?.value)}
                />
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Cargo Information</h3>
              <div className="space-y-4">
                <Select
                  label="Cargo Type"
                  placeholder="Select cargo type"
                  options={cargoTypes}
                  value={formData?.cargoType}
                  onChange={(value) => handleInputChange('cargoType', value)}
                  error={errors?.cargoType}
                  searchable
                  required
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Weight"
                    type="number"
                    placeholder="Enter weight"
                    value={formData?.weight}
                    onChange={(e) => handleInputChange('weight', e?.target?.value)}
                    error={errors?.weight}
                    required
                  />
                  <Select
                    label="Weight Unit"
                    options={weightUnits}
                    value={formData?.weightUnit}
                    onChange={(value) => handleInputChange('weightUnit', value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Dimensions (L × W × H) <span className="text-error">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-4">
                    <Input
                      type="number"
                      placeholder="Length"
                      value={formData?.dimensions?.length}
                      onChange={(e) => handleDimensionChange('length', e?.target?.value)}
                      error={errors?.length}
                    />
                    <Input
                      type="number"
                      placeholder="Width"
                      value={formData?.dimensions?.width}
                      onChange={(e) => handleDimensionChange('width', e?.target?.value)}
                      error={errors?.width}
                    />
                    <Input
                      type="number"
                      placeholder="Height"
                      value={formData?.dimensions?.height}
                      onChange={(e) => handleDimensionChange('height', e?.target?.value)}
                      error={errors?.height}
                    />
                  </div>
                </div>
                <Select
                  label="Dimension Unit"
                  options={dimensionUnits}
                  value={formData?.dimensionUnit}
                  onChange={(value) => handleInputChange('dimensionUnit', value)}
                />
                <Input
                  label="Number of Packages"
                  type="number"
                  placeholder="Enter quantity"
                  value={formData?.quantity}
                  onChange={(e) => handleInputChange('quantity', e?.target?.value)}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Cargo Value"
                    type="number"
                    placeholder="Enter value"
                    value={formData?.cargoValue}
                    onChange={(e) => handleInputChange('cargoValue', e?.target?.value)}
                  />
                  <Select
                    label="Currency"
                    options={currencies}
                    value={formData?.currency}
                    onChange={(value) => handleInputChange('currency', value)}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Additional Services</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Select any additional services you require for your shipment
              </p>
              <div className="space-y-4">
                <Checkbox
                  label="Cargo Insurance"
                  description="Protect your shipment against loss or damage"
                  checked={formData?.insurance}
                  onChange={(e) => handleInputChange('insurance', e?.target?.checked)}
                />
                <Checkbox
                  label="Customs Clearance"
                  description="We handle all customs documentation and procedures"
                  checked={formData?.customsClearance}
                  onChange={(e) => handleInputChange('customsClearance', e?.target?.checked)}
                />
                <Checkbox
                  label="Warehousing & Storage"
                  description="Secure storage facilities at origin or destination"
                  checked={formData?.warehousing}
                  onChange={(e) => handleInputChange('warehousing', e?.target?.checked)}
                />
                <Checkbox
                  label="Packaging Service"
                  description="Professional packaging for safe transport"
                  checked={formData?.packagingService}
                  onChange={(e) => handleInputChange('packagingService', e?.target?.checked)}
                />
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Contact Information</h3>
              <div className="space-y-4">
                <Input
                  label="Company Name"
                  type="text"
                  placeholder="Enter company name"
                  value={formData?.companyName}
                  onChange={(e) => handleInputChange('companyName', e?.target?.value)}
                  error={errors?.companyName}
                  required
                />
                <Input
                  label="Contact Name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData?.contactName}
                  onChange={(e) => handleInputChange('contactName', e?.target?.value)}
                  error={errors?.contactName}
                  required
                />
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="your.email@company.com"
                  value={formData?.email}
                  onChange={(e) => handleInputChange('email', e?.target?.value)}
                  error={errors?.email}
                  required
                />
                <Input
                  label="Phone Number"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={formData?.phone}
                  onChange={(e) => handleInputChange('phone', e?.target?.value)}
                  error={errors?.phone}
                  required
                />
                <Select
                  label="Preferred Contact Method"
                  options={contactMethods}
                  value={formData?.preferredContact}
                  onChange={(value) => handleInputChange('preferredContact', value)}
                />
                <Select
                  label="Urgency Level"
                  options={urgencyLevels}
                  value={formData?.urgency}
                  onChange={(value) => handleInputChange('urgency', value)}
                />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-lg p-6 md:p-8">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps?.map((step, index) => (
            <React.Fragment key={step?.number}>
              <div className="flex flex-col items-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                    currentStep >= step?.number
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {currentStep > step?.number ? (
                    <Icon name="Check" size={20} />
                  ) : (
                    <Icon name={step?.icon} size={20} />
                  )}
                </div>
                <span
                  className={`mt-2 text-xs font-medium hidden md:block ${
                    currentStep >= step?.number ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  {step?.title}
                </span>
              </div>
              {index < steps?.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-2 transition-all ${
                    currentStep > step?.number ? 'bg-accent' : 'bg-muted'
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      {/* Step Content */}
      <div className="min-h-[400px]">{renderStepContent()}</div>
      {/* Navigation Buttons */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentStep === 1}
          iconName="ChevronLeft"
          iconPosition="left"
        >
          Previous
        </Button>
        <div className="text-sm text-muted-foreground">
          Step {currentStep} of {steps?.length}
        </div>
        <Button
          variant="default"
          onClick={handleNext}
          iconName={currentStep === 5 ? 'Send' : 'ChevronRight'}
          iconPosition="right"
          className="bg-accent hover:bg-accent/90"
        >
          {currentStep === 5 ? 'Submit Quote' : 'Next'}
        </Button>
      </div>
    </div>
  );
};

export default QuoteWizard;