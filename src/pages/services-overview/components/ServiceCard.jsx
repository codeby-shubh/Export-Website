import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ServiceCard = ({ service, onLearnMore }) => {
  return (
    <div className="bg-card rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={service?.image}
          alt={service?.imageAlt}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
              <Icon name={service?.icon} size={24} color="white" />
            </div>
            <h3 className="text-xl font-bold text-white">{service?.title}</h3>
          </div>
        </div>
      </div>
      <div className="p-6">
        <p className="text-muted-foreground mb-4 line-clamp-3">{service?.description}</p>
        
        <div className="space-y-3 mb-6">
          {service?.features?.map((feature, index) => (
            <div key={index} className="flex items-start gap-2">
              <Icon name="Check" size={18} color="var(--color-accent)" className="mt-0.5 flex-shrink-0" />
              <span className="text-sm text-foreground">{feature}</span>
            </div>
          ))}
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center gap-2">
            <Icon name="Clock" size={16} color="var(--color-muted-foreground)" />
            <span className="text-sm text-muted-foreground">{service?.transitTime}</span>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            iconName="ArrowRight" 
            iconPosition="right"
            onClick={() => onLearnMore(service)}
          >
            Learn More
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;