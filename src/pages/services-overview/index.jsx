import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '../../components/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ServiceCard from './components/ServiceCard';
import ServiceComparison from './components/ServiceComparison';
import ServiceBuilder from './components/ServiceBuilder';
import IndustrySection from './components/IndustrySection';
import CostCalculator from './components/CostCalculator';
import ServiceBrochure from './components/ServiceBrochure';

const ServicesOverview = () => {
  const [activeTab, setActiveTab] = useState('all');

  const services = [
  {
    id: 1,
    title: "Air Freight Express",
    description: "Fast and reliable air cargo services for time-sensitive shipments. Our express air freight solutions ensure your goods reach their destination quickly and safely with real-time tracking and priority handling.",
    image: "https://images.unsplash.com/photo-1727425356283-f15b52430bcc",
    imageAlt: "Large white cargo airplane with red tail markings on airport tarmac during sunset with dramatic orange sky",
    icon: "Plane",
    transitTime: "3-5 days",
    features: [
    "Priority boarding and handling",
    "Real-time GPS tracking",
    "Temperature-controlled options",
    "Customs pre-clearance"],

    comparisonData: {
      transitTime: "3-5 days",
      costEfficiency: "Premium",
      tracking: true,
      insurance: true,
      customsClearance: true,
      doorToDoor: true,
      support: true
    }
  },
  {
    id: 2,
    title: "Ocean Freight FCL",
    description: "Full Container Load services for large-volume shipments. Cost-effective ocean freight solutions with dedicated containers, flexible scheduling, and comprehensive port-to-port or door-to-door delivery options.",
    image: "https://images.unsplash.com/photo-1600450044893-9151237e541f",
    imageAlt: "Massive blue container ship loaded with hundreds of colorful shipping containers sailing through calm ocean waters",
    icon: "Ship",
    transitTime: "20-30 days",
    features: [
    "Dedicated container space",
    "Cost-effective for bulk cargo",
    "Multiple container sizes",
    "Port-to-port or door-to-door"],

    comparisonData: {
      transitTime: "20-30 days",
      costEfficiency: "Excellent",
      tracking: true,
      insurance: true,
      customsClearance: true,
      doorToDoor: true,
      support: true
    }
  },
  {
    id: 3,
    title: "Road Transport",
    description: "Flexible ground transportation for regional and cross-border deliveries. Our extensive road network ensures efficient last-mile delivery with real-time tracking and flexible scheduling options.",
    image: "https://images.unsplash.com/photo-1611594603314-5b992736595c",
    imageAlt: "Red semi-truck with white trailer driving on modern highway with clear blue sky and green landscape",
    icon: "Truck",
    transitTime: "5-10 days",
    features: [
    "Door-to-door delivery",
    "Flexible scheduling",
    "Regional expertise",
    "Last-mile solutions"],

    comparisonData: {
      transitTime: "5-10 days",
      costEfficiency: "Good",
      tracking: true,
      insurance: true,
      customsClearance: true,
      doorToDoor: true,
      support: true
    }
  },
  {
    id: 4,
    title: "Rail Freight",
    description: "Eco-friendly rail transport for sustainable logistics. Our rail freight services offer an environmentally conscious alternative with competitive pricing and reliable schedules for continental shipments.",
    image: "https://images.unsplash.com/photo-1688610685364-40247413bac1",
    imageAlt: "Long freight train with multiple cargo containers traveling through scenic countryside with mountains in background",
    icon: "Train",
    transitTime: "10-15 days",
    features: [
    "Environmentally friendly",
    "Cost-effective for long distances",
    "High capacity loads",
    "Scheduled departures"],

    comparisonData: {
      transitTime: "10-15 days",
      costEfficiency: "Very Good",
      tracking: true,
      insurance: true,
      customsClearance: true,
      doorToDoor: false,
      support: true
    }
  },
  {
    id: 5,
    title: "Customs Brokerage",
    description: "Expert customs clearance and compliance services. Our experienced customs brokers handle all documentation, tariff classification, and regulatory requirements to ensure smooth border crossings.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1912e34f9-1764670091202.png",
    imageAlt: "Professional customs officer in uniform reviewing shipping documents and paperwork at modern border control facility",
    icon: "FileCheck",
    transitTime: "1-3 days",
    features: [
    "Expert documentation handling",
    "Tariff classification",
    "Duty optimization",
    "Regulatory compliance"],

    comparisonData: {
      transitTime: "1-3 days",
      costEfficiency: "Standard",
      tracking: true,
      insurance: false,
      customsClearance: true,
      doorToDoor: false,
      support: true
    }
  },
  {
    id: 6,
    title: "Warehousing Solutions",
    description: "Secure storage and distribution facilities worldwide. Our state-of-the-art warehouses offer climate-controlled storage, inventory management, and value-added services for your supply chain needs.",
    image: "https://images.unsplash.com/photo-1549194388-2469d59ec75c",
    imageAlt: "Modern warehouse interior with tall shelving units filled with organized boxes and pallets under bright industrial lighting",
    icon: "Warehouse",
    transitTime: "Flexible",
    features: [
    "Climate-controlled facilities",
    "Inventory management",
    "Pick and pack services",
    "Cross-docking capabilities"],

    comparisonData: {
      transitTime: "Flexible",
      costEfficiency: "Good",
      tracking: true,
      insurance: true,
      customsClearance: false,
      doorToDoor: false,
      support: true
    }
  }];


  const industries = [
  {
    name: "Automotive",
    description: "Specialized logistics for automotive parts, vehicles, and manufacturing equipment with just-in-time delivery solutions.",
    image: "https://images.unsplash.com/photo-1567789884554-0b844b597180",
    imageAlt: "Modern automotive manufacturing assembly line with robotic arms working on silver car chassis in high-tech factory",
    icon: "Car",
    solutions: [
    "Just-in-time delivery",
    "Parts consolidation",
    "Vehicle transport",
    "Reverse logistics"],

    projectsCompleted: 450
  },
  {
    name: "Electronics",
    description: "Secure handling of sensitive electronic components with ESD protection and climate-controlled transportation.",
    image: "https://images.unsplash.com/photo-1593687395549-400945fed803",
    imageAlt: "Close-up of advanced electronic circuit board with blue microchips and intricate copper pathways under bright lighting",
    icon: "Cpu",
    solutions: [
    "ESD protection",
    "Climate control",
    "Anti-static packaging",
    "Tech support logistics"],

    projectsCompleted: 680
  },
  {
    name: "Pharmaceuticals",
    description: "Temperature-controlled cold chain logistics for pharmaceutical products with full regulatory compliance and validation.",
    image: "https://images.unsplash.com/photo-1580281657529-557a6abb6387",
    imageAlt: "Pharmaceutical laboratory with scientist in white coat examining medicine bottles on sterile stainless steel shelving",
    icon: "Pill",
    solutions: [
    "Cold chain management",
    "GDP compliance",
    "Temperature monitoring",
    "Validation documentation"],

    projectsCompleted: 320
  },
  {
    name: "Fashion & Retail",
    description: "Fast fashion logistics with seasonal inventory management and omnichannel distribution solutions.",
    image: "https://images.unsplash.com/photo-1593014189754-e84cf93ff64e",
    imageAlt: "Upscale retail clothing store interior with organized racks of colorful garments and modern minimalist design",
    icon: "ShoppingBag",
    solutions: [
    "Seasonal inventory",
    "Omnichannel distribution",
    "Returns management",
    "Quality inspection"],

    projectsCompleted: 890
  },
  {
    name: "Food & Beverage",
    description: "Perishable goods handling with HACCP-compliant facilities and temperature-controlled transportation.",
    image: "https://images.unsplash.com/photo-1698150493257-6f25ba8eaebb",
    imageAlt: "Fresh organic produce display with colorful fruits and vegetables arranged in wooden crates at farmers market",
    icon: "Coffee",
    solutions: [
    "HACCP compliance",
    "Perishable handling",
    "Cold storage",
    "Shelf-life management"],

    projectsCompleted: 540
  },
  {
    name: "Industrial Equipment",
    description: "Heavy machinery and oversized cargo transport with specialized equipment and project cargo expertise.",
    image: "https://images.unsplash.com/photo-1622386482048-e4103b8568bc",
    imageAlt: "Large yellow industrial construction equipment and heavy machinery on active construction site with workers",
    icon: "Wrench",
    solutions: [
    "Project cargo handling",
    "Heavy lift services",
    "Route surveys",
    "Installation support"],

    projectsCompleted: 280
  }];


  const handleLearnMore = (service) => {
    console.log('Learn more about:', service?.title);
  };

  return (
    <>
      <Helmet>
        <title>Services Overview - GlobalForwarders | Comprehensive Logistics Solutions</title>
        <meta name="description" content="Explore GlobalForwarders' comprehensive logistics services including air freight, ocean freight, road transport, customs brokerage, and specialized industry solutions." />
      </Helmet>
      <Header />
      <main className="main-content bg-background">
        <section className="relative bg-primary text-primary-foreground py-20">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-gradient-to-r from-secondary to-primary" />
          </div>
          <div className="container-custom relative z-10">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 mb-4">
                <Link to="/homepage" className="text-primary-foreground/80 hover:text-primary-foreground text-sm">
                  Home
                </Link>
                <Icon name="ChevronRight" size={16} />
                <span className="text-sm">Services</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Comprehensive Logistics Solutions
              </h1>
              <p className="text-xl text-primary-foreground/90 mb-8">
                From air freight to ocean shipping, customs clearance to warehousing - we provide end-to-end logistics services tailored to your business needs.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/get-quote">
                  <Button variant="default" size="lg" iconName="FileText" iconPosition="left" className="bg-accent hover:bg-accent/90">
                    Get Custom Quote
                  </Button>
                </Link>
                <Button variant="outline" size="lg" iconName="Phone" iconPosition="left" className="border-white text-white hover:bg-white/10">
                  Speak to Expert
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="section-spacing">
          <div className="container-custom">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-2">Our Services</h2>
                <p className="text-muted-foreground">Choose from our comprehensive range of logistics solutions</p>
              </div>
              <div className="hidden md:flex items-center gap-2 bg-muted rounded-lg p-1">
                {['all', 'freight', 'support']?.map((tab) =>
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  activeTab === tab ?
                  'bg-accent text-accent-foreground shadow-sm' :
                  'text-muted-foreground hover:text-foreground'}`
                  }>

                    {tab?.charAt(0)?.toUpperCase() + tab?.slice(1)}
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {services?.map((service) =>
              <ServiceCard key={service?.id} service={service} onLearnMore={handleLearnMore} />
              )}
            </div>

            <div className="mb-16">
              <ServiceComparison services={services?.slice(0, 3)} />
            </div>
          </div>
        </section>

        <section className="section-spacing bg-muted/30">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Build Your Custom Solution</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Use our interactive service builder to create a personalized logistics solution that perfectly fits your business requirements
              </p>
            </div>
            <ServiceBuilder />
          </div>
        </section>

        <section className="section-spacing">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Industry-Specific Solutions</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Specialized logistics services tailored to the unique requirements of different industries
              </p>
            </div>
            <IndustrySection industries={industries} />
          </div>
        </section>

        <section className="section-spacing bg-muted/30">
          <div className="container-custom">
            <CostCalculator />
          </div>
        </section>

        <section className="section-spacing">
          <div className="container-custom">
            <ServiceBrochure />
          </div>
        </section>

        <section className="section-spacing bg-primary text-primary-foreground">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Optimize Your Supply Chain?
              </h2>
              <p className="text-xl text-primary-foreground/90 mb-8">
                Let our logistics experts design a custom solution that reduces costs, improves efficiency, and scales with your business growth.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/get-quote">
                  <Button variant="default" size="lg" iconName="Send" iconPosition="right" className="bg-accent hover:bg-accent/90">
                    Request Consultation
                  </Button>
                </Link>
                <Link to="/contact-support">
                  <Button variant="outline" size="lg" iconName="MessageCircle" iconPosition="left" className="border-white text-white hover:bg-white/10">
                    Chat with Expert
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <footer className="bg-primary text-primary-foreground py-12">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Icon name="Ship" size={24} color="var(--color-accent)" />
                  <span className="text-xl font-bold">GlobalForwarders</span>
                </div>
                <p className="text-sm text-primary-foreground/80">
                  Your trusted partner in international freight forwarding and logistics since 1995.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Services</h3>
                <ul className="space-y-2 text-sm text-primary-foreground/80">
                  <li><Link to="/services-overview" className="hover:text-accent transition-colors">Air Freight</Link></li>
                  <li><Link to="/services-overview" className="hover:text-accent transition-colors">Ocean Freight</Link></li>
                  <li><Link to="/services-overview" className="hover:text-accent transition-colors">Road Transport</Link></li>
                  <li><Link to="/services-overview" className="hover:text-accent transition-colors">Customs Brokerage</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Company</h3>
                <ul className="space-y-2 text-sm text-primary-foreground/80">
                  <li><Link to="/about-us" className="hover:text-accent transition-colors">About Us</Link></li>
                  <li><Link to="/global-network" className="hover:text-accent transition-colors">Global Network</Link></li>
                  <li><Link to="/contact-support" className="hover:text-accent transition-colors">Contact</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Contact</h3>
                <ul className="space-y-2 text-sm text-primary-foreground/80">
                  <li className="flex items-center gap-2">
                    <Icon name="Phone" size={16} />
                    <span>+1 (555) 123-4567</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon name="Mail" size={16} />
                    <span>info@globalforwarders.com</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/80">
              <p>&copy; {new Date()?.getFullYear()} GlobalForwarders. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>
    </>);

};

export default ServicesOverview;