import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SustainabilityInitiatives = () => {
  const initiatives = [
  {
    title: "Carbon Neutral by 2030",
    description: "Committed to achieving net-zero carbon emissions across all operations through renewable energy adoption, fleet modernization, and carbon offset programs.",
    icon: "Leaf",
    metrics: [
    { label: "CO2 Reduction", value: "35%" },
    { label: "Green Energy", value: "60%" }],

    image: "https://images.unsplash.com/photo-1685905735715-6e16669143fd",
    imageAlt: "Wind turbines generating renewable energy in green field under blue sky with white clouds"
  },
  {
    title: "Eco-Friendly Fleet",
    description: "Transitioning to electric and hybrid vehicles for last-mile delivery, partnering with carriers using low-emission vessels and aircraft.",
    icon: "Truck",
    metrics: [
    { label: "Electric Vehicles", value: "45%" },
    { label: "Fuel Efficiency", value: "+28%" }],

    image: "https://images.unsplash.com/photo-1629016434401-716cfd8c22a6",
    imageAlt: "Modern electric delivery truck in white color parked at charging station with green trees in background"
  },
  {
    title: "Sustainable Packaging",
    description: "Implementing biodegradable materials, reducing plastic usage by 80%, and promoting reusable container programs for regular shipments.",
    icon: "Package",
    metrics: [
    { label: "Plastic Reduction", value: "80%" },
    { label: "Recycled Materials", value: "90%" }],

    image: "https://images.unsplash.com/photo-1628702112865-77f718dc76e0",
    imageAlt: "Eco-friendly cardboard boxes and biodegradable packaging materials arranged on wooden surface with green plants"
  },
  {
    title: "Green Warehousing",
    description: "Solar-powered facilities, LED lighting systems, rainwater harvesting, and waste reduction programs across all warehouse locations.",
    icon: "Warehouse",
    metrics: [
    { label: "Solar Power", value: "75%" },
    { label: "Waste Recycled", value: "85%" }],

    image: "https://images.unsplash.com/photo-1498827459907-4063c48428dc",
    imageAlt: "Modern warehouse building with solar panels on roof and green landscaping under bright sunny sky"
  }];


  const environmentalImpact = [
  {
    metric: "2.5M kg",
    label: "CO2 Emissions Reduced",
    icon: "CloudOff"
  },
  {
    metric: "15K+",
    label: "Trees Planted",
    icon: "Trees"
  },
  {
    metric: "500K+",
    label: "Plastic Bottles Saved",
    icon: "Recycle"
  },
  {
    metric: "100%",
    label: "Renewable Energy Goal",
    icon: "Zap"
  }];


  return (
    <section className="section-spacing bg-muted">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 bg-success/10 text-success rounded-full text-sm font-semibold mb-4">
            Environmental Responsibility
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Sustainability Initiatives
          </h2>
          <p className="text-lg text-muted-foreground">
            Leading the logistics industry toward a sustainable future through innovative green practices and measurable environmental impact.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {environmentalImpact?.map((item, index) =>
          <div
            key={index}
            className="card-elevated bg-card text-center hover:shadow-xl transition-all duration-300 fade-in">

              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name={item?.icon} size={32} color="var(--color-success)" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-2">
                {item?.metric}
              </div>
              <div className="text-sm text-muted-foreground">
                {item?.label}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-12">
          {initiatives?.map((initiative, index) =>
          <div
            key={index}
            className={`grid lg:grid-cols-2 gap-8 items-center ${
            index % 2 === 1 ? 'lg:grid-flow-dense' : ''}`
            }>

              <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''} slide-up`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                    <Icon name={initiative?.icon} size={24} color="var(--color-success)" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">
                    {initiative?.title}
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {initiative?.description}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {initiative?.metrics?.map((metric, idx) =>
                <div
                  key={idx}
                  className="p-4 bg-success/5 rounded-lg border border-success/20">

                      <div className="text-2xl font-bold text-success mb-1">
                        {metric?.value}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {metric?.label}
                      </div>
                    </div>
                )}
                </div>
              </div>

              <div className={`${index % 2 === 1 ? '' : 'lg:col-start-2'} fade-in`}>
                <div className="relative rounded-xl overflow-hidden shadow-lg h-80">
                  <Image
                  src={initiative?.image}
                  alt={initiative?.imageAlt}
                  className="w-full h-full object-cover" />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-16 bg-success/5 border border-success/20 rounded-2xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center flex-shrink-0">
              <Icon name="Target" size={40} color="white" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Our 2030 Sustainability Goals
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Achieve 100% carbon neutrality across all operations, transition to fully electric last-mile delivery fleet, eliminate single-use plastics from packaging, and power all facilities with renewable energy sources. We're committed to transparent reporting and continuous improvement in environmental stewardship.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default SustainabilityInitiatives;