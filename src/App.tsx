import React, { useEffect } from 'react';
import { clientConfig } from './config/client';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { AreasHours } from './components/AreasHours';
import { Reviews } from './components/Reviews';
import { FAQ } from './components/FAQ';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';

export const App: React.FC = () => {
  useEffect(() => {
    // Set dynamic document title and meta description from clientConfig
    document.title = `${clientConfig.businessName} | ${clientConfig.tagline}`;
    
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute(
      'content',
      `${clientConfig.businessName} provides ${clientConfig.tradeCategory.toLowerCase()} services in ${clientConfig.serviceAreas.slice(0, 4).join(', ')}. Call ${clientConfig.phoneDisplay} today!`
    );
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 pb-20 md:pb-0 selection:bg-sky-500 selection:text-white">
      {/* Sticky Top Navbar */}
      <Navbar />

      {/* Main Single-Page Sections */}
      <main className="flex-1">
        <Hero />
        <Services />
        <AreasHours />
        <Reviews />
        <FAQ />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Fixed Sticky Call/Text/Email Bar for Mobile */}
      <MobileBottomBar />
    </div>
  );
};

export default App;
