import React from 'react';
import Icon from '../../../components/AppIcon';

const EmergencySupport = () => {
  const emergencyContacts = [
    {
      id: 1,
      region: "North America",
      phone: "+1 (800) 555-0199",
      available: "24/7",
      responseTime: "15 minutes",
      languages: ["English", "Spanish", "French"]
    },
    {
      id: 2,
      region: "Europe",
      phone: "+44 (20) 555-0188",
      available: "24/7",
      responseTime: "15 minutes",
      languages: ["English", "German", "French", "Italian"]
    },
    {
      id: 3,
      region: "Asia Pacific",
      phone: "+65 6555 0177",
      available: "24/7",
      responseTime: "15 minutes",
      languages: ["English", "Mandarin", "Japanese", "Korean"]
    },
    {
      id: 4,
      region: "Middle East",
      phone: "+971 4 555 0166",
      available: "24/7",
      responseTime: "15 minutes",
      languages: ["English", "Arabic"]
    }
  ];

  const emergencyScenarios = [
    {
      id: 1,
      icon: "AlertTriangle",
      title: "Shipment Delay",
      description: "Critical cargo stuck in transit or customs",
      action: "Call emergency hotline for immediate escalation"
    },
    {
      id: 2,
      icon: "Package",
      title: "Damaged Cargo",
      description: "Report damage discovered during transit or delivery",
      action: "Document damage and contact claims department"
    },
    {
      id: 3,
      icon: "FileX",
      title: "Documentation Issues",
      description: "Missing or incorrect customs documentation",
      action: "Connect with customs specialist immediately"
    },
    {
      id: 4,
      icon: "Clock",
      title: "Time-Sensitive Delivery",
      description: "Urgent shipment requiring expedited handling",
      action: "Request priority routing and tracking"
    }
  ];

  return (
    <section className="section-spacing bg-error/5">
      <div className="container-custom">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-error/20 rounded-full mb-4">
            <Icon name="AlertCircle" size={32} color="var(--color-error)" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Emergency Support
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            For urgent shipment issues requiring immediate attention, our emergency response team is available 24/7 with guaranteed 15-minute response time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="card-elevated">
            <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <Icon name="Phone" size={24} color="var(--color-error)" />
              Emergency Hotlines
            </h3>
            <div className="space-y-4">
              {emergencyContacts?.map((contact) => (
                <div
                  key={contact?.id}
                  className="p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-foreground">{contact?.region}</h4>
                    <span className="text-xs bg-success text-success-foreground px-2 py-1 rounded-full">
                      {contact?.available}
                    </span>
                  </div>
                  <a
                    href={`tel:${contact?.phone}`}
                    className="text-xl font-bold text-error hover:text-error/80 transition-colors block mb-2"
                  >
                    {contact?.phone}
                  </a>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Icon name="Clock" size={14} />
                      <span>Response: {contact?.responseTime}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icon name="Languages" size={14} />
                      <span>{contact?.languages?.join(", ")}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-elevated">
            <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <Icon name="AlertTriangle" size={24} color="var(--color-warning)" />
              When to Call Emergency Support
            </h3>
            <div className="space-y-4">
              {emergencyScenarios?.map((scenario) => (
                <div
                  key={scenario?.id}
                  className="p-4 bg-muted rounded-lg"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-warning/20 rounded-lg flex items-center justify-center">
                      <Icon name={scenario?.icon} size={20} color="var(--color-warning)" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground mb-1">
                        {scenario?.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        {scenario?.description}
                      </p>
                      <p className="text-xs text-accent font-medium">
                        → {scenario?.action}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card-elevated bg-gradient-to-r from-error/10 to-warning/10 border-2 border-error/20">
          <div className="flex flex-col md:flex-row items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-error/20 rounded-lg flex items-center justify-center">
              <Icon name="Info" size={24} color="var(--color-error)" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-foreground mb-2">
                Important Information
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <Icon name="Check" size={16} color="var(--color-accent)" className="mt-0.5 flex-shrink-0" />
                  <span>Have your shipment tracking number ready when calling</span>
                </li>
                <li className="flex items-start gap-2">
                  <Icon name="Check" size={16} color="var(--color-accent)" className="mt-0.5 flex-shrink-0" />
                  <span>Emergency support is for urgent issues only - use standard channels for routine inquiries</span>
                </li>
                <li className="flex items-start gap-2">
                  <Icon name="Check" size={16} color="var(--color-accent)" className="mt-0.5 flex-shrink-0" />
                  <span>All emergency calls are recorded for quality assurance and training purposes</span>
                </li>
                <li className="flex items-start gap-2">
                  <Icon name="Check" size={16} color="var(--color-accent)" className="mt-0.5 flex-shrink-0" />
                  <span>For non-urgent matters, please use our standard support channels for faster resolution</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmergencySupport;