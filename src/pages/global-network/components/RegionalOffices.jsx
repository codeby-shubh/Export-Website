import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const RegionalOffices = () => {
  const [selectedRegion, setSelectedRegion] = useState('all');

  const offices = [
    {
      id: 1,
      region: 'North America',
      city: 'New York',
      country: 'USA',
      address: "1250 Broadway, Suite 2700, New York, NY 10001",
      phone: "+1 (212) 555-0100",
      email: "newyork@globalforwarders.com",
      manager: "Sarah Johnson",
      managerTitle: "Regional Director",
      specialties: ["E-commerce", "Automotive", "Technology"],
      operatingHours: "Mon-Fri: 8:00 AM - 6:00 PM EST"
    },
    {
      id: 2,
      region: 'North America',
      city: 'Los Angeles',
      country: 'USA',
      address: "555 West 5th Street, 35th Floor, Los Angeles, CA 90013",
      phone: "+1 (213) 555-0200",
      email: "losangeles@globalforwarders.com",
      manager: "Michael Chen",
      managerTitle: "Operations Manager",
      specialties: ["Entertainment", "Fashion", "Consumer Goods"],
      operatingHours: "Mon-Fri: 8:00 AM - 6:00 PM PST"
    },
    {
      id: 3,
      region: 'Europe',
      city: 'Rotterdam',
      country: 'Netherlands',
      address: "Wilhelminakade 173, 3072 AP Rotterdam",
      phone: "+31 10 555 0300",
      email: "rotterdam@globalforwarders.com",
      manager: "Hans van der Berg",
      managerTitle: "European Director",
      specialties: ["Pharmaceuticals", "Chemicals", "Industrial Equipment"],
      operatingHours: "Mon-Fri: 9:00 AM - 5:00 PM CET"
    },
    {
      id: 4,
      region: 'Europe',
      city: 'Hamburg',
      country: 'Germany',
      address: "Am Sandtorkai 50, 20457 Hamburg",
      phone: "+49 40 555 0400",
      email: "hamburg@globalforwarders.com",
      manager: "Klaus Schmidt",
      managerTitle: "Regional Manager",
      specialties: ["Automotive", "Machinery", "Food Products"],
      operatingHours: "Mon-Fri: 9:00 AM - 5:00 PM CET"
    },
    {
      id: 5,
      region: 'Asia Pacific',
      city: 'Singapore',
      country: 'Singapore',
      address: "1 Marina Boulevard, #28-00, Singapore 018989",
      phone: "+65 6555 0500",
      email: "singapore@globalforwarders.com",
      manager: "Li Wei Zhang",
      managerTitle: "Asia Pacific Director",
      specialties: ["Electronics", "Textiles", "Consumer Goods"],
      operatingHours: "Mon-Fri: 9:00 AM - 6:00 PM SGT"
    },
    {
      id: 6,
      region: 'Asia Pacific',
      city: 'Shanghai',
      country: 'China',
      address: "1000 Lujiazui Ring Road, Pudong, Shanghai 200120",
      phone: "+86 21 555 0600",
      email: "shanghai@globalforwarders.com",
      manager: "Wang Mei",
      managerTitle: "China Operations Director",
      specialties: ["Manufacturing", "Technology", "Retail"],
      operatingHours: "Mon-Fri: 9:00 AM - 6:00 PM CST"
    }
  ];

  const regions = ['all', 'North America', 'Europe', 'Asia Pacific'];

  const filteredOffices = selectedRegion === 'all' 
    ? offices 
    : offices?.filter(office => office?.region === selectedRegion);

  return (
    <div className="bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Regional Offices
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Local expertise with global reach. Our regional offices provide personalized service and deep market knowledge
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {regions?.map((region) => (
            <button
              key={region}
              onClick={() => setSelectedRegion(region)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                selectedRegion === region
                  ? 'bg-accent text-white shadow-md'
                  : 'bg-card text-foreground hover:bg-muted'
              }`}
            >
              {region === 'all' ? 'All Regions' : region}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOffices?.map((office) => (
            <div
              key={office?.id}
              className="bg-card rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="bg-gradient-to-r from-primary to-secondary p-6 text-white">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-2xl font-bold mb-1">{office?.city}</h3>
                    <p className="text-sm opacity-90">{office?.country}</p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Icon name="Building2" size={24} color="white" />
                  </div>
                </div>
                <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-semibold">
                  {office?.region}
                </span>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Icon name="MapPin" size={18} color="var(--color-accent)" className="mt-1 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">{office?.address}</p>
                </div>

                <div className="flex items-center gap-3">
                  <Icon name="Phone" size={18} color="var(--color-accent)" className="flex-shrink-0" />
                  <a href={`tel:${office?.phone}`} className="text-sm text-foreground hover:text-accent transition-colors">
                    {office?.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Icon name="Mail" size={18} color="var(--color-accent)" className="flex-shrink-0" />
                  <a href={`mailto:${office?.email}`} className="text-sm text-foreground hover:text-accent transition-colors">
                    {office?.email}
                  </a>
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <Icon name="User" size={18} color="var(--color-secondary)" className="flex-shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-foreground">{office?.manager}</p>
                      <p className="text-xs text-muted-foreground">{office?.managerTitle}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 mb-3">
                    <Icon name="Clock" size={18} color="var(--color-secondary)" className="mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-muted-foreground">{office?.operatingHours}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground mb-2">Specialties:</p>
                    <div className="flex flex-wrap gap-2">
                      {office?.specialties?.map((specialty, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RegionalOffices;