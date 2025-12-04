import React from 'react';
import Icon from '../../../components/AppIcon';


const AwardsRecognition = () => {
  const awards = [
    {
      year: "2024",
      title: "Global Logistics Excellence Award",
      organization: "International Freight Forwarders Association",
      description: "Recognized for outstanding service quality and innovation in international freight forwarding operations.",
      icon: "Trophy",
      category: "Industry Excellence"
    },
    {
      year: "2024",
      title: "Sustainability Leadership Award",
      organization: "Green Logistics Council",
      description: "Honored for pioneering environmental initiatives and commitment to carbon-neutral logistics operations.",
      icon: "Leaf",
      category: "Environmental"
    },
    {
      year: "2023",
      title: "Technology Innovation Award",
      organization: "Supply Chain Technology Forum",
      description: "Awarded for implementing AI-powered tracking systems and digital transformation in logistics management.",
      icon: "Cpu",
      category: "Technology"
    },
    {
      year: "2023",
      title: "Customer Service Excellence",
      organization: "Logistics Customer Satisfaction Institute",
      description: "Achieved highest customer satisfaction ratings in freight forwarding industry for third consecutive year.",
      icon: "Star",
      category: "Service Quality"
    },
    {
      year: "2022",
      title: "Best Employer in Logistics",
      organization: "Global HR Excellence Awards",
      description: "Recognized for exceptional workplace culture, employee development programs, and diversity initiatives.",
      icon: "Users",
      category: "Workplace"
    },
    {
      year: "2022",
      title: "Safety & Security Excellence",
      organization: "International Cargo Security Council",
      description: "Commended for maintaining highest safety standards and zero security incidents across global operations.",
      icon: "Shield",
      category: "Safety"
    }
  ];

  const mediaFeatures = [
    {
      publication: "Forbes",
      title: "Top 50 Logistics Companies to Watch",
      date: "November 2024",
      icon: "Newspaper"
    },
    {
      publication: "Supply Chain Quarterly",
      title: "Digital Transformation Leaders",
      date: "September 2024",
      icon: "BookOpen"
    },
    {
      publication: "Logistics Management",
      title: "Sustainability Pioneers in Freight",
      date: "July 2024",
      icon: "FileText"
    },
    {
      publication: "Trade Finance Global",
      title: "Innovation in International Trade",
      date: "May 2024",
      icon: "TrendingUp"
    }
  ];

  return (
    <section className="section-spacing bg-background">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Awards & Recognition
          </h2>
          <p className="text-lg text-muted-foreground">
            Industry accolades and media recognition highlighting our commitment to excellence, innovation, and customer satisfaction.
          </p>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            Industry Awards
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {awards?.map((award, index) => (
              <div
                key={index}
                className="card-elevated bg-card hover:shadow-xl transition-all duration-300 group fade-in"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <Icon name={award?.icon} size={28} color="var(--color-accent)" />
                  </div>
                  <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-bold rounded-full">
                    {award?.year}
                  </span>
                </div>
                <div className="mb-2">
                  <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">
                    {award?.category}
                  </span>
                </div>
                <h4 className="text-lg font-bold text-foreground mb-2">
                  {award?.title}
                </h4>
                <p className="text-sm text-accent font-semibold mb-3">
                  {award?.organization}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {award?.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center">
            Media Features & Press Coverage
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {mediaFeatures?.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 bg-primary-foreground/10 rounded-xl hover:bg-primary-foreground/15 transition-colors"
              >
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name={feature?.icon} size={24} color="white" />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-primary-foreground/70 mb-1">
                    {feature?.publication}
                  </div>
                  <h4 className="text-lg font-bold mb-2">
                    {feature?.title}
                  </h4>
                  <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
                    <Icon name="Calendar" size={14} />
                    <span>{feature?.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-4 bg-success/10 border border-success/20 rounded-xl">
            <Icon name="Award" size={24} color="var(--color-success)" />
            <p className="text-sm text-foreground font-semibold">
              Recognized as Top 10 Global Freight Forwarders for 5 consecutive years
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AwardsRecognition;