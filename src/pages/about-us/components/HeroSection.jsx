import React from 'react';
import Image from '../../../components/AppImage';

const HeroSection = () => {
  return (
    <section className="relative bg-primary text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary to-primary" />
      </div>
      
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center py-20 lg:py-32">
          <div className="space-y-6 fade-in">
            <div className="inline-block px-4 py-2 bg-accent/20 rounded-full text-accent text-sm font-semibold">
              Trusted Since 1995
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Connecting Businesses to Global Markets
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed">
              For nearly three decades, GlobalForwarders has been the trusted partner for businesses expanding their international reach. We combine proven expertise with innovative solutions to deliver excellence across borders.
            </p>
            <div className="flex flex-wrap gap-8 pt-4">
              <div>
                <div className="text-4xl font-bold text-accent">150+</div>
                <div className="text-sm text-primary-foreground/70">Countries Served</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-accent">50K+</div>
                <div className="text-sm text-primary-foreground/70">Shipments Annually</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-accent">98%</div>
                <div className="text-sm text-primary-foreground/70">Client Satisfaction</div>
              </div>
            </div>
          </div>
          
          <div className="relative slide-up">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1724364552321-273783fc6934"
                alt="Modern cargo port with stacked shipping containers in blue and orange colors under clear sky with large cranes in background"
                className="w-full h-[500px] object-cover" />

              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default HeroSection;