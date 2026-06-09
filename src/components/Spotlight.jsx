import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const materialDetails = {
  gold: {
    title: "Aurelia Chandelier (Brushed Gold)",
    desc: "An elegant suspended statement chandelier featuring hand-blown amber glass elements suspended by 24k gold-plated solid brass caps. Ideal for luxurious double-height architectural living zones.",
    warranty: "10-Year Gold Plating Warranty",
    material: "24k Electroplated Gold & Brass",
    dimensions: "Custom heights up to 4500mm",
    filter: "none"
  },
  brass: {
    title: "Aurelia Chandelier (Raw Brass)",
    desc: "Crafted with raw architectural brass caps that develop a unique, deep character patina over time. Paired with warm tinted smoked glass globes for a vintage-architectural glow.",
    warranty: "8-Year Finish Integrity Warranty",
    material: "Raw Hand-Brushed Brass",
    dimensions: "Custom heights up to 4500mm",
    filter: "sepia(0.5) saturate(1.8) brightness(0.85) contrast(1.1)"
  },
  chrome: {
    title: "Aurelia Chandelier (Polished Chrome)",
    desc: "Features high-gloss polished chrome detailing that reflects surrounding light. The mirroring steel caps pair perfectly with clear optical-crystal glass elements for maximum sparkle.",
    warranty: "12-Year Structural Warranty",
    material: "Mirror-Polished Chrome & Steel",
    dimensions: "Custom heights up to 4500mm",
    filter: "grayscale(1) brightness(1.25) contrast(1.1)"
  },
  matteblack: {
    title: "Aurelia Chandelier (Charcoal Black)",
    desc: "A bold, highly sculptural variant featuring electro-powdered matte black caps. The black sandblasted finish creates a strong graphic silhouette contrasting with frosted glass.",
    warranty: "15-Year Structural Finish Warranty",
    material: "Powder-Coated Matte Carbon Steel",
    dimensions: "Custom heights up to 4500mm",
    filter: "brightness(0.3) contrast(1.3) grayscale(1)"
  }
};

const Spotlight = () => {
  const [activeMaterial, setActiveMaterial] = useState('gold');
  const containerRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);
  const imgRef = useRef(null);
  const detailsRef = useRef(null);

  useEffect(() => {
    // Stagger reveal columns on viewport enter
    const reveal = gsap.fromTo([leftColRef.current, rightColRef.current],
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );

    return () => {
      reveal.scrollTrigger?.kill();
    };
  }, []);

  // Handle active finish changes
  const handleMaterialChange = (matKey) => {
    if (matKey === activeMaterial) return;

    // Fade out current visual state
    gsap.timeline()
      .to(imgRef.current, { opacity: 0, scale: 0.95, duration: 0.25 })
      .to(detailsRef.current, { opacity: 0, y: 10, duration: 0.2 }, '-=0.25')
      .add(() => {
        // Set new active material
        setActiveMaterial(matKey);
      })
      // Fade in new visual state
      .to(imgRef.current, { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' })
      .to(detailsRef.current, { opacity: 1, y: 0, duration: 0.4 }, '-=0.3');
  };

  const handleMouseEnter = () => document.body.classList.add('hovered');
  const handleMouseLeave = () => document.body.classList.remove('hovered');

  const current = materialDetails[activeMaterial];

  return (
    <section 
      ref={containerRef} 
      className="py-32 md:py-44 bg-surface" 
      id="spotlight"
    >
      <div className="max-width-showroom mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-20 items-center">
        
        {/* Left Side: Chandelier Viewport with simulation filter */}
        <div 
          ref={leftColRef} 
          className="relative rounded-premium overflow-hidden aspect-square bg-gray-50 border border-border flex items-center justify-center p-12"
        >
          <img 
            ref={imgRef}
            src="/assets/lighting.png" 
            alt={current.title} 
            className="max-w-[90%] max-h-[90%] object-contain filter drop-shadow-[0_15px_30px_rgba(15,23,42,0.08)] swapper-fade"
            style={{ filter: current.filter }}
          />
        </div>

        {/* Right Side: Material swatch triggers and specs */}
        <div ref={rightColRef} className="max-w-[540px]">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold block mb-4">
            Product Showcase
          </span>

          <div ref={detailsRef} className="flex flex-col gap-6">
            <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-light text-primary tracking-tight">
              {current.title}
            </h2>
            <p className="font-body text-base text-muted leading-relaxed">
              {current.desc}
            </p>
          </div>

          {/* Color swatches */}
          <div className="my-10">
            <h4 className="text-xs uppercase tracking-widest text-primary font-bold mb-4">
              Select Finish & Material
            </h4>
            <div className="flex gap-5">
              {[
                { key: 'gold', label: 'Brushed Gold', gradient: 'bg-[radial-gradient(circle,#EED29E_0%,#C8A96B_100%)]' },
                { key: 'brass', label: 'Raw Brass', gradient: 'bg-[radial-gradient(circle,#D4AF37_0%,#AA7C11_100%)]' },
                { key: 'chrome', label: 'Chrome Steel', gradient: 'bg-[radial-gradient(circle,#F3F4F6_0%,#9CA3AF_100%)]' },
                { key: 'matteblack', label: 'Matte Black', gradient: 'bg-[radial-gradient(circle,#374151_0%,#111827_100%)]' }
              ].map((swatch) => (
                <button
                  key={swatch.key}
                  onClick={() => handleMaterialChange(swatch.key)}
                  className={`w-12 h-12 rounded-full border-2 border-surface cursor-pointer relative group transition-all duration-300 ${swatch.gradient} ${activeMaterial === swatch.key ? 'scale-110 shadow-[0_0_0_2px_var(--color-accent)]' : 'shadow-[0_0_0_1px_var(--color-border)]'}`}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  aria-label={`Select ${swatch.label}`}
                >
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] tracking-wider uppercase text-muted whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-hover:-bottom-6 transition-all duration-300">
                    {swatch.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Technical Specs List */}
          <ul className="mb-12 border-t border-border-light">
            {[
              { id: 'warranty', label: 'Warranty', val: current.warranty, icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> },
              { id: 'material', label: 'Material Core', val: current.material, icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg> },
              { id: 'dimensions', label: 'Dimensions', val: current.dimensions, icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg> }
            ].map((spec) => (
              <li key={spec.id} className="flex items-center gap-4 py-3 border-b border-border-light text-sm">
                {spec.icon}
                <span className="text-muted w-32">{spec.label}</span>
                <span className="text-primary font-semibold">{spec.val}</span>
              </li>
            ))}
          </ul>

          <a 
            href="#booking"
            className="inline-flex items-center justify-center h-14 px-10 rounded-full bg-primary text-surface text-xs font-semibold uppercase tracking-widest border border-primary hover:bg-accent hover:border-accent hover:text-primary transition-all duration-300"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            Book Consultation
          </a>

        </div>

      </div>
    </section>
  );
};

export default Spotlight;
