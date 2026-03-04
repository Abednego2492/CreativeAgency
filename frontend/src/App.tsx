import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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

gsap.registerPlugin(ScrollTrigger);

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
    const sections = gsap.utils.toArray<HTMLElement>('.reveal-section');
    const animations = sections.map((section) =>
      gsap.fromTo(
        section,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        }
      )
    );

    return () => {
      animations.forEach((anim) => {
        anim.scrollTrigger?.kill();
        anim.kill();
      });
    };
  }, []);

  useEffect(() => {
    const clientsSection = document.querySelector<HTMLElement>('.section-clients');
    const teamsSection = document.querySelector<HTMLElement>('.section-teams');
    const testimonySection = document.querySelector<HTMLElement>('.section-testimony');
    const brandSection = document.querySelector<HTMLElement>('.section-brand');
    const interactiveSection = document.querySelector<HTMLElement>('.section-interactive');
    if (!clientsSection || !teamsSection || !testimonySection || !brandSection || !interactiveSection) return;

    const clientsToTeams = gsap.timeline({
      scrollTrigger: {
        trigger: clientsSection,
        start: 'top top',
        end: '+=120%',
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      },
    });

    clientsToTeams
      .to(
        '.section-clients .motion-zoom',
        { scale: 1.68, autoAlpha: 0.1, transformOrigin: '50% 50%', ease: 'none', force3D: true },
        0
      )
      .fromTo(
        '.section-teams .motion-enter',
        { autoAlpha: 0, y: 120, scale: 0.9 },
        { autoAlpha: 1, y: 0, scale: 1, ease: 'none' },
        0.5
      );

    const teamsToTestimony = gsap.timeline({
      scrollTrigger: {
        trigger: teamsSection,
        start: 'top top',
        end: '+=115%',
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      },
    });

    teamsToTestimony
      .to(
        '.section-teams .motion-enter',
        { scale: 1.56, autoAlpha: 0.12, transformOrigin: '50% 50%', ease: 'none', force3D: true },
        0
      )
      .fromTo(
        '.section-testimony .motion-enter-testimony',
        { autoAlpha: 0, y: 96, scale: 0.9, rotateX: 8 },
        { autoAlpha: 1, y: 0, scale: 1, rotateX: 0, ease: 'none' },
        0.48
      );

    const testimonyToBrand = gsap.timeline({
      scrollTrigger: {
        trigger: testimonySection,
        start: 'top top',
        end: '+=100%',
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      },
    });

    testimonyToBrand
      .to('.section-testimony .motion-enter-testimony', { xPercent: -26, autoAlpha: 0.24, ease: 'none' }, 0)
      .fromTo(
        '.section-brand .motion-unique',
        { xPercent: 22, autoAlpha: 0.2, filter: 'blur(6px)' },
        { xPercent: 0, autoAlpha: 1, filter: 'blur(0px)', ease: 'none' },
        0.42
      );

    const brandDepth = gsap.fromTo(
      '.section-brand .motion-unique',
      { autoAlpha: 0.3, y: 90, rotateX: 10, filter: 'blur(6px)' },
      {
        autoAlpha: 1,
        y: 0,
        rotateX: 0,
        filter: 'blur(0px)',
        ease: 'none',
        scrollTrigger: {
          trigger: brandSection,
          start: 'top 88%',
          end: 'top 38%',
          scrub: 0.9,
        },
      }
    );

    const brandParallaxLeft = gsap.fromTo(
      '.section-brand .brand-left',
      { xPercent: -9 },
      {
        xPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: brandSection,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      }
    );

    const brandParallaxRight = gsap.fromTo(
      '.section-brand .brand-right',
      { xPercent: 10 },
      {
        xPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: brandSection,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      }
    );

    const interactiveEnter = gsap.fromTo(
      '.section-interactive .motion-final-enter',
      { autoAlpha: 0, y: 120, scale: 0.82, filter: 'brightness(0.72) saturate(0.75)' },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        filter: 'brightness(1.05) saturate(1.2)',
        ease: 'none',
        scrollTrigger: {
          trigger: interactiveSection,
          start: 'top 88%',
          end: 'top 34%',
          scrub: 1,
        },
      }
    );

    return () => {
      clientsToTeams.scrollTrigger?.kill();
      clientsToTeams.kill();
      teamsToTestimony.scrollTrigger?.kill();
      teamsToTestimony.kill();
      testimonyToBrand.scrollTrigger?.kill();
      testimonyToBrand.kill();
      brandDepth.scrollTrigger?.kill();
      brandDepth.kill();
      brandParallaxLeft.scrollTrigger?.kill();
      brandParallaxLeft.kill();
      brandParallaxRight.scrollTrigger?.kill();
      brandParallaxRight.kill();
      interactiveEnter.scrollTrigger?.kill();
      interactiveEnter.kill();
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
        <section className="reveal-section">
          <Hero hero={contentConfig.hero} />
        </section>

        <section className="reveal-section">
          <HighlightsCarousel items={contentConfig.showcase} />
        </section>

        <section className="section-ecosystem">
          <SubBrands brands={contentConfig.ecosystem} />
        </section>

        {/* Clients Portfolio Logo - Seamless Ticker */}
        <section className="section-clients">
          <Clients />
        </section>

        {/* Our Teams */}
        <section className="section-teams">
          <Teams members={contentConfig.brains} />
        </section>

        <section className="section-testimony">
          <Testimonials3D items={testimonyItems} />
        </section>

        {/* Brand Information Section - REPLACED Selected Works */}
        <section className="section-brand">
          <BrandInfo brand={contentConfig.brand} />
        </section>

        <section className="section-interactive">
          <div className="motion-final-enter">
            <InteractiveReveal />
          </div>
        </section>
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
