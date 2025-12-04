import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ServicesPreview = () => {
  const services = [
  {
    id: 1,
    icon: "Ship",
    title: "Ocean Freight",
    description: "Cost-effective sea shipping solutions for large cargo volumes with full container load (FCL) and less than container load (LCL) options.",
    image: "https://images.unsplash.com/photo-1548411389-cf0398eb3fe2",
    imageAlt: "Large blue cargo ship loaded with colorful shipping containers sailing through calm ocean waters under clear blue sky",
    features: ["FCL & LCL Options", "Global Port Coverage", "Customs Clearance"]
  },
  {
    id: 2,
    icon: "Plane",
    title: "Air Freight",
    description: "Fast and reliable air cargo services for time-sensitive shipments with express delivery options and real-time tracking capabilities.",
    image: "https://images.unsplash.com/photo-1719243635204-c880a5bd7ef0",
    imageAlt: "White commercial cargo airplane taking off from airport runway during golden hour with landing gear visible",
    features: ["Express Delivery", "Temperature Control", "Priority Handling"]
  },
  {
    id: 3,
    icon: "Truck",
    title: "Ground Transportation",
    description: "Comprehensive land freight solutions including full truckload, less than truckload, and intermodal transportation services.",
    image: "https://images.unsplash.com/photo-1695222833131-54ee679ae8e5",
    imageAlt: "Red semi-truck with white trailer driving on modern highway through green countryside landscape",
    features: ["Door-to-Door Service", "Cross-Border Transport", "Warehousing"]
  },
  {
    id: 4,
    icon: "Package",
    title: "Customs Brokerage",
    description: "Expert customs clearance services ensuring smooth passage through international borders with full regulatory compliance.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_19126c266-1764670092970.png",
    imageAlt: "Professional customs officer in uniform reviewing shipping documents and cargo manifest at modern port facility",
    features: ["Documentation Support", "Duty Optimization", "Compliance Management"]
  }];


  return (
    <section className="section-spacing bg-muted">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12">

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Comprehensive Logistics Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From ocean freight to air cargo, we provide end-to-end logistics services tailored to your business needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12">
          {services?.map((service, index) =>
          <motion.div
            key={service?.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all group">

              <div className="relative h-48 overflow-hidden">
                <Image
                src={service?.image}
                alt={service?.imageAlt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />

                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                    <Icon name={service?.icon} size={24} color="white" />
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {service?.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {service?.description}
                </p>
                
                <div className="space-y-2 mb-4">
                  {service?.features?.map((feature, idx) =>
                <div key={idx} className="flex items-center gap-2">
                      <Icon name="Check" size={16} color="var(--color-accent)" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                )}
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center">

          <Link to="/services-overview">
            <Button
              variant="default"
              size="lg"
              className="bg-accent hover:bg-accent/90"
              iconName="ArrowRight"
              iconPosition="right">

              View All Services
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>);

};

export default ServicesPreview;