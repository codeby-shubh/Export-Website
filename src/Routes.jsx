import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ContactSupport from './pages/contact-support';
import GetQuote from './pages/get-quote';
import GlobalNetwork from './pages/global-network';
import ServicesOverview from './pages/services-overview';
import AboutUs from './pages/about-us';
import Homepage from './pages/homepage';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<Homepage />} />
        <Route path="/contact-support" element={<ContactSupport />} />
        <Route path="/get-quote" element={<GetQuote />} />
        <Route path="/global-network" element={<GlobalNetwork />} />
        <Route path="/services-overview" element={<ServicesOverview />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
