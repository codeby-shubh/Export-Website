import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    position: "Supply Chain Director",
    company: "TechGlobal Industries",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_138023b5c-1763301844903.png",
    imageAlt: "Professional woman with blonde hair in navy business suit smiling confidently in modern office setting with glass windows",
    content: "GlobalForwarders transformed our international logistics operations. Their attention to detail and proactive communication reduced our shipping delays by 40% in the first quarter alone.",
    rating: 5,
    industry: "Technology",
    shipments: "500+ shipments"
  },
  {
    id: 2,
    name: "Michael Chen",
    position: "Operations Manager",
    company: "AutoParts International",
    image: "https://images.unsplash.com/photo-1723990720514-65968a7d517b",
    imageAlt: "Asian businessman in gray suit and glasses standing in corporate office with arms crossed showing professional confidence",
    content: "The customs clearance expertise saved us countless hours and prevented costly delays. Their team handles complex documentation with remarkable efficiency and accuracy.",
    rating: 5,
    industry: "Automotive",
    shipments: "1000+ shipments"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    position: "Logistics Coordinator",
    company: "PharmaCare Solutions",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_16d92d732-1763296764294.png",
    imageAlt: "Hispanic woman with long dark hair in white blouse smiling warmly in bright modern office environment",
    content: "Temperature-controlled shipping for our pharmaceutical products requires precision. GlobalForwarders consistently delivers with zero compromises on quality and compliance.",
    rating: 5,
    industry: "Pharmaceuticals",
    shipments: "300+ shipments"
  }];


  const handlePrevious = () => {
    setActiveIndex((prev) => prev === 0 ? testimonials?.length - 1 : prev - 1);
  };

  const handleNext = () => {
    setActiveIndex((prev) => prev === testimonials?.length - 1 ? 0 : prev + 1);
  };

  return (
    <section className="section-spacing bg-background">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12">

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Hear from businesses that have transformed their logistics operations with our services
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="bg-card rounded-lg p-8 md:p-12 shadow-xl">

                <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-accent">
                      <Image
                        src={testimonials?.[activeIndex]?.image}
                        alt={testimonials?.[activeIndex]?.imageAlt}
                        className="w-full h-full object-cover" />

                    </div>
                  </div>

                  <div className="flex-1 text-center md:text-left">
                    <div className="flex justify-center md:justify-start gap-1 mb-4">
                      {[...Array(testimonials?.[activeIndex]?.rating)]?.map((_, i) =>
                      <Icon key={i} name="Star" size={20} color="var(--color-accent)" className="fill-current" />
                      )}
                    </div>

                    <blockquote className="text-lg md:text-xl text-foreground mb-6 leading-relaxed italic">
                      "{testimonials?.[activeIndex]?.content}"
                    </blockquote>

                    <div className="space-y-2">
                      <h4 className="text-xl font-bold text-foreground">
                        {testimonials?.[activeIndex]?.name}
                      </h4>
                      <p className="text-muted-foreground">
                        {testimonials?.[activeIndex]?.position} at {testimonials?.[activeIndex]?.company}
                      </p>
                      <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
                        <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                          <Icon name="Building" size={16} />
                          {testimonials?.[activeIndex]?.industry}
                        </span>
                        <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                          <Icon name="Package" size={16} />
                          {testimonials?.[activeIndex]?.shipments}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={handlePrevious}
                className="w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center hover:bg-accent/90 transition-colors shadow-md"
                aria-label="Previous testimonial">

                <Icon name="ChevronLeft" size={24} />
              </button>

              <div className="flex gap-2">
                {testimonials?.map((_, index) =>
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                  index === activeIndex ?
                  'bg-accent w-8' : 'bg-muted hover:bg-muted-foreground/30'}`
                  }
                  aria-label={`Go to testimonial ${index + 1}`} />

                )}
              </div>

              <button
                onClick={handleNext}
                className="w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center hover:bg-accent/90 transition-colors shadow-md"
                aria-label="Next testimonial">

                <Icon name="ChevronRight" size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default TestimonialsSection;