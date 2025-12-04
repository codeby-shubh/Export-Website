import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const IndustrySection = ({ industries }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {industries?.map((industry, index) => (
        <div
          key={index}
          className="bg-card rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
        >
          <div className="relative h-48 overflow-hidden">
            <img
              src={industry?.image}
              alt={industry?.imageAlt}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                  <Icon name={industry?.icon} size={20} color="white" />
                </div>
                <h3 className="text-lg font-bold text-white">{industry?.name}</h3>
              </div>
            </div>
          </div>

          <div className="p-6">
            <p className="text-muted-foreground mb-4 text-sm">{industry?.description}</p>

            <div className="space-y-2 mb-4">
              <h4 className="text-sm font-semibold text-foreground">Specialized Solutions:</h4>
              <ul className="space-y-1">
                {industry?.solutions?.map((solution, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Icon name="Check" size={16} color="var(--color-accent)" className="mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground">{solution}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border">
              <span className="text-xs text-muted-foreground">{industry?.projectsCompleted}+ Projects</span>
              <Button variant="ghost" size="sm" iconName="ArrowRight" iconPosition="right">
                View Details
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default IndustrySection;