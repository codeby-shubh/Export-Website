import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const GlobalOffices = () => {
  const [selectedRegion, setSelectedRegion] = useState('all');

  const offices = [
  {
    id: 1,
    region: "North America",
    city: "New York",
    country: "United States",
    address: "350 Fifth Avenue, Suite 7800\nNew York, NY 10118",
    phone: "+1 (212) 555-0145",
    email: "newyork@globalforwarders.com",
    hours: "Mon-Fri: 8:00 AM - 6:00 PM EST",
    image: "https://images.unsplash.com/photo-1595205230932-00bab863ef5e",
    imageAlt: "Modern glass skyscraper office building in New York City financial district with blue sky background",
    manager: "Sarah Johnson",
    managerTitle: "Regional Director"
  },
  {
    id: 2,
    region: "Europe",
    city: "Rotterdam",
    country: "Netherlands",
    address: "Wilhelminakade 173\n3072 AP Rotterdam",
    phone: "+31 (10) 555-0198",
    email: "rotterdam@globalforwarders.com",
    hours: "Mon-Fri: 9:00 AM - 5:00 PM CET",
    image: "https://images.unsplash.com/photo-1714453916224-d5f2a2e1d6d0",
    imageAlt: "Rotterdam port with large cargo ships and shipping containers at sunset with orange sky",
    manager: "Hans Mueller",
    managerTitle: "European Operations Head"
  },
  {
    id: 3,
    region: "Asia",
    city: "Singapore",
    country: "Singapore",
    address: "1 Maritime Square\n#09-01 HarbourFront Centre",
    phone: "+65 6555 0177",
    email: "singapore@globalforwarders.com",
    hours: "Mon-Fri: 8:30 AM - 5:30 PM SGT",
    image: "https://images.unsplash.com/photo-1564826297969-cae1b334c260",
    imageAlt: "Singapore modern skyline with Marina Bay Sands and financial district buildings at dusk",
    manager: "Li Wei Chen",
    managerTitle: "Asia Pacific Director"
  },
  {
    id: 4,
    region: "Middle East",
    city: "Dubai",
    country: "United Arab Emirates",
    address: "Jebel Ali Free Zone\nDubai, UAE",
    phone: "+971 4 555 0166",
    email: "dubai@globalforwarders.com",
    hours: "Sun-Thu: 8:00 AM - 5:00 PM GST",
    image: "https://images.unsplash.com/photo-1621130138537-801bd5b06770",
    imageAlt: "Dubai Jebel Ali port with massive cargo cranes and container ships during golden hour",
    manager: "Ahmed Al-Rashid",
    managerTitle: "Middle East Regional Manager"
  },
  {
    id: 5,
    region: "South America",
    city: "São Paulo",
    country: "Brazil",
    address: "Av. Paulista, 1374\nSão Paulo, SP 01310-100",
    phone: "+55 (11) 555-0188",
    email: "saopaulo@globalforwarders.com",
    hours: "Mon-Fri: 9:00 AM - 6:00 PM BRT",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1bba59a4d-1764670094648.png",
    imageAlt: "São Paulo cityscape with modern office towers and busy Paulista Avenue during daytime",
    manager: "Carlos Rodriguez",
    managerTitle: "South America Operations Lead"
  },
  {
    id: 6,
    region: "Africa",
    city: "Cape Town",
    country: "South Africa",
    address: "Victoria & Alfred Waterfront\nCape Town, 8001",
    phone: "+27 (21) 555-0155",
    email: "capetown@globalforwarders.com",
    hours: "Mon-Fri: 8:00 AM - 5:00 PM SAST",
    image: "https://images.unsplash.com/photo-1672871590488-a9aaa89689d0",
    imageAlt: "Cape Town harbor with Table Mountain in background and shipping containers in foreground",
    manager: "Thabo Mbeki",
    managerTitle: "Africa Regional Director"
  }];


  const regions = ['all', 'North America', 'Europe', 'Asia', 'Middle East', 'South America', 'Africa'];

  const filteredOffices = selectedRegion === 'all' ?
  offices :
  offices?.filter((office) => office?.region === selectedRegion);

  return (
    <section className="section-spacing bg-muted">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Global Offices
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            With offices strategically located across six continents, we provide local expertise with global reach.
          </p>

          <div className="flex flex-wrap justify-center gap-2">
            {regions?.map((region) =>
            <button
              key={region}
              onClick={() => setSelectedRegion(region)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              selectedRegion === region ?
              'bg-accent text-accent-foreground shadow-md' :
              'bg-card text-foreground hover:bg-muted-foreground/10'}`
              }>

                {region === 'all' ? 'All Regions' : region}
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOffices?.map((office) =>
          <div
            key={office?.id}
            className="card-elevated overflow-hidden hover:shadow-xl transition-all duration-300 group">

              <div className="relative h-48 overflow-hidden">
                <Image
                src={office?.image}
                alt={office?.imageAlt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />

                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold">
                  {office?.region}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-1">
                  {office?.city}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {office?.country}
                </p>

                <div className="space-y-3 mb-4">
                  <div className="flex items-start gap-2">
                    <Icon name="MapPin" size={16} color="var(--color-accent)" className="mt-1 flex-shrink-0" />
                    <p className="text-sm text-foreground whitespace-pre-line">
                      {office?.address}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Icon name="Phone" size={16} color="var(--color-accent)" className="flex-shrink-0" />
                    <a href={`tel:${office?.phone}`} className="text-sm text-foreground hover:text-accent transition-colors">
                      {office?.phone}
                    </a>
                  </div>

                  <div className="flex items-center gap-2">
                    <Icon name="Mail" size={16} color="var(--color-accent)" className="flex-shrink-0" />
                    <a href={`mailto:${office?.email}`} className="text-sm text-foreground hover:text-accent transition-colors">
                      {office?.email}
                    </a>
                  </div>

                  <div className="flex items-center gap-2">
                    <Icon name="Clock" size={16} color="var(--color-accent)" className="flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">
                      {office?.hours}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <p className="text-sm font-semibold text-foreground">
                    {office?.manager}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {office?.managerTitle}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default GlobalOffices;