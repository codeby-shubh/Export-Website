import React, { useState } from 'react';

import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';


const CaseStudiesCarousel = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const caseStudies = [
  {
    id: 1,
    title: "Automotive Parts Distribution Optimization",
    client: "AutoParts International",
    industry: "Automotive",
    challenge: "Reducing transit times for time-sensitive automotive components across 15 countries",
    solution: "Implemented multi-modal transportation strategy with air-sea combination and regional distribution hubs",
    results: [
    "35% reduction in delivery times",
    "20% cost savings on logistics",
    "99.8% on-time delivery rate"],

    image: "https://images.unsplash.com/photo-1627308345262-0c66da5d071c",
    imageAlt: "Modern automotive manufacturing facility with robotic arms assembling car parts on production line with bright overhead lighting"
  },
  {
    id: 2,
    title: "Pharmaceutical Cold Chain Excellence",
    client: "PharmaCare Solutions",
    industry: "Healthcare",
    challenge: "Maintaining strict temperature control for sensitive pharmaceutical products during international transit",
    solution: "Deployed specialized temperature-controlled containers with real-time monitoring and backup cooling systems",
    results: [
    "100% temperature compliance",
    "Zero product loss incidents",
    "FDA audit approval rating"],

    image: "https://images.unsplash.com/photo-1707944745905-1ba3ef7c0c83",
    imageAlt: "Sterile pharmaceutical laboratory with scientist in white coat examining medicine vials in temperature controlled storage facility"
  },
  {
    id: 3,
    title: "Electronics Supply Chain Transformation",
    client: "TechGlobal Industries",
    industry: "Technology",
    challenge: "Managing complex supply chain for high-value electronics with multiple origin points and tight delivery windows",
    solution: "Created integrated logistics platform with predictive analytics and automated customs clearance",
    results: [
    "40% faster customs processing",
    "50% reduction in documentation errors",
    "Real-time visibility across supply chain"],

    image: "https://images.unsplash.com/photo-1579803167387-e9e0d40a9586",
    imageAlt: "High-tech electronics manufacturing floor with circuit boards and computer components being assembled by precision machinery"
  }];


  const handlePrevSlide = () => {
    setActiveSlide((prev) => prev === 0 ? caseStudies?.length - 1 : prev - 1);
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => prev === caseStudies?.length - 1 ? 0 : prev + 1);
  };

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
            Success Stories
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Discover how we've helped businesses overcome complex logistics challenges
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="relative">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-card rounded-lg overflow-hidden shadow-xl">

              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto overflow-hidden">
                  <Image
                    src={caseStudies?.[activeSlide]?.image}
                    alt={caseStudies?.[activeSlide]?.imageAlt}
                    className="w-full h-full object-cover" />

                  <div className="absolute top-4 left-4">
                    <span className="inline-block px-4 py-2 bg-accent text-accent-foreground text-sm font-semibold rounded-md">
                      {caseStudies?.[activeSlide]?.industry}
                    </span>
                  </div>
                </div>

                <div className="p-8 md:p-10">
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                    {caseStudies?.[activeSlide]?.title}
                  </h3>
                  
                  <div className="mb-6">
                    <p className="text-sm text-muted-foreground mb-1">Client</p>
                    <p className="text-lg font-semibold text-foreground">
                      {caseStudies?.[activeSlide]?.client}
                    </p>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                        <Icon name="AlertCircle" size={16} color="var(--color-accent)" />
                        Challenge
                      </p>
                      <p className="text-muted-foreground leading-relaxed">
                        {caseStudies?.[activeSlide]?.challenge}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                        <Icon name="Lightbulb" size={16} color="var(--color-accent)" />
                        Solution
                      </p>
                      <p className="text-muted-foreground leading-relaxed">
                        {caseStudies?.[activeSlide]?.solution}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                        <Icon name="TrendingUp" size={16} color="var(--color-accent)" />
                        Results
                      </p>
                      <ul className="space-y-2">
                        {caseStudies?.[activeSlide]?.results?.map((result, index) =>
                        <li key={index} className="flex items-start gap-2">
                            <Icon name="Check" size={16} color="var(--color-success)" className="mt-1 flex-shrink-0" />
                            <span className="text-muted-foreground">{result}</span>
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-4 pointer-events-none">
              <button
                onClick={handlePrevSlide}
                className="w-12 h-12 rounded-full bg-card shadow-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all pointer-events-auto"
                aria-label="Previous case study">

                <Icon name="ChevronLeft" size={24} />
              </button>
              <button
                onClick={handleNextSlide}
                className="w-12 h-12 rounded-full bg-card shadow-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all pointer-events-auto"
                aria-label="Next case study">

                <Icon name="ChevronRight" size={24} />
              </button>
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {caseStudies?.map((_, index) =>
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
              index === activeSlide ?
              'bg-accent w-8' : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'}`
              }
              aria-label={`Go to case study ${index + 1}`} />

            )}
          </div>
        </div>
      </div>
    </section>);

};

export default CaseStudiesCarousel;