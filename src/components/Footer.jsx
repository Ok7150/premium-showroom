import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const [mapVisible, setMapVisible] = useState(false);
  const footerRef = useRef(null);
  const gridRef = useRef(null);
  const mapContainerRef = useRef(null);

  // Scroll reveal with ScrollTrigger once visible
  useEffect(() => {
    const columns = gridRef.current?.children;
    if (columns) {
      const reveal = gsap.fromTo(
        columns,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
      return () => reveal.scrollTrigger?.kill();
    }
  }, []);

  // Performance Optimization: Lazy-load Google Map only when footer is near viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMapVisible(true);
          observer.disconnect(); // Load once and stop observing
        }
      },
      {
        root: null,
        rootMargin: '150px', // Buffer to start loading before the user scrolls directly onto it
        threshold: 0.01
      }
    );

    if (mapContainerRef.current) {
      observer.observe(mapContainerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleMouseEnter = () => document.body.classList.add('hovered');
  const handleMouseLeave = () => document.body.classList.remove('hovered');

  return (
    <footer 
      ref={footerRef} 
      className="bg-primary text-surface pt-24 pb-12 border-t border-white/5 relative"
    >
      <div className="max-width-showroom mx-auto px-6 md:px-12">
        
        {/* Main Footer Grid - 5 Columns for Luxury Enterprise Layout */}
        <div 
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-20"
        >
          
          {/* Column 1: Company Info & Socials */}
          <div className="flex flex-col gap-6">
            <h2 className="font-heading text-2xl md:text-3xl font-semibold tracking-widest uppercase text-white flex items-center gap-2">
              Radha's<span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
            </h2>
            <p className="text-sm text-white/50 leading-relaxed font-light">
              Bespoke architectural curator bringing the world's most elite sanitaryware, monolithic kitchens, and custom living finishes to premium estates.
            </p>
            <div className="flex gap-4 mt-2">
              {['Instagram', 'Pinterest', 'LinkedIn'].map((soc) => (
                <a 
                  key={soc}
                  href="#"
                  className="text-xs uppercase tracking-widest text-white/40 hover:text-accent transition-colors duration-300"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  {soc}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Categories */}
          <div>
            <h4 className="font-body text-xs uppercase tracking-widest text-accent mb-6 font-semibold">Categories</h4>
            <ul className="flex flex-col gap-4">
              {[
                { label: 'Architectural Bath', link: '#virtual-tour' },
                { label: 'Culinary Kitchens', link: '#spotlight' },
                { label: 'Sculptural Living', link: '#philosophy' },
                { label: 'Precision Lighting', link: '#spotlight' },
                { label: 'Wellness & Spa', link: '#virtual-tour' }
              ].map((cat) => (
                <li key={cat.label}>
                  <a 
                    href={cat.link}
                    className="text-sm text-white/60 hover:text-accent hover:pl-1 transition-all duration-300 font-light"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    {cat.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Partner Brands */}
          <div>
            <h4 className="font-body text-xs uppercase tracking-widest text-accent mb-6 font-semibold">Partner Brands</h4>
            <ul className="flex flex-col gap-4">
              {[
                'Kohler Premium',
                'Jaquar Gold',
                'Milan Stones S.p.A',
                'Moro Milan Fittings',
                'Studio Archieux'
              ].map((brand) => (
                <li key={brand}>
                  <span className="text-sm text-white/60 font-light block">
                    {brand}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Business Hours */}
          <div className="flex flex-col gap-6">
            <div>
              <h4 className="font-body text-xs uppercase tracking-widest text-accent mb-4 font-semibold">Contact Details</h4>
              <p className="text-sm text-white/60 font-light mb-2">Plot 14, Sector 9-D, Madhya Marg, Chandigarh</p>
              <p className="text-sm text-white/60 font-light">concierge@radhasshowroom.com</p>
              <p className="text-sm text-white/60 font-light">+91 172 555 0198</p>
            </div>
            <div>
              <h4 className="font-body text-xs uppercase tracking-widest text-accent mb-3 font-semibold">Private Viewing Hours</h4>
              <p className="text-xs text-white/40 leading-relaxed font-light">
                Monday to Sunday<br />
                10:00 AM – 8:00 PM<br />
                <span className="text-accent/60 font-medium">(By prior reservation only)</span>
              </p>
            </div>
          </div>

          {/* Column 5: Google Map Location (Lazy loaded & Custom Styled) */}
          <div className="flex flex-col gap-4">
            <h4 className="font-body text-xs uppercase tracking-widest text-accent mb-2 font-semibold">Showroom Location</h4>
            <div 
              ref={mapContainerRef}
              className="rounded-premium overflow-hidden border border-white/10 h-48 w-full relative bg-secondary/20 flex items-center justify-center"
            >
              {mapVisible ? (
                <iframe
                  title="Radha's Showroom Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3429.585501309536!2d76.79093867628864!3d30.730303885449704!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fed1b64a27a81%3A0x1d6a6c21da512!2sMadhya%20Marg%2C%20Chandigarh!5e0!3m2!1sen!2sin!4v1780984800000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ 
                    border: 0, 
                    filter: 'invert(90%) hue-rotate(180deg) saturate(30%) contrast(90%)' 
                  }}
                  allowFullScreen=""
                  loading="lazy"
                />
              ) : (
                <span className="text-[10px] tracking-widest uppercase text-white/30 font-semibold animate-pulse">
                  Loading Map...
                </span>
              )}
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-xs text-white/40 font-light">
            &copy; 2026 Radha's Showroom. All Rights Reserved. Designed by Onkar Kale.
          </p>
          <div className="flex gap-8 text-xs text-white/40 font-light">
            {['Privacy Policy', 'Terms of Service', 'Architect Portal'].map((link) => (
              <a 
                key={link}
                href="#" 
                className="hover:text-accent transition-colors duration-300"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                {link}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
