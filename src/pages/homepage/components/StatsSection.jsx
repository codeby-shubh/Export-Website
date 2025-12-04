import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const StatsSection = () => {
  const stats = [
    {
      id: 1,
      icon: "Package",
      value: "500K+",
      label: "Shipments Handled",
      description: "Successfully delivered worldwide"
    },
    {
      id: 2,
      icon: "Globe",
      value: "150+",
      label: "Countries Served",
      description: "Global network coverage"
    },
    {
      id: 3,
      icon: "Users",
      value: "98%",
      label: "Customer Satisfaction",
      description: "Based on client feedback"
    },
    {
      id: 4,
      icon: "Award",
      value: "30+",
      label: "Years Experience",
      description: "Industry expertise since 1995"
    }
  ];

  return (
    <section className="section-spacing bg-background">
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats?.map((stat, index) => (
            <motion.div
              key={stat?.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card-elevated text-center hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name={stat?.icon} size={32} color="var(--color-accent)" />
              </div>
              <h3 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
                {stat?.value}
              </h3>
              <p className="text-lg font-semibold text-foreground mb-1">
                {stat?.label}
              </p>
              <p className="text-sm text-muted-foreground">
                {stat?.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;