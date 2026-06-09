import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// 8 luxury projects covering required categories to demonstrate 6-per-page pagination
const projectsData = [
  {
    id: 1,
    title: "L'Aura Master Bath Suite",
    category: "Bathrooms",
    location: "Sector 9 Villa, Chandigarh",
    img: "/assets/bathroom.png",
    span: "md:col-span-2 md:aspect-[16/10]" // Alternating grid structures for masonry style
  },
  {
    id: 2,
    title: "DLF Oakridge Mansion",
    category: "Villas",
    location: "DLF Phase V, Gurugram",
    img: "/assets/living.png",
    span: "md:col-span-1 md:aspect-[4/5]"
  },
  {
    id: 3,
    title: "The Grand Oberoi Lounge",
    category: "Hotels",
    location: "Lutyens, New Delhi",
    img: "/assets/hero_bg.png",
    span: "md:col-span-1 md:aspect-[4/5]"
  },
  {
    id: 4,
    title: "Minimal Monolith Kitchen",
    category: "Kitchens",
    location: "Sector 4 Residence, Chandigarh",
    img: "/assets/kitchen.png",
    span: "md:col-span-2 md:aspect-[16/10]"
  },
  {
    id: 5,
    title: "Madhya Marg Penthouse",
    category: "Apartments",
    location: "Madhya Marg, Chandigarh",
    img: "/assets/living.png",
    span: "md:col-span-1 md:aspect-square"
  },
  {
    id: 6,
    title: "Archieux Gallery Space",
    category: "Commercial Projects",
    location: "Industrial Area, Chandigarh",
    img: "/assets/lighting.png",
    span: "md:col-span-1 md:aspect-square"
  },
  {
    id: 7,
    title: "The Lutyens Heritage Estate",
    category: "Villas",
    location: "Amrita Shergill Marg, Delhi",
    img: "/assets/hero_bg.png",
    span: "md:col-span-2 md:aspect-[16/10]"
  },
  {
    id: 8,
    title: "Bespoke Onyx Wetroom",
    category: "Bathrooms",
    location: "DLF Phase II, Gurugram",
    img: "/assets/bathroom.png",
    span: "md:col-span-1 md:aspect-[4/5]"
  }
];

const ITEMS_PER_PAGE = 6;

const Portfolio = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);

  const totalPages = Math.ceil(projectsData.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = projectsData.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  useEffect(() => {
    // Reveal section header and first projects on viewport scroll enter
    const reveal = gsap.fromTo([headerRef.current, gridRef.current],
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

  // Handle page transitions using slide & fade staggered animations
  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;

    const cards = gridRef.current.querySelectorAll('.portfolio-card');
    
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
    const cards = gridRef.current.querySelectorAll('.portfolio-card');
    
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
      className="py-32 md:py-44 bg-surface overflow-hidden relative" 
      id="portfolio"
    >
      <div className="max-width-showroom mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div ref={headerRef} className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-accent font-semibold block mb-4">
              Our Showcase
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-light text-primary tracking-tight">
              Luxury Portfolio
            </h2>
          </div>
          <p className="font-body text-base text-muted max-w-[450px]">
            A compilation of award-winning interior suites and private estate projects designed, supplied, and fitted by Radha's Showroom.
          </p>
        </div>

        {/* Masonry Styled Grid */}
        <div 
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 min-h-[600px]"
        >
          {currentItems.map((item) => (
            <div 
              key={item.id}
              className={`portfolio-card block relative rounded-premium overflow-hidden border border-border shadow-premium group ${item.span}`}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              {/* Large Image */}
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                loading="lazy"
              />

              {/* Hover overlay detail sliding up */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/25 to-transparent z-2 flex flex-col justify-end p-8 md:p-10 transition-all duration-700 group-hover:from-primary/95">
                <span className="text-[10px] uppercase tracking-wider text-accent font-bold mb-2 translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                  {item.category}
                </span>
                <h3 className="font-heading text-2xl md:text-3xl text-surface font-light leading-tight tracking-wide mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {item.title}
                </h3>
                <p className="font-body text-xs text-white/50 tracking-wide translate-y-5 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                  {item.location}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="flex justify-between items-center mt-12 pt-8 border-t border-border-light">
          <span className="font-body text-xs text-muted uppercase tracking-wider">
            Page {currentPage} of {totalPages}
          </span>
          
          <div className="flex gap-4">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`w-12 h-12 rounded-full border border-primary flex items-center justify-center transition-all duration-300 ${currentPage === 1 ? 'border-primary/10 text-primary/20 cursor-not-allowed' : 'text-primary hover:bg-primary hover:text-surface'}`}
              onMouseEnter={currentPage === 1 ? undefined : handleMouseEnter}
              onMouseLeave={currentPage === 1 ? undefined : handleMouseLeave}
              aria-label="Previous page"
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
              aria-label="Next page"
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

export default Portfolio;
