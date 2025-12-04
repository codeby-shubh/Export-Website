import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const RouteCard = ({ route }) => {
  return (
    <div className="bg-card rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={route?.image}
          alt={route?.imageAlt}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-white">{route?.name}</h3>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              route?.status === 'Active' ? 'bg-success text-white' : 'bg-warning text-white'
            }`}>
              {route?.status}
            </span>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Icon name="MapPin" size={16} color="var(--color-accent)" />
            <span className="text-sm font-medium text-foreground">{route?.origin}</span>
          </div>
          <Icon name="ArrowRight" size={16} color="var(--color-muted-foreground)" />
          <div className="flex items-center gap-2">
            <Icon name="MapPin" size={16} color="var(--color-accent)" />
            <span className="text-sm font-medium text-foreground">{route?.destination}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Transit Time</p>
            <p className="text-sm font-semibold text-foreground">{route?.transitTime}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Frequency</p>
            <p className="text-sm font-semibold text-foreground">{route?.frequency}</p>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-xs text-muted-foreground mb-2">Available Services</p>
          <div className="flex flex-wrap gap-2">
            {route?.services?.map((service, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-muted text-xs font-medium text-foreground rounded"
              >
                {service}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center gap-2">
            <Icon name="Ship" size={16} color="var(--color-secondary)" />
            <span className="text-xs text-muted-foreground">{route?.carrier}</span>
          </div>
          <button className="text-sm font-semibold text-accent hover:text-accent/80 transition-colors flex items-center gap-1">
            View Details
            <Icon name="ChevronRight" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RouteCard;