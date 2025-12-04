import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ContactMethods = () => {
  const contactMethods = [
    {
      id: 1,
      icon: "Phone",
      title: "Emergency Hotline",
      description: "For urgent shipment issues requiring immediate attention",
      details: "+1 (800) 555-0199",
      subDetails: "Available 24/7 with guaranteed 15-minute response",
      action: "Call Now",
      variant: "default"
    },
    {
      id: 2,
      icon: "MessageSquare",
      title: "Live Chat",
      description: "Connect with logistics specialists in real-time",
      details: "Average response time: 2 minutes",
      subDetails: "Available in 12 languages",
      action: "Start Chat",
      variant: "outline"
    },
    {
      id: 3,
      icon: "Mail",
      title: "Email Support",
      description: "For detailed inquiries and documentation requests",
      details: "support@globalforwarders.com",
      subDetails: "Response within 4 business hours",
      action: "Send Email",
      variant: "outline"
    },
    {
      id: 4,
      icon: "Video",
      title: "Video Consultation",
      description: "Schedule a virtual meeting for complex logistics planning",
      details: "30-60 minute sessions",
      subDetails: "Book with senior logistics consultants",
      action: "Schedule Call",
      variant: "outline"
    }
  ];

  return (
    <section className="section-spacing bg-background">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Choose Your Preferred Contact Method
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We offer multiple ways to reach our support team. Select the option that works best for your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contactMethods?.map((method) => (
            <div
              key={method?.id}
              className="card-elevated hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Icon name={method?.icon} size={28} color="var(--color-accent)" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {method?.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {method?.description}
                  </p>
                  
                  <div className="space-y-2 mb-4">
                    <p className="text-sm font-medium text-foreground">
                      {method?.details}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {method?.subDetails}
                    </p>
                  </div>
                  
                  <Button 
                    variant={method?.variant}
                    size="sm"
                    iconName="ArrowRight"
                    iconPosition="right"
                    className="w-full sm:w-auto"
                  >
                    {method?.action}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactMethods;