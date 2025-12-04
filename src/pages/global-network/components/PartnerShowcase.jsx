import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const PartnerShowcase = () => {
  const partners = [
  {
    id: 1,
    name: "Maersk Line",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_13f365b98-1764670089098.png",
    logoAlt: "Maersk Line shipping company logo with blue and white corporate branding on modern office building",
    type: "Ocean Carrier",
    coverage: "Global",
    services: "FCL, LCL, Reefer",
    partnership: "Since 2005"
  },
  {
    id: 2,
    name: "DHL Global Forwarding",
    logo: "https://images.unsplash.com/photo-1635608485985-888e17bbbf73",
    logoAlt: "DHL Global Forwarding yellow and red branded delivery truck at modern logistics warehouse facility",
    type: "Air Freight",
    coverage: "220+ Countries",
    services: "Express, Standard, Charter",
    partnership: "Since 2008"
  },
  {
    id: 3,
    name: "CMA CGM Group",
    logo: "https://images.unsplash.com/photo-1615287419656-feab0a009516",
    logoAlt: "CMA CGM Group massive blue container ship loaded with colorful shipping containers at sea port",
    type: "Ocean Carrier",
    coverage: "420 Ports",
    services: "Container, Bulk, RoRo",
    partnership: "Since 2010"
  },
  {
    id: 4,
    name: "Kuehne + Nagel",
    logo: "https://images.unsplash.com/photo-1681024223008-b815c430c4e8",
    logoAlt: "Kuehne + Nagel modern logistics center with white trucks and blue corporate signage at loading dock",
    type: "Logistics Provider",
    coverage: "100+ Countries",
    services: "Sea, Air, Road, Rail",
    partnership: "Since 2012"
  },
  {
    id: 5,
    name: "Hapag-Lloyd",
    logo: "https://images.unsplash.com/photo-1694196611589-c724030dd191",
    logoAlt: "Hapag-Lloyd orange and white container ship with stacked containers sailing through blue ocean waters",
    type: "Ocean Carrier",
    coverage: "600 Ports",
    services: "Container, Project Cargo",
    partnership: "Since 2007"
  },
  {
    id: 6,
    name: "DB Schenker",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_11b8ed641-1764670094445.png",
    logoAlt: "DB Schenker red and white branded freight train with multiple cargo cars at railway logistics terminal",
    type: "Rail & Road",
    coverage: "Europe, Asia",
    services: "Intermodal, Warehousing",
    partnership: "Since 2015"
  }];


  return (
    <div className="bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Our Global Partners
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Strategic partnerships with world-leading carriers and logistics providers ensure reliable service across every route
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {partners?.map((partner) =>
          <div
            key={partner?.id}
            className="bg-card rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">

              <div className="relative h-32 bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center overflow-hidden">
                <Image
                src={partner?.logo}
                alt={partner?.logoAlt}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />

              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-1">{partner?.name}</h3>
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-accent/10 text-accent text-xs font-semibold rounded">
                      <Icon name="Award" size={12} />
                      {partner?.type}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Icon name="Globe" size={16} color="var(--color-secondary)" />
                    <div>
                      <p className="text-xs text-muted-foreground">Coverage</p>
                      <p className="text-sm font-semibold text-foreground">{partner?.coverage}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Icon name="Package" size={16} color="var(--color-secondary)" />
                    <div>
                      <p className="text-xs text-muted-foreground">Services</p>
                      <p className="text-sm font-semibold text-foreground">{partner?.services}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Icon name="Handshake" size={16} color="var(--color-secondary)" />
                    <div>
                      <p className="text-xs text-muted-foreground">Partnership</p>
                      <p className="text-sm font-semibold text-foreground">{partner?.partnership}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>);

};

export default PartnerShowcase;