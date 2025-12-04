import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const HeroSection = () => {
  return (
    <section className="relative bg-primary overflow-hidden">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[600px] py-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-primary-foreground z-10">

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">

              Global Export Solutions
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg md:text-xl mb-8 text-primary-foreground/90 leading-relaxed">

              Your trusted partner in international freight forwarding and logistics. Delivering excellence across borders since 1995.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4">

              <Link to="/get-quote">
                <Button
                  variant="default"
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground w-full sm:w-auto"
                  iconName="ArrowRight"
                  iconPosition="right">

                  Get a Quote
                </Button>
              </Link>
              
              <Link to="/services-overview">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary w-full sm:w-auto"
                  iconName="Package"
                  iconPosition="left">

                  Our Services
                </Button>
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-6 mt-12 pt-8 border-t border-primary-foreground/20">

              <div className="flex items-center gap-2">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Image
                    src="https://img.rocket.new/generatedImages/rocket_gen_img_18d6d6aa7-1764670090460.png"
                    alt="ISO certification badge showing quality management system compliance for international logistics standards"
                    className="w-8 h-8 object-contain" />

                </div>
                <span className="text-sm font-medium">ISO Certified</span>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Image
                    src="https://img.rocket.new/generatedImages/rocket_gen_img_155b558c4-1764670096061.png"
                    alt="IATA accreditation emblem representing international air transport association membership and compliance"
                    className="w-8 h-8 object-contain" />

                </div>
                <span className="text-sm font-medium">IATA Accredited</span>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Image
                    src="https://img.rocket.new/generatedImages/rocket_gen_img_1be9e274c-1764670089278.png"
                    alt="FMC license certificate demonstrating federal maritime commission authorization for ocean freight services"
                    className="w-8 h-8 object-contain" />

                </div>
                <span className="text-sm font-medium">FMC Licensed</span>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative h-[400px] lg:h-[600px]">

            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent rounded-2xl" />
            <Image
              src="https://images.unsplash.com/photo-1728957832168-ba415d9df12e"
              alt="Modern shipping port with massive orange cargo containers stacked high and large blue port crane lifting container against clear sky at sunset"
              className="w-full h-full object-cover rounded-2xl shadow-2xl" />

          </motion.div>
        </div>
      </div>
    </section>);

};

export default HeroSection;