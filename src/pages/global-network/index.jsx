import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import { Link } from 'react-router-dom';
import InteractiveMap from './components/InteractiveMap';
import RouteCard from './components/RouteCard';
import PartnerShowcase from './components/PartnerShowcase';
import RegionalOffices from './components/RegionalOffices';
import LiveShipmentTracker from './components/LiveShipmentTracker';

const GlobalNetwork = () => {
  const majorRoutes = [
  {
    id: 1,
    name: "Trans-Pacific Express",
    origin: "Shanghai",
    destination: "Los Angeles",
    transitTime: "14-16 days",
    frequency: "Weekly",
    status: "Active",
    carrier: "Maersk Line",
    services: ["FCL", "LCL", "Reefer"],
    image: "https://images.unsplash.com/photo-1548411389-cf0398eb3fe2",
    imageAlt: "Large blue container ship loaded with colorful shipping containers sailing through calm Pacific Ocean waters under clear sky"
  },
  {
    id: 2,
    name: "Europe-Asia Corridor",
    origin: "Rotterdam",
    destination: "Singapore",
    transitTime: "21-24 days",
    frequency: "Bi-weekly",
    status: "Active",
    carrier: "CMA CGM",
    services: ["FCL", "Project Cargo", "Hazmat"],
    image: "https://images.unsplash.com/photo-1598042558440-2314f1fba3f2",
    imageAlt: "Orange and white container vessel with stacked containers navigating through European port waters with industrial cranes visible"
  },
  {
    id: 3,
    name: "Atlantic Bridge",
    origin: "New York",
    destination: "Hamburg",
    transitTime: "10-12 days",
    frequency: "Weekly",
    status: "Active",
    carrier: "Hapag-Lloyd",
    services: ["FCL", "LCL", "RoRo"],
    image: "https://images.unsplash.com/photo-1558613811-136af04122d5",
    imageAlt: "Modern cargo ship crossing Atlantic Ocean with multiple container stacks under dramatic cloudy sky and rough sea conditions"
  },
  {
    id: 4,
    name: "Middle East Gateway",
    origin: "Dubai",
    destination: "Mumbai",
    transitTime: "5-7 days",
    frequency: "Daily",
    status: "Active",
    carrier: "MSC",
    services: ["FCL", "LCL", "Express"],
    image: "https://images.unsplash.com/photo-1543858246-3195baf1e323",
    imageAlt: "Container ship at Middle Eastern port with modern skyline and loading cranes against sunset sky reflecting in calm waters"
  },
  {
    id: 5,
    name: "South America Link",
    origin: "Santos",
    destination: "Miami",
    transitTime: "12-14 days",
    frequency: "Weekly",
    status: "Active",
    carrier: "Evergreen",
    services: ["FCL", "Reefer", "Bulk"],
    image: "https://images.unsplash.com/photo-1712578581351-c66504b0f03b",
    imageAlt: "Green container ship loaded with refrigerated containers sailing along South American coastline with tropical vegetation visible"
  },
  {
    id: 6,
    name: "Intra-Asia Express",
    origin: "Hong Kong",
    destination: "Tokyo",
    transitTime: "4-6 days",
    frequency: "Tri-weekly",
    status: "Active",
    carrier: "COSCO",
    services: ["FCL", "LCL", "Air-Sea"],
    image: "https://images.unsplash.com/photo-1601561831532-6870badf3e29",
    imageAlt: "Red container vessel navigating through busy Asian port waters with modern city skyline and multiple ships in background"
  }];


  const networkStats = [
  {
    icon: "Globe",
    value: "156",
    label: "Ports Worldwide",
    color: "var(--color-primary)"
  },
  {
    icon: "Route",
    value: "420+",
    label: "Active Routes",
    color: "var(--color-secondary)"
  },
  {
    icon: "Building2",
    value: "68",
    label: "Regional Offices",
    color: "var(--color-accent)"
  },
  {
    icon: "Users",
    value: "150+",
    label: "Global Partners",
    color: "var(--color-success)"
  }];


  const capabilities = [
  {
    icon: "Ship",
    title: "Ocean Freight",
    description: "Full container load (FCL) and less than container load (LCL) services across all major trade lanes with flexible scheduling"
  },
  {
    icon: "Plane",
    title: "Air Freight",
    description: "Express and standard air cargo services with priority handling and customs clearance at major international airports"
  },
  {
    icon: "Truck",
    title: "Ground Transport",
    description: "Door-to-door delivery with integrated road and rail networks ensuring seamless last-mile connectivity"
  },
  {
    icon: "Warehouse",
    title: "Warehousing",
    description: "Strategic distribution centers with advanced inventory management and value-added services across key markets"
  },
  {
    icon: "Package",
    title: "Customs Brokerage",
    description: "Expert customs clearance and compliance services ensuring smooth border crossings and regulatory adherence"
  },
  {
    icon: "Shield",
    title: "Cargo Insurance",
    description: "Comprehensive coverage options protecting your shipments against all risks during international transit"
  }];


  return (
    <>
      <Helmet>
        <title>Global Network - Worldwide Logistics Coverage | GlobalForwarders</title>
        <meta name="description" content="Explore GlobalForwarders' extensive global network spanning 156 ports, 420+ active routes, and 68 regional offices. Discover our worldwide logistics capabilities and strategic partnerships." />
      </Helmet>
      <Header />
      <main className="main-content bg-background">
        <section className="relative bg-gradient-to-r from-primary to-secondary text-white py-20 lg:py-28 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-6">
                <Icon name="Globe" size={20} />
                <span className="text-sm font-semibold">Worldwide Coverage</span>
              </div>
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-6">
                Our Global Network
              </h1>
              <p className="text-lg lg:text-xl text-white/90 mb-8 max-w-3xl mx-auto">
                Connecting businesses to markets worldwide through an extensive network of strategic partnerships, regional expertise, and cutting-edge logistics infrastructure
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/get-quote">
                  <Button variant="default" size="lg" className="bg-accent hover:bg-accent/90" iconName="ArrowRight" iconPosition="right">
                    Request Quote
                  </Button>
                </Link>
                <Link to="/contact-support">
                  <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {networkStats?.map((stat, index) =>
              <div key={index} className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl flex items-center justify-center">
                    <Icon name={stat?.icon} size={32} color={stat?.color} />
                  </div>
                  <p className="text-3xl lg:text-4xl font-bold text-foreground mb-2">{stat?.value}</p>
                  <p className="text-sm text-muted-foreground">{stat?.label}</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <InteractiveMap />
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Major Shipping Routes
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Optimized routes connecting key trade lanes with reliable schedules and comprehensive service options
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {majorRoutes?.map((route) =>
              <RouteCard key={route?.id} route={route} />
              )}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <LiveShipmentTracker />
          </div>
        </section>

        <PartnerShowcase />

        <RegionalOffices />

        <section className="py-16 lg:py-24 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Comprehensive Logistics Capabilities
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                End-to-end supply chain solutions tailored to your business needs across all transportation modes
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {capabilities?.map((capability, index) =>
              <div
                key={index}
                className="bg-card rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6">

                  <div className="w-14 h-14 bg-gradient-to-br from-accent/10 to-secondary/10 rounded-xl flex items-center justify-center mb-4">
                    <Icon name={capability?.icon} size={28} color="var(--color-accent)" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{capability?.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{capability?.description}</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Icon name="Headphones" size={48} color="white" className="mx-auto mb-6" />
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Ready to Expand Your Global Reach?
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Connect with our logistics experts to discover how our global network can support your international shipping needs
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/get-quote">
                <Button variant="default" size="lg" className="bg-accent hover:bg-accent/90" iconName="FileText" iconPosition="left">
                  Get Custom Quote
                </Button>
              </Link>
              <Link to="/contact-support">
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                  Speak with Expert
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <footer className="bg-primary text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Icon name="Ship" size={28} color="var(--color-accent)" />
                  <span className="text-xl font-bold">GlobalForwarders</span>
                </div>
                <p className="text-sm text-white/80">
                  Your trusted partner in international freight forwarding and logistics since 1995.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm">
                  <li><Link to="/homepage" className="text-white/80 hover:text-white transition-colors">Home</Link></li>
                  <li><Link to="/services-overview" className="text-white/80 hover:text-white transition-colors">Services</Link></li>
                  <li><Link to="/about-us" className="text-white/80 hover:text-white transition-colors">About Us</Link></li>
                  <li><Link to="/get-quote" className="text-white/80 hover:text-white transition-colors">Get Quote</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Services</h4>
                <ul className="space-y-2 text-sm">
                  <li><span className="text-white/80">Ocean Freight</span></li>
                  <li><span className="text-white/80">Air Freight</span></li>
                  <li><span className="text-white/80">Ground Transport</span></li>
                  <li><span className="text-white/80">Customs Brokerage</span></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Contact</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2 text-white/80">
                    <Icon name="Phone" size={16} />
                    <span>+1 (800) 555-0100</span>
                  </li>
                  <li className="flex items-center gap-2 text-white/80">
                    <Icon name="Mail" size={16} />
                    <span>info@globalforwarders.com</span>
                  </li>
                  <li className="flex items-center gap-2 text-white/80">
                    <Icon name="MapPin" size={16} />
                    <span>New York, USA</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-white/20 text-center text-sm text-white/80">
              <p>&copy; {new Date()?.getFullYear()} GlobalForwarders. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>
    </>);

};

export default GlobalNetwork;