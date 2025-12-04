import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const LiveShipmentTracker = () => {
  const [activeShipments, setActiveShipments] = useState([]);

  const shipmentData = [
    {
      id: "GF-2025-001234",
      origin: "Shanghai, China",
      destination: "Los Angeles, USA",
      status: "In Transit",
      progress: 65,
      vessel: "MSC Gülsün",
      eta: "Dec 08, 2025",
      cargo: "Electronics",
      lastUpdate: "2 hours ago"
    },
    {
      id: "GF-2025-001235",
      origin: "Rotterdam, Netherlands",
      destination: "New York, USA",
      status: "Loading",
      progress: 15,
      vessel: "Ever Given",
      eta: "Dec 15, 2025",
      cargo: "Automotive Parts",
      lastUpdate: "30 minutes ago"
    },
    {
      id: "GF-2025-001236",
      origin: "Singapore",
      destination: "Hamburg, Germany",
      status: "In Transit",
      progress: 82,
      vessel: "CMA CGM Antoine",
      eta: "Dec 05, 2025",
      cargo: "Consumer Goods",
      lastUpdate: "1 hour ago"
    },
    {
      id: "GF-2025-001237",
      origin: "Dubai, UAE",
      destination: "Mumbai, India",
      status: "Customs Clearance",
      progress: 95,
      vessel: "Maersk Essen",
      eta: "Dec 03, 2025",
      cargo: "Machinery",
      lastUpdate: "15 minutes ago"
    }
  ];

  useEffect(() => {
    setActiveShipments(shipmentData);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'In Transit':
        return 'bg-secondary text-white';
      case 'Loading':
        return 'bg-warning text-white';
      case 'Customs Clearance':
        return 'bg-accent text-white';
      default:
        return 'bg-muted text-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'In Transit':
        return 'Ship';
      case 'Loading':
        return 'Package';
      case 'Customs Clearance':
        return 'FileCheck';
      default:
        return 'Clock';
    }
  };

  return (
    <div className="bg-card rounded-xl shadow-lg p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-2">Live Shipment Tracking</h3>
          <p className="text-muted-foreground">Real-time updates on active shipments across our global network</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-success/10 rounded-lg">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
          <span className="text-sm font-semibold text-success">Live</span>
        </div>
      </div>
      <div className="space-y-4">
        {activeShipments?.map((shipment) => (
          <div
            key={shipment?.id}
            className="bg-muted rounded-lg p-5 hover:shadow-md transition-all duration-300"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getStatusColor(shipment?.status)}`}>
                  <Icon name={getStatusIcon(shipment?.status)} size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground mb-1">{shipment?.id}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{shipment?.origin}</span>
                    <Icon name="ArrowRight" size={14} />
                    <span>{shipment?.destination}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(shipment?.status)}`}>
                  {shipment?.status}
                </span>
                <span className="text-xs text-muted-foreground">{shipment?.lastUpdate}</span>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-foreground">Progress</span>
                <span className="text-xs font-bold text-accent">{shipment?.progress}%</span>
              </div>
              <div className="w-full h-2 bg-background rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-secondary to-accent transition-all duration-500"
                  style={{ width: `${shipment?.progress}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex items-center gap-2">
                <Icon name="Ship" size={16} color="var(--color-secondary)" />
                <div>
                  <p className="text-xs text-muted-foreground">Vessel</p>
                  <p className="text-sm font-semibold text-foreground">{shipment?.vessel}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Calendar" size={16} color="var(--color-secondary)" />
                <div>
                  <p className="text-xs text-muted-foreground">ETA</p>
                  <p className="text-sm font-semibold text-foreground">{shipment?.eta}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Package" size={16} color="var(--color-secondary)" />
                <div>
                  <p className="text-xs text-muted-foreground">Cargo Type</p>
                  <p className="text-sm font-semibold text-foreground">{shipment?.cargo}</p>
                </div>
              </div>
              <div className="flex items-center justify-end">
                <button className="text-sm font-semibold text-accent hover:text-accent/80 transition-colors flex items-center gap-1">
                  Track Details
                  <Icon name="ExternalLink" size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-3xl font-bold text-accent mb-1">247</p>
            <p className="text-sm text-muted-foreground">Active Shipments</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-secondary mb-1">89</p>
            <p className="text-sm text-muted-foreground">Vessels Tracked</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-success mb-1">98.5%</p>
            <p className="text-sm text-muted-foreground">On-Time Delivery</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-primary mb-1">156</p>
            <p className="text-sm text-muted-foreground">Ports Connected</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveShipmentTracker;