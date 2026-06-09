import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Typographic SVG-based brand representation data
const brandsData = [
  {
    id: 1,
    name: "Kajaria",
    svg: (
      <svg className="w-28 h-8 fill-current" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
        <text x="0" y="22" fontFamily="var(--font-title)" fontSize="20" fontWeight="bold" letterSpacing="0.05em">KAJARIA</text>
      </svg>
    )
  },
  {
    id: 2,
    name: "Somany",
    svg: (
      <svg className="w-28 h-8 fill-current" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
        <text x="0" y="22" fontFamily="var(--font-body)" fontSize="18" fontWeight="600" letterSpacing="0.1em">SOMANY</text>
      </svg>
    )
  },
  {
    id: 3,
    name: "Johnson",
    svg: (
      <svg className="w-28 h-8 fill-current" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
        <text x="0" y="22" fontFamily="var(--font-title)" fontSize="18" fontWeight="900" letterSpacing="0.05em">JOHNSON</text>
      </svg>
    )
  },
  {
    id: 4,
    name: "Hindware",
    svg: (
      <svg className="w-28 h-8 fill-current" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
        <text x="0" y="22" fontFamily="var(--font-heading)" fontSize="20" fontWeight="500" fontStyle="italic" letterSpacing="0.02em">hindware</text>
      </svg>
    )
  },
  {
    id: 5,
    name: "Cera",
    svg: (
      <svg className="w-28 h-8 fill-current" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
        <text x="0" y="22" fontFamily="var(--font-body)" fontSize="21" fontWeight="700" letterSpacing="-0.02em">C E R A</text>
      </svg>
    )
  },
  {
    id: 6,
    name: "Jaquar",
    svg: (
      <svg className="w-28 h-8 fill-current" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
        <text x="0" y="22" fontFamily="var(--font-heading)" fontSize="22" fontWeight="600" letterSpacing="0.05em">Jaquar</text>
      </svg>
    )
  },
  {
    id: 7,
    name: "LG",
    svg: (
      <svg className="w-28 h-8 fill-current flex items-center gap-2" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
        <circle cx="15" cy="15" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M12 11h4v4h-4z" />
        <text x="35" y="22" fontFamily="var(--font-body)" fontSize="20" fontWeight="700">LG</text>
      </svg>
    )
  },
  {
    id: 8,
    name: "Samsung",
    svg: (
      <svg className="w-28 h-8 fill-current" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
        <text x="0" y="22" fontFamily="var(--font-body)" fontSize="16" fontWeight="800" letterSpacing="0.08em">SAMSUNG</text>
      </svg>
    )
  },
  {
    id: 9,
    name: "Bosch",
    svg: (
      <svg className="w-28 h-8 fill-current" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
        <text x="0" y="22" fontFamily="var(--font-body)" fontSize="19" fontWeight="700" letterSpacing="0.02em">BOSCH</text>
      </svg>
    )
  },
  {
    id: 10,
    name: "Whirlpool",
    svg: (
      <svg className="w-28 h-8 fill-current" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
        <text x="0" y="22" fontFamily="var(--font-heading)" fontSize="20" fontStyle="italic" fontWeight="600">Whirlpool</text>
      </svg>
    )
  }
];

const ITEMS_PER_PAGE = 5;

const BrandShowcase = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const containerRef = useRef(null);
  const gridRef = useRef(null);
  const textRef = useRef(null);

  const totalPages = Math.ceil(brandsData.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = brandsData.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  useEffect(() => {
    // Reveal section title and grid elements on scroll trigger
    const reveal = gsap.fromTo([textRef.current, gridRef.current],
      { y: 40, opacity: 0 },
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
      reveal.scrollTrigger?.kill();
    };
  }, []);

  // Handle page transitions using slide & fade staggered animations
  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;

    const cards = gridRef.current.querySelectorAll('.brand-card');
    
    gsap.to(cards, {
      opacity: 0,
      y: 15,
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
    const cards = gridRef.current.querySelectorAll('.brand-card');
    
    gsap.set(cards, { opacity: 0, y: 20 });
    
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
      className="py-24 bg-bg overflow-hidden relative border-b border-border/40" 
      id="brand-showcase"
    >
      <div className="max-width-showroom mx-auto px-6 md:px-12">
        
        {/* Title */}
        <div ref={textRef} className="text-center mb-14">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold block mb-3">
            Trusted Partners
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl text-primary font-light tracking-tight">
            Curated Architectural Brands
          </h2>
        </div>

        {/* Paginated Grid (5 items per page) */}
        <div 
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-5 gap-6 min-h-[140px]"
        >
          {currentItems.map((item) => (
            <div 
              key={item.id}
              className="brand-card group flex items-center justify-center p-8 bg-surface border border-border/50 rounded-premium h-32 transition-all duration-500 hover:shadow-premium-hover hover:border-accent/40"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <div className="text-muted/40 transition-colors duration-500 group-hover:text-accent flex items-center justify-center">
                {item.svg}
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="flex justify-between items-center mt-8 pt-6 border-t border-border-light/40">
          <span className="font-body text-xs text-muted uppercase tracking-wider">
            Partners {currentPage} of {totalPages}
          </span>
          
          <div className="flex gap-4">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`w-10 h-10 rounded-full border border-primary flex items-center justify-center transition-all duration-300 ${currentPage === 1 ? 'border-primary/10 text-primary/20 cursor-not-allowed' : 'text-primary hover:bg-primary hover:text-surface'}`}
              onMouseEnter={currentPage === 1 ? undefined : handleMouseEnter}
              onMouseLeave={currentPage === 1 ? undefined : handleMouseLeave}
              aria-label="Previous partners"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
            </button>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`w-10 h-10 rounded-full border border-primary flex items-center justify-center transition-all duration-300 ${currentPage === totalPages ? 'border-primary/10 text-primary/20 cursor-not-allowed' : 'text-primary hover:bg-primary hover:text-surface'}`}
              onMouseEnter={currentPage === totalPages ? undefined : handleMouseEnter}
              onMouseLeave={currentPage === totalPages ? undefined : handleMouseLeave}
              aria-label="Next partners"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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

export default BrandShowcase;
