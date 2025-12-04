import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const footerLinks = {
    company: [
      { name: "About Us", path: "/about-us" },
      { name: "Global Network", path: "/global-network" },
      { name: "Contact", path: "/contact-support" }
    ],
    services: [
      { name: "Ocean Freight", path: "/services-overview" },
      { name: "Air Freight", path: "/services-overview" },
      { name: "Ground Transport", path: "/services-overview" },
      { name: "Customs Brokerage", path: "/services-overview" }
    ],
    resources: [
      { name: "Get Quote", path: "/get-quote" },
      { name: "Track Shipment", path: "/homepage" }
    ]
  };

  const socialLinks = [
    { name: "LinkedIn", icon: "Linkedin", url: "#" },
    { name: "Twitter", icon: "Twitter", url: "#" },
    { name: "Facebook", icon: "Facebook", url: "#" }
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <Link to="/homepage" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                <Icon name="Ship" size={24} color="var(--color-accent)" />
              </div>
              <span className="text-xl font-bold">GlobalForwarders</span>
            </Link>
            <p className="text-primary-foreground/80 mb-4 leading-relaxed">
              Your trusted partner in international freight forwarding and logistics since 1995.
            </p>
            <div className="flex gap-3">
              {socialLinks?.map((social) => (
                <a
                  key={social?.name}
                  href={social?.url}
                  className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors"
                  aria-label={social?.name}
                >
                  <Icon name={social?.icon} size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks?.company?.map((link) => (
                <li key={link?.name}>
                  <Link
                    to={link?.path}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {link?.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Services</h3>
            <ul className="space-y-2">
              {footerLinks?.services?.map((link) => (
                <li key={link?.name}>
                  <Link
                    to={link?.path}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {link?.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
            <ul className="space-y-2">
              {footerLinks?.resources?.map((link) => (
                <li key={link?.name}>
                  <Link
                    to={link?.path}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {link?.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h4 className="text-sm font-semibold mb-2">Contact</h4>
              <p className="text-sm text-primary-foreground/80">
                <Icon name="Phone" size={14} className="inline mr-2" />
                +1 (800) 123-4567
              </p>
              <p className="text-sm text-primary-foreground/80 mt-1">
                <Icon name="Mail" size={14} className="inline mr-2" />
                info@globalforwarders.com
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/70 text-center md:text-left">
              &copy; {currentYear} GlobalForwarders. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-primary-foreground/70 hover:text-accent transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-accent transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;