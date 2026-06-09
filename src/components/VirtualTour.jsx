import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Product details data
const productsData = {
  faucet: {
    category: "Bespoke Fittings",
    title: "The Aurelia Gold Faucet",
    price: "Pricing Category: Tier 1 (On Request)",
    img: "/assets/bathroom.png",
    desc: "Designed by Italian architect Renzo Moro, the Aurelia Gold Mixer is a seamless fusion of minimalist structure and luxurious finishes. Each piece is hand-finished in Milan, ensuring perfect fluid ergonomics and a lifetime structural shine.",
    specs: [
      { label: "Material", val: "Solid Low-Lead Brass Core" },
      { label: "Plating", val: "24k Gold (0.5 Micron Thickness)" },
      { label: "Cartridge", val: "Bespoke Ceramic Disk Valve" },
      { label: "Flow Rate", val: "4.8 Liters/Min (Eco-efficient)" },
      { label: "Country of Origin", val: "Italy" }
    ]
  },
  tub: {
    category: "Luxury Sanitaryware",
    title: "Monolith Stone Bath",
    price: "Pricing Category: Tier 2 (On Request)",
    img: "/assets/living.png",
    desc: "Honed from a single solid block of selected Carrara marble, the Monolith Stone Bath features a smooth, velvet-matte finish and double-ended ergonomic sloping walls. Retains water temperature three times longer than standard porcelain.",
    specs: [
      { label: "Material", val: "Genuine Honed Carrara Marble" },
      { label: "Weight (Empty)", val: "620 kg" },
      { label: "Capacity", val: "280 Liters" },
      { label: "Dimensions", val: "1850mm x 900mm x 550mm" },
      { label: "Designer", val: "Studio Archieux" }
    ]
  },
  wall: {
    category: "Premium Architectural Finishes",
    title: "Calacatta Gold Marble Cladding",
    price: "Pricing Category: Per Sq. Mtr (On Request)",
    img: "/assets/kitchen.png",
    desc: "Carefully bookmatched slabs selected directly from Carrara quarries. Features bold, sweeping grey veins with subtle gold undertones. Ideal for continuous feature walls and floating shelf configurations.",
    specs: [
      { label: "Slab Thickness", val: "20mm (Reinforced Mesh Backing)" },
      { label: "Finish", val: "Satin-honed or High-gloss polished" },
      { label: "Sealing", val: "Nano-ceramic hydrophobic coating" },
      { label: "Veneer Matching", val: "Exact Bookmatch Alignment" },
      { label: "Application", val: "Wet areas and architectural walls" }
    ]
  }
};

const VirtualTour = () => {
  const [activeProduct, setActiveProduct] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const containerRef = useRef(null);
  const viewportRef = useRef(null);
  const headerRef = useRef(null);
  const drawerRef = useRef(null);
  const backdropRef = useRef(null);

  useEffect(() => {
    // Reveal header and image viewport on scroll
    const reveal = gsap.fromTo([headerRef.current, viewportRef.current],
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
          toggleActions: 'play none none none'
        }
      }
    );

    return () => {
      reveal.scrollTrigger?.kill();
    };
  }, []);

  // Animating the drawer panel slide-in with GSAP
  useEffect(() => {
    if (isDrawerOpen && activeProduct) {
      document.body.style.overflow = 'hidden';
      
      // Animate backdrop and drawer
      gsap.to(backdropRef.current, { opacity: 1, visibility: 'visible', duration: 0.4 });
      gsap.to(drawerRef.current, { x: 0, duration: 0.6, ease: 'power4.out' });
    } else {
      document.body.style.overflow = '';
      
      // Animate out
      gsap.to(drawerRef.current, { x: '100%', duration: 0.5, ease: 'power3.inOut' });
      gsap.to(backdropRef.current, { 
        opacity: 0, 
        duration: 0.4,
        onComplete: () => {
          gsap.set(backdropRef.current, { visibility: 'hidden' });
        }
      });
    }
  }, [isDrawerOpen, activeProduct]);

  const handleHotspotClick = (key) => {
    setActiveProduct(productsData[key]);
    setIsDrawerOpen(true);
  };

  const handleMouseEnter = () => document.body.classList.add('hovered');
  const handleMouseLeave = () => document.body.classList.remove('hovered');

  return (
    <section 
      ref={containerRef} 
      className="py-32 md:py-44 bg-bg overflow-hidden relative" 
      id="virtual-tour"
    >
      <div className="max-width-showroom mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-[700px] mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold block mb-4">
            Interactive Showroom Showcase
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-light text-primary tracking-tight mb-6">
            Interactive Showroom Tour
          </h2>
          <p className="font-body text-base text-muted">
            Click on the pulsing gold hotspots to explore the bespoke design details and high-end technical specifications of each architectural element.
          </p>
        </div>

        {/* Viewport Frame */}
        <div 
          ref={viewportRef} 
          className="relative w-full rounded-premium overflow-hidden shadow-premium-hover border border-border aspect-video md:min-h-[500px]"
        >
          <img 
            src="/assets/bathroom.png" 
            alt="Radha's Showroom Master Bath Exhibit" 
            className="w-full h-full object-cover"
            loading="lazy"
          />

          {/* Pulsing Hotspot 1: Gold Faucet */}
          <div 
            className="absolute w-8 h-8 cursor-pointer z-5 -translate-x-1/2 -translate-y-1/2 group hotspot-pulse" 
            style={{ top: '48%', left: '35.5%' }}
            onClick={() => handleHotspotClick('faucet')}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div className="w-full h-full bg-accent rounded-full flex items-center justify-center text-primary font-bold shadow-[0_4px_15px_rgba(200,169,107,0.4)] border-2 border-surface transition-transform duration-300 relative z-2 hover:scale-12 hover:bg-primary hover:text-accent hover:border-accent">
              1
            </div>
            
            {/* Tooltip */}
            <div className="absolute bottom-11 left-1/2 -translate-x-1/2 w-64 bg-surface rounded-2xl p-5 shadow-premium border border-border opacity-0 invisible translate-y-2.5 transition-all duration-300 pointer-events-none z-10 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0">
              <span className="text-[10px] uppercase font-semibold tracking-wider text-accent block mb-1">Fittings</span>
              <h4 className="font-heading text-lg font-semibold text-primary mb-1">Aurelia Faucet</h4>
              <div className="flex justify-between items-center text-xs text-secondary font-medium">
                <span>24k Gold &bull; Italy</span>
                <span className="text-[10px] text-accent font-bold uppercase">Details &rarr;</span>
              </div>
            </div>
          </div>

          {/* Pulsing Hotspot 2: Marble Tub */}
          <div 
            className="absolute w-8 h-8 cursor-pointer z-5 -translate-x-1/2 -translate-y-1/2 group hotspot-pulse" 
            style={{ top: '68%', left: '52%' }}
            onClick={() => handleHotspotClick('tub')}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div className="w-full h-full bg-accent rounded-full flex items-center justify-center text-primary font-bold shadow-[0_4px_15px_rgba(200,169,107,0.4)] border-2 border-surface transition-transform duration-300 relative z-2 hover:scale-12 hover:bg-primary hover:text-accent hover:border-accent">
              2
            </div>
            
            {/* Tooltip */}
            <div className="absolute bottom-11 left-1/2 -translate-x-1/2 w-64 bg-surface rounded-2xl p-5 shadow-premium border border-border opacity-0 invisible translate-y-2.5 transition-all duration-300 pointer-events-none z-10 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0">
              <span className="text-[10px] uppercase font-semibold tracking-wider text-accent block mb-1">Sanitaryware</span>
              <h4 className="font-heading text-lg font-semibold text-primary mb-1">Monolith Stone Bath</h4>
              <div className="flex justify-between items-center text-xs text-secondary font-medium">
                <span>Honed Carrara</span>
                <span className="text-[10px] text-accent font-bold uppercase">Details &rarr;</span>
              </div>
            </div>
          </div>

          {/* Pulsing Hotspot 3: Calacatta Walls */}
          <div 
            className="absolute w-8 h-8 cursor-pointer z-5 -translate-x-1/2 -translate-y-1/2 group hotspot-pulse" 
            style={{ top: '28%', left: '76%' }}
            onClick={() => handleHotspotClick('wall')}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div className="w-full h-full bg-accent rounded-full flex items-center justify-center text-primary font-bold shadow-[0_4px_15px_rgba(200,169,107,0.4)] border-2 border-surface transition-transform duration-300 relative z-2 hover:scale-12 hover:bg-primary hover:text-accent hover:border-accent">
              3
            </div>
            
            {/* Tooltip */}
            <div className="absolute bottom-11 left-1/2 -translate-x-1/2 w-64 bg-surface rounded-2xl p-5 shadow-premium border border-border opacity-0 invisible translate-y-2.5 transition-all duration-300 pointer-events-none z-10 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0">
              <span className="text-[10px] uppercase font-semibold tracking-wider text-accent block mb-1">Finishes</span>
              <h4 className="font-heading text-lg font-semibold text-primary mb-1">Calacatta Cladding</h4>
              <div className="flex justify-between items-center text-xs text-secondary font-medium">
                <span>Bookmatched Slabs</span>
                <span className="text-[10px] text-accent font-bold uppercase">Details &rarr;</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Side Drawer details sheet */}
      <div 
        ref={backdropRef}
        className="fixed inset-0 bg-primary/40 backdrop-blur-xs z-999 opacity-0 hidden"
        onClick={() => setIsDrawerOpen(false)}
      />

      <div 
        ref={drawerRef}
        className="fixed top-0 right-0 w-full sm:w-[500px] h-screen bg-surface border-l border-border shadow-[ -15px_0_50px_rgba(15,23,42,0.08)] z-1000 flex flex-col translate-x-full"
      >
        {activeProduct && (
          <>
            {/* Drawer Header */}
            <div className="px-10 py-6 border-b border-border-light flex justify-between items-center">
              <span className="font-heading text-lg font-semibold tracking-widest uppercase text-primary">Product Details</span>
              <button 
                onClick={() => setIsDrawerOpen(false)}
                className="p-2 bg-transparent border-none cursor-pointer flex items-center justify-center text-primary hover:text-accent hover:rotate-90 transition-all duration-300"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                aria-label="Close panel"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            {/* Drawer Body */}
            <div className="p-10 overflow-y-auto flex-1 flex flex-col">
              <span className="text-xs uppercase font-semibold tracking-widest text-accent mb-4 block">
                {activeProduct.category}
              </span>
              <h3 className="font-heading text-4xl leading-tight text-primary font-light mb-6">
                {activeProduct.title}
              </h3>
              <div className="text-base text-secondary font-semibold mb-8">
                {activeProduct.price}
              </div>
              
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-border mb-8">
                <img 
                  src={activeProduct.img} 
                  alt={activeProduct.title} 
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="font-body text-sm text-muted leading-relaxed mb-8">
                {activeProduct.desc}
              </p>

              <div className="mb-10">
                <h4 className="text-xs uppercase tracking-widest text-primary font-bold mb-4 pb-2 border-b border-border-light">
                  Technical Specifications
                </h4>
                <div className="flex flex-col">
                  {activeProduct.specs.map((spec, i) => (
                    <div key={i} className="flex justify-between py-3 text-xs border-b border-border-light/40">
                      <span className="text-muted">{spec.label}</span>
                      <span className="text-primary font-semibold">{spec.val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="p-10 bg-bg border-t border-border-light">
              <a 
                href="#booking"
                onClick={() => setIsDrawerOpen(false)}
                className="w-full inline-flex items-center justify-center h-14 rounded-full bg-primary text-surface text-xs font-semibold uppercase tracking-widest border border-primary hover:bg-accent hover:border-accent hover:text-primary transition-all duration-300"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                Request Quote & Viewing
              </a>
            </div>
          </>
        )}
      </div>

    </section>
  );
};

export default VirtualTour;
