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
    const title = `${clientConfig.businessName} | ${clientConfig.tagline}`;
    const description = `${clientConfig.businessName}: ${clientConfig.description}`;
    document.title = title;

    const setMetaContent = (attribute: 'name' | 'property', key: string, content: string) => {
      let meta = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, key);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    setMetaContent('name', 'description', description);
    setMetaContent('property', 'og:title', title);
    setMetaContent('property', 'og:description', description);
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
