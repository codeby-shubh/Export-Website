import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const CostCalculator = () => {
  const [calculation, setCalculation] = useState(null);
  const [formData, setFormData] = useState({
    serviceType: '',
    weight: '',
    origin: '',
    destination: '',
    cargoValue: ''
  });

  const serviceTypes = [
    { value: 'air-express', label: 'Air Freight - Express', rate: 8.5 },
    { value: 'air-standard', label: 'Air Freight - Standard', rate: 6.2 },
    { value: 'ocean-fcl', label: 'Ocean Freight - FCL', rate: 2.1 },
    { value: 'ocean-lcl', label: 'Ocean Freight - LCL', rate: 3.5 },
    { value: 'road', label: 'Road Transport', rate: 4.8 }
  ];

  const handleCalculate = () => {
    const service = serviceTypes?.find(s => s?.value === formData?.serviceType);
    if (!service || !formData?.weight) return;

    const baseRate = service?.rate * parseFloat(formData?.weight);
    const insurance = formData?.cargoValue ? parseFloat(formData?.cargoValue) * 0.02 : 0;
    const customs = 150;
    const handling = 75;
    const total = baseRate + insurance + customs + handling;

    setCalculation({
      baseRate: baseRate?.toFixed(2),
      insurance: insurance?.toFixed(2),
      customs: customs?.toFixed(2),
      handling: handling?.toFixed(2),
      total: total?.toFixed(2),
      transitTime: service?.value?.includes('air') ? '3-5 days' : service?.value?.includes('ocean') ? '20-30 days' : '7-10 days'
    });
  };

  return (
    <div className="bg-card rounded-xl shadow-lg p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
          <Icon name="Calculator" size={24} color="var(--color-accent)" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">Instant Cost Calculator</h2>
          <p className="text-sm text-muted-foreground">Get an estimated quote in seconds</p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <Select
            label="Service Type"
            placeholder="Select service"
            options={serviceTypes}
            value={formData?.serviceType}
            onChange={(value) => setFormData({ ...formData, serviceType: value })}
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Weight (kg)"
              type="number"
              placeholder="Enter weight"
              value={formData?.weight}
              onChange={(e) => setFormData({ ...formData, weight: e?.target?.value })}
              required
            />
            <Input
              label="Cargo Value (USD)"
              type="number"
              placeholder="Optional"
              value={formData?.cargoValue}
              onChange={(e) => setFormData({ ...formData, cargoValue: e?.target?.value })}
            />
          </div>

          <Input
            label="Origin"
            type="text"
            placeholder="City or Port"
            value={formData?.origin}
            onChange={(e) => setFormData({ ...formData, origin: e?.target?.value })}
            required
          />

          <Input
            label="Destination"
            type="text"
            placeholder="City or Port"
            value={formData?.destination}
            onChange={(e) => setFormData({ ...formData, destination: e?.target?.value })}
            required
          />

          <Button
            variant="default"
            fullWidth
            onClick={handleCalculate}
            iconName="Calculator"
            iconPosition="left"
            className="bg-accent hover:bg-accent/90"
          >
            Calculate Cost
          </Button>
        </div>

        <div className="bg-muted/30 rounded-lg p-6">
          {calculation ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-border">
                <h3 className="text-lg font-semibold text-foreground">Cost Breakdown</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon name="Clock" size={16} />
                  <span>{calculation?.transitTime}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Base Freight Rate</span>
                  <span className="font-semibold text-foreground">${calculation?.baseRate}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Cargo Insurance</span>
                  <span className="font-semibold text-foreground">${calculation?.insurance}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Customs Clearance</span>
                  <span className="font-semibold text-foreground">${calculation?.customs}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Handling Charges</span>
                  <span className="font-semibold text-foreground">${calculation?.handling}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t-2 border-accent">
                <span className="text-lg font-bold text-foreground">Total Estimated Cost</span>
                <span className="text-2xl font-bold text-accent">${calculation?.total}</span>
              </div>

              <div className="bg-info/10 rounded-lg p-4 mt-4">
                <div className="flex items-start gap-2">
                  <Icon name="Info" size={18} color="var(--color-info)" className="mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-foreground">
                    This is an estimated quote. Final pricing may vary based on actual cargo specifications, route conditions, and additional services required.
                  </p>
                </div>
              </div>

              <Button
                variant="outline"
                fullWidth
                iconName="FileText"
                iconPosition="left"
              >
                Request Detailed Quote
              </Button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-4">
                <Icon name="Calculator" size={32} color="var(--color-muted-foreground)" />
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">Ready to Calculate</h4>
              <p className="text-sm text-muted-foreground max-w-xs">
                Fill in the details on the left and click Calculate to get your instant cost estimate
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CostCalculator;