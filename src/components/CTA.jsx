import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CTA = () => {
  const containerRef = useRef(null);
  const bgRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    // Parallax background scroll effect using GSAP ScrollTrigger
    const bgAnimation = gsap.fromTo(bgRef.current,
      { yPercent: -15, scale: 1.1 },
      {
        yPercent: 15,
        scale: 1.25,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );

    // Staggered reveal of text and buttons on viewport enter
    const contentReveal = gsap.fromTo(
      contentRef.current.children,
      { y: 45, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );

    return () => {
      bgAnimation.scrollTrigger?.kill();
      contentReveal.scrollTrigger?.kill();
    };
  }, []);

  const handleMouseEnter = () => document.body.classList.add('hovered');
  const handleMouseLeave = () => document.body.classList.remove('hovered');

  // Magnetic button hover physics
  const handleMouseMove = (e, strength = 0.25) => {
    const btn = e.currentTarget;
    const bound = btn.getBoundingClientRect();
    const mouseX = e.clientX - bound.left;
    const mouseY = e.clientY - bound.top;
    const centerX = bound.width / 2;
    const centerY = bound.height / 2;
    btn.style.transform = `translate(${(mouseX - centerX) * strength}px, ${(mouseY - centerY) * strength}px)`;
  };

  const handleMouseReset = (e) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <section 
      ref={containerRef}
      className="relative py-40 md:py-56 overflow-hidden bg-primary text-surface border-y border-white/5"
    >
      {/* Background Parallax Image */}
      <div className="absolute inset-0 z-1 overflow-hidden">
        <div 
          ref={bgRef}
          className="w-full h-[130%] absolute -top-[15%] left-0 bg-cover bg-center brightness-[0.3]"
          style={{ backgroundImage: "url('/assets/hero_bg.png')" }}
        />
      </div>

      {/* Content Container */}
      <div className="max-width-showroom mx-auto px-6 md:px-12 relative z-2 text-center">
        <div ref={contentRef} className="max-w-[850px] mx-auto flex flex-col items-center gap-6">
          
          <span className="text-xs uppercase tracking-widest text-accent font-semibold">
            Showroom Invitation
          </span>
          
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-light leading-tight tracking-tight mb-2">
            Experience Premium Quality In Person
          </h2>
          
          <p className="font-body text-sm md:text-base text-white/70 max-w-[580px] leading-relaxed mb-10">
            Touch our selected Calacatta marble slabs, examine the custom double-height chandelier assemblies, and feel the solid-brass Italian mixers inside our Chandigarh flagship showroom.
          </p>

          {/* Interactive Button Group */}
          <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-6 w-full">
            
            {/* Get Directions */}
            <a 
              href="#booking" 
              onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center justify-center h-14 px-8 rounded-full border border-white/30 text-white text-xs font-semibold uppercase tracking-widest hover:bg-white hover:text-primary transition-all duration-500 w-full sm:w-auto"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onMouseMove={(e) => handleMouseMove(e, 0.2)}
              onMouseOut={handleMouseReset}
            >
              Get Directions
            </a>

            {/* Request Quote (Hero Filled Button) */}
            <a 
              href="#booking"
              className="inline-flex items-center justify-center h-14 px-10 rounded-full bg-accent text-primary text-xs font-semibold uppercase tracking-widest border border-accent hover:bg-primary hover:text-surface transition-all duration-500 w-full sm:w-auto"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onMouseMove={(e) => handleMouseMove(e, 0.25)}
              onMouseOut={handleMouseReset}
            >
              Request Quote
            </a>

            {/* Contact Us */}
            <a 
              href="#booking"
              className="inline-flex items-center justify-center h-14 px-8 rounded-full border border-white/30 text-white text-xs font-semibold uppercase tracking-widest hover:bg-white hover:text-primary transition-all duration-500 w-full sm:w-auto"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onMouseMove={(e) => handleMouseMove(e, 0.2)}
              onMouseOut={handleMouseReset}
            >
              Contact Us
            </a>

          </div>

        </div>
      </div>
    </section>
  );
};

export default CTA;
