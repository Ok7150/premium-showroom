import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Philosophy = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    // Reveal text elements on scroll
    const textReveal = gsap.fromTo(
      textRef.current.children,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none' // Animate once
        }
      }
    );

    // Reveal image from right on scroll
    const imageReveal = gsap.fromTo(
      imageRef.current,
      { x: 100, opacity: 0, scale: 0.95 },
      {
        x: 0,
        opacity: 1,
        scale: 1,
        duration: 1.5,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );

    return () => {
      textReveal.scrollTrigger?.kill();
      imageReveal.scrollTrigger?.kill();
    };
  }, []);

  const handleMouseEnter = () => document.body.classList.add('hovered');
  const handleMouseLeave = () => document.body.classList.remove('hovered');

  return (
    <section 
      ref={containerRef} 
      className="py-32 md:py-44 bg-bg overflow-hidden" 
      id="philosophy"
    >
      <div className="max-width-showroom mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-20 items-center">
        
        {/* Left Side: Manifesto Text */}
        <div ref={textRef} className="max-w-[580px] flex flex-col gap-6">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold">
            Our Manifesto
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl leading-[1.1] font-light text-primary tracking-tight">
            Redefining Space as Sculptural Art
          </h2>
          <p className="font-body text-base md:text-lg text-muted leading-relaxed">
            At Radha's Showroom, we believe a home is not just a building; it is a canvas of sensory experiences. We travel the globe to curate exclusive materials, premium fixtures, and bespoke cabinetry that elevate your everyday routine into ritual.
          </p>
          <p className="font-body text-sm text-muted/80 leading-relaxed">
            Every piece in our ₹100+ crore showroom portfolio—from single-block Calacatta marble tubs to solid-brass European fittings—is selected for its uncompromising quality, architectural integrity, and artistic value.
          </p>
          
          <div className="mt-4">
            <a 
              href="#booking" 
              className="inline-flex items-center gap-3 text-xs uppercase tracking-widest font-semibold text-primary relative py-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[2px] after:bg-accent hover:after:w-full transition-all duration-300"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Schedule a Private Tour
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 hover:translate-x-2">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
        </div>

        {/* Right Side: Image and Decorative Badge */}
        <div 
          ref={imageRef} 
          className="relative rounded-premium overflow-hidden shadow-premium aspect-[4/5] bg-primary group"
        >
          <img 
            src="/assets/living.png" 
            alt="Radha's Showroom Luxury Living Showcase" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute bottom-10 left-10 bg-surface p-6 md:p-8 rounded-2xl border-l-4 border-accent shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
            <div className="font-heading text-3xl md:text-4xl text-primary font-semibold leading-none mb-1">
              25+
            </div>
            <div className="text-[10px] tracking-widest uppercase text-muted font-semibold">
              Years of Design Excellence
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Philosophy;
