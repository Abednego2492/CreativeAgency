import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SubBrands from './components/SubBrands';
import BrandInfo from './components/BrandInfo';
import HighlightsCarousel from './components/HighlightsCarousel';
import Clients from './components/Clients';
import Teams from './components/Teams';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import WhatsAppFloat from './components/WhatsAppFloat';
import Testimonials3D from './components/Testimonials3D';
import InteractiveReveal from './components/InteractiveReveal';
import { defaultContentConfig, fetchContentConfig, fetchTestimonyConfig } from './lib/landing-config';
import type { ContentConfig, TestimonyItem } from './lib/landing-config';

function App() {
  const [contentConfig, setContentConfig] = useState<ContentConfig>(defaultContentConfig);
  const [testimonyItems, setTestimonyItems] = useState<TestimonyItem[]>([]);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.5,
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    fetchContentConfig().then((cfg) => {
      if (mounted) setContentConfig(cfg);
    });
    fetchTestimonyConfig().then((items) => {
      if (mounted) setTestimonyItems(items);
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="bg-black min-h-screen font-sans text-white overflow-hidden relative">
      <CustomCursor />
      <Navbar logoUrl={contentConfig.header?.logo_url} />

      <main className="main-content-wrapper relative z-10 bg-black pb-8">
        {/* Home Section via Hero */}
        <Hero hero={contentConfig.hero} />

        <HighlightsCarousel items={contentConfig.showcase} />

        <SubBrands brands={contentConfig.ecosystem} />

        {/* Clients Portfolio Logo - Seamless Ticker */}
        <Clients />

        {/* Our Teams */}
        <Teams members={contentConfig.brains} />

        <Testimonials3D items={testimonyItems} />

        {/* Brand Information Section - REPLACED Selected Works */}
        <BrandInfo brand={contentConfig.brand} />

        <InteractiveReveal />
      </main>

      {/* Footer & Kinetic CTA */}
      <Footer />

      {/* Floating Action Button */}
      <WhatsAppFloat
        phoneNumber={contentConfig.contact?.whatsapp_number}
        message={contentConfig.contact?.whatsapp_message}
      />
    </div>
  );
}

export default App;
