import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CompanyCulture = () => {
  const coreValues = [
  {
    title: "Excellence in Service",
    description: "We pursue operational excellence in every shipment, ensuring reliability and quality that exceeds customer expectations.",
    icon: "Target"
  },
  {
    title: "Integrity & Trust",
    description: "We build lasting relationships through transparent communication, ethical practices, and unwavering commitment to our promises.",
    icon: "ShieldCheck"
  },
  {
    title: "Innovation Forward",
    description: "We embrace technology and creative solutions to continuously improve logistics efficiency and customer experience.",
    icon: "Lightbulb"
  },
  {
    title: "Global Collaboration",
    description: "We foster teamwork across borders, leveraging diverse perspectives to deliver comprehensive logistics solutions.",
    icon: "Users"
  },
  {
    title: "Sustainability Focus",
    description: "We prioritize environmental responsibility in all operations, working toward a greener future for global logistics.",
    icon: "Leaf"
  },
  {
    title: "Customer Partnership",
    description: "We view every client relationship as a partnership, dedicated to understanding and supporting their business growth.",
    icon: "Handshake"
  }];


  const employeeTestimonials = [
  {
    name: "Sarah Mitchell",
    position: "Operations Manager, Rotterdam",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_17d918e2b-1763301446194.png",
    imageAlt: "Professional woman with blonde hair in navy blazer smiling warmly in modern office environment",
    quote: "Working at GlobalForwarders has been transformative for my career. The company invests in employee development and creates opportunities for growth across international markets. I\'ve managed projects in five countries and learned from industry experts.",
    tenure: "8 years"
  },
  {
    name: "David Park",
    position: "Technology Lead, Singapore",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_15be4265d-1763301291596.png",
    imageAlt: "Professional Asian man with short black hair wearing white shirt and glasses in tech office setting",
    quote: "The innovation culture here is exceptional. We're encouraged to experiment with new technologies and propose solutions that improve operations. Leadership listens to ideas from all levels, making this truly collaborative environment.",
    tenure: "6 years"
  },
  {
    name: "Elena Rodriguez",
    position: "Customer Success Director, Miami",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_18d4825d1-1763293841178.png",
    imageAlt: "Professional Hispanic woman with long dark hair in burgundy business suit with confident smile",
    quote: "What sets GlobalForwarders apart is genuine commitment to work-life balance and employee wellbeing. The flexible work arrangements and comprehensive benefits allow me to excel professionally while maintaining personal priorities.",
    tenure: "5 years"
  }];


  const workplacePerks = [
  {
    title: "Professional Development",
    description: "Annual training budget, industry certifications, and leadership development programs",
    icon: "GraduationCap"
  },
  {
    title: "Global Opportunities",
    description: "International assignments, cross-border projects, and cultural exchange programs",
    icon: "Globe"
  },
  {
    title: "Comprehensive Benefits",
    description: "Health insurance, retirement plans, paid time off, and wellness programs",
    icon: "Heart"
  },
  {
    title: "Flexible Work",
    description: "Hybrid work options, flexible hours, and remote work capabilities",
    icon: "Clock"
  }];


  return (
    <section className="section-spacing bg-muted">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Culture & Values
          </h2>
          <p className="text-lg text-muted-foreground">
            Building a workplace where talented professionals thrive, innovate, and grow together in pursuit of logistics excellence.
          </p>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            Core Values That Guide Us
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues?.map((value, index) =>
            <div
              key={index}
              className="card-elevated bg-card hover:shadow-xl transition-all duration-300 group fade-in">

                <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Icon name={value?.icon} size={28} color="var(--color-accent)" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-3">
                  {value?.title}
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value?.description}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            Employee Voices
          </h3>
          <div className="grid lg:grid-cols-3 gap-8">
            {employeeTestimonials?.map((testimonial, index) =>
            <div
              key={index}
              className="card-elevated bg-card hover:shadow-xl transition-all duration-300 fade-in">

                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-16 h-16 flex-shrink-0">
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <Image
                      src={testimonial?.image}
                      alt={testimonial?.imageAlt}
                      className="w-full h-full object-cover" />

                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">
                      {testimonial?.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial?.position}
                    </p>
                    <p className="text-xs text-accent font-semibold">
                      {testimonial?.tenure} with company
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <Icon
                  name="Quote"
                  size={32}
                  color="var(--color-accent)"
                  className="opacity-20 mb-2" />

                  <p className="text-sm text-muted-foreground leading-relaxed italic">
                    "{testimonial?.quote}"
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center">
            Why Join Our Team
          </h3>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {workplacePerks?.map((perk, index) =>
            <div
              key={index}
              className="flex items-start gap-4 p-6 bg-primary-foreground/10 rounded-xl hover:bg-primary-foreground/15 transition-colors">

                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name={perk?.icon} size={24} color="white" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2">
                    {perk?.title}
                  </h4>
                  <p className="text-sm text-primary-foreground/80 leading-relaxed">
                    {perk?.description}
                  </p>
                </div>
              </div>
            )}
          </div>
          <div className="text-center">
            <a
              href="#careers"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-all">

              <Icon name="Briefcase" size={20} />
              Explore Career Opportunities
            </a>
          </div>
        </div>
      </div>
    </section>);

};

export default CompanyCulture;