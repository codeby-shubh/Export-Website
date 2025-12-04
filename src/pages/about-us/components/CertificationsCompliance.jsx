import React from 'react';
import Icon from '../../../components/AppIcon';


const CertificationsCompliance = () => {
  const certifications = [
    {
      name: "ISO 9001:2015",
      category: "Quality Management",
      description: "International standard for quality management systems ensuring consistent service delivery and continuous improvement.",
      icon: "Award",
      year: "Certified 2018"
    },
    {
      name: "ISO 14001:2015",
      category: "Environmental Management",
      description: "Environmental management system certification demonstrating commitment to sustainable logistics operations.",
      icon: "Leaf",
      year: "Certified 2020"
    },
    {
      name: "IATA Cargo Agent",
      category: "Air Freight",
      description: "International Air Transport Association accreditation for air cargo handling and documentation expertise.",
      icon: "Plane",
      year: "Certified 2016"
    },
    {
      name: "C-TPAT Certified",
      category: "Security",
      description: "Customs-Trade Partnership Against Terrorism certification ensuring highest security standards in supply chain.",
      icon: "Shield",
      year: "Certified 2019"
    },
    {
      name: "FMC Licensed",
      category: "Ocean Freight",
      description: "Federal Maritime Commission license for ocean transportation intermediary services in United States.",
      icon: "Ship",
      year: "Licensed 1995"
    },
    {
      name: "AEO Authorized",
      category: "Customs",
      description: "Authorized Economic Operator status providing simplified customs procedures and enhanced security partnership.",
      icon: "FileCheck",
      year: "Authorized 2021"
    }
  ];

  const securityProtocols = [
    {
      title: "24/7 Security Monitoring",
      description: "Round-the-clock surveillance and monitoring of all facilities and shipments with advanced security systems.",
      icon: "Eye"
    },
    {
      title: "Cargo Insurance Coverage",
      description: "Comprehensive insurance protection up to $10 million per shipment with leading global insurance providers.",
      icon: "ShieldCheck"
    },
    {
      title: "Data Encryption",
      description: "Bank-level 256-bit SSL encryption protecting all customer data and transaction information.",
      icon: "Lock"
    },
    {
      title: "Regulatory Compliance",
      description: "Full compliance with international trade regulations including GDPR, CCPA, and customs requirements.",
      icon: "Scale"
    }
  ];

  return (
    <section className="section-spacing bg-background">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Trust Through Certification
          </h2>
          <p className="text-lg text-muted-foreground">
            Our comprehensive certifications and security protocols demonstrate unwavering commitment to quality, safety, and regulatory compliance.
          </p>
        </div>

        <div className="mb-20">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            Industry Certifications
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications?.map((cert, index) => (
              <div
                key={index}
                className="card-elevated bg-card hover:shadow-xl transition-all duration-300 group fade-in"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                    <Icon name={cert?.icon} size={28} color="var(--color-accent)" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-foreground mb-1">
                      {cert?.name}
                    </h4>
                    <p className="text-sm text-accent font-semibold">
                      {cert?.category}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  {cert?.description}
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Icon name="Calendar" size={14} />
                  <span>{cert?.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center">
            Security & Compliance Protocols
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {securityProtocols?.map((protocol, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 bg-primary-foreground/10 rounded-xl hover:bg-primary-foreground/15 transition-colors"
              >
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name={protocol?.icon} size={24} color="white" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2">
                    {protocol?.title}
                  </h4>
                  <p className="text-sm text-primary-foreground/80 leading-relaxed">
                    {protocol?.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            All certifications are regularly audited and maintained to ensure continuous compliance with international standards. Documentation available upon request.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CertificationsCompliance;