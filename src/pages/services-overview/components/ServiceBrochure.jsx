import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ServiceBrochure = () => {
  const brochures = [
    {
      title: "Air Freight Solutions",
      description: "Comprehensive guide to our express and standard air freight services",
      pages: 24,
      size: "3.2 MB",
      icon: "Plane",
      downloadUrl: "#"
    },
    {
      title: "Ocean Freight Services",
      description: "Complete overview of FCL and LCL ocean shipping solutions",
      pages: 32,
      size: "4.8 MB",
      icon: "Ship",
      downloadUrl: "#"
    },
    {
      title: "Customs & Compliance",
      description: "Expert guidance on international trade regulations and documentation",
      pages: 18,
      size: "2.1 MB",
      icon: "FileCheck",
      downloadUrl: "#"
    },
    {
      title: "Industry Solutions",
      description: "Specialized logistics services for automotive, electronics, and pharmaceuticals",
      pages: 28,
      size: "5.4 MB",
      icon: "Package",
      downloadUrl: "#"
    }
  ];

  return (
    <div className="bg-card rounded-xl shadow-lg p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Service Brochures & Resources</h2>
          <p className="text-muted-foreground">Download detailed information about our services</p>
        </div>
        <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
          Download All
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {brochures?.map((brochure, index) => (
          <div
            key={index}
            className="border border-border rounded-lg p-6 hover:border-accent hover:shadow-md transition-all duration-300 group"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                <Icon name={brochure?.icon} size={28} color="var(--color-accent)" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2">{brochure?.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{brochure?.description}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Icon name="FileText" size={14} />
                    <span>{brochure?.pages} pages</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Icon name="HardDrive" size={14} />
                    <span>{brochure?.size}</span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Download"
                  iconPosition="left"
                  className="text-accent hover:text-accent/80"
                >
                  Download PDF
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceBrochure;