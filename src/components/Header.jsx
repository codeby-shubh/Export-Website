import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from './AppIcon';
import Button from './ui/Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { name: 'Home', path: '/homepage' },
    { name: 'Services', path: '/services-overview' },
    { name: 'Global Network', path: '/global-network' },
    { name: 'About Us', path: '/about-us' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  return (
    <>
      <header className={`header ${isScrolled ? 'shadow-lg' : ''}`}>
        <div className="header-container">
          <Link to="/homepage" className="header-logo" onClick={closeMobileMenu}>
            <div className="header-logo-icon">
              <Icon name="Ship" size={24} color="var(--color-accent)" />
            </div>
            <span className="hidden sm:inline">DMSP</span>
          </Link>

          <nav className="header-nav">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`header-nav-link ${isActivePath(item?.path) ? 'active' : ''}`}
              >
                {item?.name}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link to="/contact-support" className="hidden md:block">
              <Button variant="ghost" size="sm" iconName="Phone" iconPosition="left">
                Contact
              </Button>
            </Link>
            <Link to="/get-quote">
              <Button variant="default" size="sm" className="bg-accent hover:bg-accent/90">
                Get Quote
              </Button>
            </Link>
            <button
              onClick={toggleMobileMenu}
              className="header-mobile-toggle"
              aria-label="Toggle mobile menu"
            >
              <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} />
            </button>
          </div>
        </div>
      </header>
      {isMobileMenuOpen && (
        <div className="mobile-menu open">
          <div className="mobile-menu-overlay" onClick={closeMobileMenu} />
          <div className="mobile-menu-content">
            <div className="mobile-menu-header">
              <span className="text-lg font-bold text-foreground">Menu</span>
              <button
                onClick={closeMobileMenu}
                className="p-2 rounded-md hover:bg-muted transition-colors"
                aria-label="Close menu"
              >
                <Icon name="X" size={20} />
              </button>
            </div>
            <nav className="mobile-menu-nav">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  className={`mobile-menu-link ${isActivePath(item?.path) ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  {item?.name}
                </Link>
              ))}
              <Link
                to="/contact-support"
                className={`mobile-menu-link ${isActivePath('/contact-support') ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                Contact Support
              </Link>
              <Link
                to="/get-quote"
                className={`mobile-menu-link ${isActivePath('/get-quote') ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                Get Quote
              </Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;