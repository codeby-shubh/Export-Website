import React from 'react';
import Icon from '../../../components/AppIcon';

const CompanyTimeline = () => {
  const milestones = [
    {
      year: "1995",
      title: "Foundation & First Steps",
      description: "GlobalForwarders established in Miami, Florida, beginning operations with focus on Latin American trade routes and building foundational partnerships with major shipping lines.",
      icon: "Rocket"
    },
    {
      year: "2002",
      title: "European Expansion",
      description: "Opened regional headquarters in Rotterdam, Netherlands, expanding service network across European Union and establishing strategic partnerships with customs brokers.",
      icon: "Globe"
    },
    {
      year: "2008",
      title: "Asian Market Entry",
      description: "Launched operations in Shanghai and Singapore, creating comprehensive Asia-Pacific network and introducing specialized electronics and automotive logistics services.",
      icon: "TrendingUp"
    },
    {
      year: "2015",
      title: "Digital Transformation",
      description: "Implemented advanced tracking systems and launched customer portal, revolutionizing shipment visibility and introducing real-time documentation management platform.",
      icon: "Cpu"
    },
    {
      year: "2020",
      title: "Sustainability Initiative",
      description: "Committed to carbon-neutral operations by 2030, invested in green logistics solutions, and achieved ISO 14001 environmental management certification.",
      icon: "Leaf"
    },
    {
      year: "2025",
      title: "Innovation Leadership",
      description: "Reached 150+ countries served milestone, launched AI-powered logistics optimization platform, and expanded specialized pharmaceutical and cold chain capabilities.",
      icon: "Award"
    }
  ];

  return (
    <section className="section-spacing bg-background">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Journey of Excellence
          </h2>
          <p className="text-lg text-muted-foreground">
            Three decades of growth, innovation, and unwavering commitment to connecting businesses with global opportunities.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-accent/20 hidden lg:block" />
          
          <div className="space-y-12">
            {milestones?.map((milestone, index) => (
              <div
                key={milestone?.year}
                className={`relative grid lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 0 ? '' : 'lg:grid-flow-dense'
                }`}
              >
                <div
                  className={`${
                    index % 2 === 0 ? 'lg:text-right' : 'lg:col-start-2'
                  } fade-in`}
                >
                  <div className="inline-block px-4 py-2 bg-accent text-accent-foreground rounded-full text-sm font-bold mb-4">
                    {milestone?.year}
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">
                    {milestone?.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {milestone?.description}
                  </p>
                </div>

                <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-accent rounded-full items-center justify-center shadow-lg z-10">
                  <Icon name={milestone?.icon} size={28} color="white" />
                </div>

                <div
                  className={`${
                    index % 2 === 0 ? 'lg:col-start-2' : ''
                  } lg:hidden flex items-center gap-4`}
                >
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon name={milestone?.icon} size={24} color="white" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyTimeline;