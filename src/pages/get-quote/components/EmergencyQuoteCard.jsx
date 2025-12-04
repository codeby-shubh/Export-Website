import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmergencyQuoteCard = () => {
  return (
    <div className="bg-gradient-to-br from-error/10 to-warning/10 rounded-lg border-2 border-error/30 p-6">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-error/20 rounded-lg flex items-center justify-center flex-shrink-0">
          <Icon name="AlertCircle" size={24} color="var(--color-error)" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Need Urgent Shipping?
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            For time-critical shipments requiring immediate attention, our emergency response team is available 24/7 to provide expedited quotes and solutions.
          </p>
          <div className="space-y-3 mb-4">
            <div className="flex items-center gap-2 text-sm text-foreground">
              <Icon name="Clock" size={16} color="var(--color-accent)" />
              <span>Response within 30 minutes</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-foreground">
              <Icon name="Zap" size={16} color="var(--color-accent)" />
              <span>Priority handling and routing</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-foreground">
              <Icon name="Shield" size={16} color="var(--color-accent)" />
              <span>Dedicated emergency coordinator</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact-support">
              <Button
                variant="default"
                iconName="Phone"
                iconPosition="left"
                className="bg-error hover:bg-error/90"
              >
                Call Emergency Line
              </Button>
            </Link>
            <Button
              variant="outline"
              iconName="MessageSquare"
              iconPosition="left"
            >
              Live Chat Now
            </Button>
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground">
              Emergency hotline: <span className="font-semibold text-foreground">+1 (800) 555-RUSH</span> (Available 24/7)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyQuoteCard;