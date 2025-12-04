import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const InteractiveMap = () => {
  const [selectedRegion, setSelectedRegion] = useState(null);

  const regions = [
    {
      id: 'north-america',
      name: 'North America',
      offices: 12,
      routes: 45,
      partners: 28,
      coordinates: { top: '25%', left: '20%' },
      details: {
        mainOffice: 'New York, USA',
        coverage: 'USA, Canada, Mexico',
        transitTime: '2-5 days',
        specialization: 'E-commerce, Automotive, Technology'
      }
    },
    {
      id: 'europe',
      name: 'Europe',
      offices: 18,
      routes: 67,
      partners: 42,
      coordinates: { top: '20%', left: '50%' },
      details: {
        mainOffice: 'Rotterdam, Netherlands',
        coverage: 'EU27, UK, Switzerland, Norway',
        transitTime: '1-4 days',
        specialization: 'Pharmaceuticals, Luxury Goods, Industrial Equipment'
      }
    },
    {
      id: 'asia-pacific',
      name: 'Asia Pacific',
      offices: 24,
      routes: 89,
      partners: 56,
      coordinates: { top: '30%', left: '75%' },
      details: {
        mainOffice: 'Singapore',
        coverage: 'China, Japan, Korea, Southeast Asia, Australia',
        transitTime: '3-7 days',
        specialization: 'Electronics, Textiles, Consumer Goods'
      }
    },
    {
      id: 'middle-east',
      name: 'Middle East',
      offices: 8,
      routes: 34,
      partners: 19,
      coordinates: { top: '35%', left: '58%' },
      details: {
        mainOffice: 'Dubai, UAE',
        coverage: 'UAE, Saudi Arabia, Qatar, Kuwait',
        transitTime: '2-6 days',
        specialization: 'Oil & Gas, Construction Materials, Food Products'
      }
    },
    {
      id: 'south-america',
      name: 'South America',
      offices: 9,
      routes: 38,
      partners: 23,
      coordinates: { top: '55%', left: '28%' },
      details: {
        mainOffice: 'São Paulo, Brazil',
        coverage: 'Brazil, Argentina, Chile, Colombia',
        transitTime: '4-8 days',
        specialization: 'Agriculture, Mining, Manufacturing'
      }
    },
    {
      id: 'africa',
      name: 'Africa',
      offices: 6,
      routes: 28,
      partners: 15,
      coordinates: { top: '45%', left: '52%' },
      details: {
        mainOffice: 'Cape Town, South Africa',
        coverage: 'South Africa, Kenya, Nigeria, Egypt',
        transitTime: '5-10 days',
        specialization: 'Natural Resources, Agriculture, Consumer Goods'
      }
    }
  ];

  return (
    <div className="bg-card rounded-xl shadow-lg p-6 lg:p-8">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-foreground mb-2">Global Network Coverage</h3>
        <p className="text-muted-foreground">Click on any region to explore our local presence and capabilities</p>
      </div>
      <div className="relative w-full h-[400px] lg:h-[500px] bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg viewBox="0 0 1000 600" className="w-full h-full">
            <path d="M 100 150 Q 200 100 300 150 T 500 150 T 700 150 T 900 150" stroke="var(--color-border)" strokeWidth="1" fill="none" />
            <path d="M 100 250 Q 200 200 300 250 T 500 250 T 700 250 T 900 250" stroke="var(--color-border)" strokeWidth="1" fill="none" />
            <path d="M 100 350 Q 200 300 300 350 T 500 350 T 700 350 T 900 350" stroke="var(--color-border)" strokeWidth="1" fill="none" />
            <path d="M 100 450 Q 200 400 300 450 T 500 450 T 700 450 T 900 450" stroke="var(--color-border)" strokeWidth="1" fill="none" />
          </svg>
        </div>

        {regions?.map((region) => (
          <button
            key={region?.id}
            onClick={() => setSelectedRegion(region)}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
            style={{ top: region?.coordinates?.top, left: region?.coordinates?.left }}
            aria-label={`View ${region?.name} details`}
          >
            <div className="relative">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                selectedRegion?.id === region?.id 
                  ? 'bg-accent scale-125 shadow-xl' 
                  : 'bg-secondary hover:bg-accent hover:scale-110 shadow-md'
              }`}>
                <Icon name="MapPin" size={24} color="white" />
              </div>
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 whitespace-nowrap">
                <span className={`text-xs font-semibold px-2 py-1 rounded ${
                  selectedRegion?.id === region?.id 
                    ? 'bg-accent text-white' :'bg-card text-foreground opacity-0 group-hover:opacity-100'
                } transition-opacity duration-200`}>
                  {region?.name}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
      {selectedRegion && (
        <div className="mt-6 p-6 bg-muted rounded-lg border-l-4 border-accent">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h4 className="text-xl font-bold text-foreground mb-1">{selectedRegion?.name}</h4>
              <p className="text-sm text-muted-foreground">{selectedRegion?.details?.mainOffice}</p>
            </div>
            <button
              onClick={() => setSelectedRegion(null)}
              className="p-2 hover:bg-background rounded-md transition-colors"
              aria-label="Close region details"
            >
              <Icon name="X" size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Building2" size={20} color="var(--color-primary)" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{selectedRegion?.offices}</p>
                <p className="text-xs text-muted-foreground">Offices</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                <Icon name="Route" size={20} color="var(--color-secondary)" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{selectedRegion?.routes}</p>
                <p className="text-xs text-muted-foreground">Active Routes</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Icon name="Handshake" size={20} color="var(--color-accent)" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{selectedRegion?.partners}</p>
                <p className="text-xs text-muted-foreground">Partners</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <Icon name="Globe" size={16} color="var(--color-accent)" className="mt-1 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-foreground">Coverage Area</p>
                <p className="text-sm text-muted-foreground">{selectedRegion?.details?.coverage}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Icon name="Clock" size={16} color="var(--color-accent)" className="mt-1 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-foreground">Average Transit Time</p>
                <p className="text-sm text-muted-foreground">{selectedRegion?.details?.transitTime}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Icon name="Package" size={16} color="var(--color-accent)" className="mt-1 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-foreground">Specialization</p>
                <p className="text-sm text-muted-foreground">{selectedRegion?.details?.specialization}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InteractiveMap;