import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Custom GSAP Counter animation sub-component
const StatCounter = ({ targetValue, suffix = "" }) => {
  const counterRef = useRef(null);

  useEffect(() => {
    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: targetValue,
      duration: 1.5,
      ease: 'power2.out',
      onUpdate: () => {
        if (counterRef.current) {
          counterRef.current.textContent = Math.floor(obj.val) + suffix;
        }
      }
    });

    return () => tween.kill();
  }, [targetValue, suffix]);

  return <span ref={counterRef}>0{suffix}</span>;
};

// Trust cards data matching all user requirements
const trustData = [
  {
    id: 1,
    title: "Premium Quality",
    target: 100,
    suffix: "%",
    desc: "Every single marble slab, bath fixture, and custom cabinetry panel undergoes a multi-point inspection before delivery approval.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        <polyline points="9 11 11 13 15 9"></polyline>
      </svg>
    )
  },
  {
    id: 2,
    title: "Trusted Brands",
    target: 25,
    suffix: "+",
    desc: "Direct partnerships with Europe's finest architectural design houses, sanitary manufacturers, and wardrobe designers.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="7"></circle>
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
      </svg>
    )
  },
  {
    id: 3,
    title: "Expert Guidance",
    target: 15,
    suffix: " Yrs",
    desc: "Collaborate directly with our certified showroom architects and planners who understand bespoke architectural estate layouts.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
        <circle cx="9" cy="7" r="4"></circle>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
      </svg>
    )
  },
  {
    id: 4,
    title: "Competitive Pricing",
    target: 100,
    suffix: " Cr+",
    desc: "Exceptional values direct from global manufacturers, bypassing third-party markups for your luxury building projects.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <path d="M16 10a4 4 0 0 1-8 0"></path>
      </svg>
    )
  },
  {
    id: 5,
    title: "Delivery Support",
    target: 48,
    suffix: " Hrs",
    desc: "White-glove logistic handling. Specialized secure transport and crane support for oversized stone slab home deliveries.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13"></rect>
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
        <circle cx="5.5" cy="18.5" r="2.5"></circle>
        <circle cx="18.5" cy="18.5" r="2.5"></circle>
      </svg>
    )
  },
  {
    id: 6,
    title: "Customer Satisfaction",
    target: 99,
    suffix: "%",
    desc: "An outstanding record of design integrity and lifetime client support for major regional developer projects and luxury villas.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
      </svg>
    )
  }
];

const ITEMS_PER_PAGE = 3;

const TrustBuilder = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);

  const totalPages = Math.ceil(trustData.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  
  // Performance Optimization: Only render the visible cards for the current page
  const currentItems = trustData.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  useEffect(() => {
    // Reveal section title and grid elements on scroll trigger
    const reveal = gsap.fromTo([headerRef.current, gridRef.current],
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

  // Handle page transitions using slide & fade staggered animations
  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;

    const cards = gridRef.current.querySelectorAll('.trust-card');
    
    gsap.to(cards, {
      opacity: 0,
      y: 20,
      duration: 0.35,
      stagger: 0.05,
      ease: 'power2.in',
      onComplete: () => {
        setCurrentPage(newPage);
      }
    });
  };

  // Stagger fade-in of new page cards
  useEffect(() => {
    const cards = gridRef.current.querySelectorAll('.trust-card');
    
    gsap.set(cards, { opacity: 0, y: 30 });
    
    gsap.to(cards, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: 'power3.out'
    });
  }, [currentPage]);

  const handleMouseEnter = () => document.body.classList.add('hovered');
  const handleMouseLeave = () => document.body.classList.remove('hovered');

  return (
    <section 
      ref={containerRef} 
      className="py-32 md:py-44 bg-bg overflow-hidden relative border-b border-border/40" 
      id="trust-builder"
    >
      <div className="max-width-showroom mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-[700px] mx-auto mb-20">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold block mb-4">
            Showroom Value
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-light text-primary tracking-tight mb-6">
            Bespoke Client Standards
          </h2>
          <p className="font-body text-base text-muted">
            We operate at the highest tier of commercial service, guaranteeing absolute structural design support and verified material provenance.
          </p>
        </div>

        {/* Feature Grid (3 items per page, dynamically rendered) */}
        <div 
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 min-h-[360px]"
        >
          {currentItems.map((item) => (
            <div 
              key={item.id}
              className="trust-card flex flex-col justify-between p-8 rounded-premium bg-surface border border-border shadow-premium transition-all duration-500 hover:-translate-y-2 hover:shadow-premium-hover hover:border-accent/40 group"
            >
              {/* Card Header & Icon */}
              <div>
                <div className="w-14 h-14 bg-bg text-accent rounded-2xl flex items-center justify-center mb-6 shadow-premium transition-colors duration-300 group-hover:bg-primary group-hover:text-accent">
                  {item.icon}
                </div>
                
                {/* Title */}
                <h3 className="font-heading text-2xl text-primary font-medium mb-3">
                  {item.title}
                </h3>
                
                {/* Description */}
                <p className="font-body text-xs md:text-sm text-muted leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>

              {/* Dynamic GSAP Counter */}
              <div className="mt-8 pt-6 border-t border-border-light font-heading text-4xl md:text-5xl text-accent font-light">
                <StatCounter targetValue={item.target} suffix={item.suffix} />
              </div>

            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="flex justify-between items-center mt-12 pt-8 border-t border-border-light">
          <span className="font-body text-xs text-muted uppercase tracking-wider">
            Features {currentPage} of {totalPages}
          </span>
          
          <div className="flex gap-4">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`w-12 h-12 rounded-full border border-primary flex items-center justify-center transition-all duration-300 ${currentPage === 1 ? 'border-primary/10 text-primary/20 cursor-not-allowed' : 'text-primary hover:bg-primary hover:text-surface'}`}
              onMouseEnter={currentPage === 1 ? undefined : handleMouseEnter}
              onMouseLeave={currentPage === 1 ? undefined : handleMouseLeave}
              aria-label="Previous features"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
            </button>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`w-12 h-12 rounded-full border border-primary flex items-center justify-center transition-all duration-300 ${currentPage === totalPages ? 'border-primary/10 text-primary/20 cursor-not-allowed' : 'text-primary hover:bg-primary hover:text-surface'}`}
              onMouseEnter={currentPage === totalPages ? undefined : handleMouseEnter}
              onMouseLeave={currentPage === totalPages ? undefined : handleMouseLeave}
              aria-label="Next features"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TrustBuilder;
