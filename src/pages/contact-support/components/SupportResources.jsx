import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SupportResources = () => {
  const resources = [
    {
      id: 1,
      icon: "BookOpen",
      title: "Shipping Guides",
      description: "Comprehensive guides covering international shipping procedures, documentation requirements, and best practices",
      items: ["International Shipping 101", "Customs Documentation Guide", "Packaging Standards", "Hazmat Shipping Guide"],
      action: "Browse Guides"
    },
    {
      id: 2,
      icon: "FileText",
      title: "Forms & Templates",
      description: "Download essential shipping forms, customs declarations, and documentation templates",
      items: ["Commercial Invoice Template", "Packing List Form", "Power of Attorney", "Insurance Claim Form"],
      action: "Download Forms"
    },
    {
      id: 3,
      icon: "Globe",
      title: "Country Regulations",
      description: "Up-to-date information on import/export regulations, restrictions, and requirements by country",
      items: ["Import Restrictions Database", "Duty Calculator", "Trade Agreements", "Prohibited Items List"],
      action: "View Regulations"
    },
    {
      id: 4,
      icon: "Video",
      title: "Video Tutorials",
      description: "Step-by-step video guides on using our platform, preparing shipments, and tracking cargo",
      items: ["Platform Walkthrough", "Quote Request Tutorial", "Tracking System Guide", "Documentation Prep"],
      action: "Watch Videos"
    },
    {
      id: 5,
      icon: "Code",
      title: "API Documentation",
      description: "Technical documentation for developers integrating our logistics services into their systems",
      items: ["API Reference", "Integration Guide", "Code Examples", "Webhook Setup"],
      action: "View API Docs"
    },
    {
      id: 6,
      icon: "TrendingUp",
      title: "Industry Insights",
      description: "Market intelligence, trade trends, and logistics industry analysis to inform your business decisions",
      items: ["Monthly Market Report", "Trade Statistics", "Route Analysis", "Cost Trends"],
      action: "Read Insights"
    }
  ];

  return (
    <section className="section-spacing bg-background">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Support Resources & Documentation
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Access our comprehensive library of guides, templates, and tools to streamline your shipping operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources?.map((resource) => (
            <div
              key={resource?.id}
              className="card-elevated hover:shadow-xl transition-all duration-300 group flex flex-col"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Icon name={resource?.icon} size={24} color="var(--color-accent)" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {resource?.title}
                  </h3>
                </div>
              </div>

              <p className="text-muted-foreground mb-4 flex-grow">
                {resource?.description}
              </p>

              <div className="mb-4">
                <ul className="space-y-2">
                  {resource?.items?.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Icon name="Check" size={16} color="var(--color-accent)" className="mt-1 flex-shrink-0" />
                      <span className="text-sm text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                variant="outline"
                size="sm"
                iconName="ArrowRight"
                iconPosition="right"
                className="w-full mt-auto"
              >
                {resource?.action}
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-12 card-elevated bg-gradient-to-r from-primary to-secondary text-primary-foreground">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                <Icon name="Headphones" size={24} color="var(--color-accent)" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">
                  Need Personalized Assistance?
                </h3>
                <p className="text-primary-foreground/80">
                  Our support specialists are available 24/7 to help you with any questions or complex logistics challenges.
                </p>
              </div>
            </div>
            <Button
              variant="default"
              size="lg"
              iconName="MessageSquare"
              iconPosition="left"
              className="bg-accent hover:bg-accent/90 flex-shrink-0"
            >
              Contact Support
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportResources;