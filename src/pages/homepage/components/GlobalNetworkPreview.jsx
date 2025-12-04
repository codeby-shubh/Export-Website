import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const GlobalNetworkPreview = () => {
  const networkStats = [
    {
      id: 1,
      icon: "MapPin",
      value: "500+",
      label: "Global Offices",
      description: "Strategic locations worldwide"
    },
    {
      id: 2,
      icon: "Anchor",
      value: "200+",
      label: "Port Partnerships",
      description: "Major seaports coverage"
    },
    {
      id: 3,
      icon: "Plane",
      value: "150+",
      label: "Airport Connections",
      description: "Air cargo facilities"
    },
    {
      id: 4,
      icon: "Users",
      value: "5000+",
      label: "Partner Network",
      description: "Trusted logistics partners"
    }
  ];

  const regions = [
    {
      id: 1,
      name: "North America",
      countries: 3,
      offices: 85,
      color: "bg-blue-500"
    },
    {
      id: 2,
      name: "Europe",
      countries: 28,
      offices: 120,
      color: "bg-green-500"
    },
    {
      id: 3,
      name: "Asia Pacific",
      countries: 45,
      offices: 180,
      color: "bg-orange-500"
    },
    {
      id: 4,
      name: "Middle East & Africa",
      countries: 35,
      offices: 65,
      color: "bg-purple-500"
    },
    {
      id: 5,
      name: "Latin America",
      countries: 18,
      offices: 50,
      color: "bg-red-500"
    }
  ];

  return (
    <section className="section-spacing bg-primary text-primary-foreground">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Our Global Network
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-3xl mx-auto">
            Connected to every major trade route and commercial hub worldwide
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {networkStats?.map((stat, index) => (
            <motion.div
              key={stat?.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-6 text-center hover:bg-primary-foreground/20 transition-colors"
            >
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name={stat?.icon} size={24} color="var(--color-accent)" />
              </div>
              <h3 className="text-3xl font-bold mb-2">{stat?.value}</h3>
              <p className="text-lg font-semibold mb-1">{stat?.label}</p>
              <p className="text-sm text-primary-foreground/70">{stat?.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-card rounded-lg p-8 md:p-10 mb-8"
        >
          <h3 className="text-2xl font-bold text-foreground mb-6 text-center">
            Regional Coverage
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {regions?.map((region, index) => (
              <motion.div
                key={region?.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-muted rounded-lg p-4 hover:shadow-lg transition-shadow"
              >
                <div className={`w-3 h-3 ${region?.color} rounded-full mb-3`} />
                <h4 className="text-lg font-bold text-foreground mb-2">
                  {region?.name}
                </h4>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Icon name="Globe" size={14} />
                    {region?.countries} Countries
                  </p>
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Icon name="Building" size={14} />
                    {region?.offices} Offices
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Link to="/global-network">
            <Button
              variant="default"
              size="lg"
              className="bg-accent hover:bg-accent/90"
              iconName="Map"
              iconPosition="right"
            >
              Explore Interactive Map
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default GlobalNetworkPreview;