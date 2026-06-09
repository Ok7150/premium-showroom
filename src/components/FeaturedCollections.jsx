import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// 6 luxury storytelling collections to demonstrate 2-per-page pagination
const collectionsData = [
  {
    id: 1,
    title: "Marble Finish Tiles",
    tagline: "Sourced Italian Patterns",
    story: "Replicating the dramatic veins of selected Carrara and Calacatta marbles, our marble-finish porcelain tiles bring massive architectural scales to walls and floors, delivering an uncompromising stone feel.",
    img: "/assets/kitchen.png"
  },
  {
    id: 2,
    title: "Wooden Finish Tiles",
    tagline: "Warmth Meets Permanence",
    story: "Hand-selected timber grains etched onto highly durable ceramics, capturing organic oak textures and rich wood veneers. Ideal for underfloor-heated living zones.",
    img: "/assets/living.png"
  },
  {
    id: 3,
    title: "Designer Tiles",
    tagline: "Textured Relief Panels",
    story: "Limited-edition ceramic panels designed by leading European studios. Featuring geometric relief patterns, metallic gold inlays, and satin finishes that interact with light and shadow.",
    img: "/assets/kitchen.png"
  },
  {
    id: 4,
    title: "Premium Commodes",
    tagline: "Sanitary Engineering",
    story: "The pinnacle of bathroom hygiene and comfort. Smart, tankless wall-hung systems featuring integrated warming profiles, automated soft-close covers, and touchless remote control panels.",
    img: "/assets/bathroom.png"
  },
  {
    id: 5,
    title: "Luxury Basins",
    tagline: "Sculptured Stone Monoliths",
    story: "Monolithic washbasins sculpted from single selected blocks of Onyx, Travertine, and composite stones. Minimalist silhouettes designed to float gracefully over floating custom oak veneer cabinets.",
    img: "/assets/bathroom.png"
  },
  {
    id: 6,
    title: "Designer Faucets",
    tagline: "Precision Flow Mixers",
    story: "Precision water management. Flow mixers and hand showers finished in electroplated 24k gold, brushed bronze, and matte charcoal black. Designed for ultimate ergonomic fluid dynamics.",
    img: "/assets/bathroom.png"
  }
];

const ITEMS_PER_PAGE = 2;

const FeaturedCollections = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);

  const totalPages = Math.ceil(collectionsData.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = collectionsData.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  useEffect(() => {
    // Reveal section header and grid wrapper on scroll trigger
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

  // Handle page transitions using slide, fade & custom image reveal mask animations
  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;

    const cards = gridRef.current.querySelectorAll('.featured-collection-card');
    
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

  // Stagger reveal & dynamic clip-path image reveal mask on new page card renders
  useEffect(() => {
    const cards = gridRef.current.querySelectorAll('.featured-collection-card');
    const images = gridRef.current.querySelectorAll('.reveal-mask-img');
    const texts = gridRef.current.querySelectorAll('.fade-up-text');
    
    // Set initial mask state (clipped from the right side)
    gsap.set(images, { clipPath: "inset(0% 100% 0% 0%)" });
    gsap.set(texts, { opacity: 0, y: 30 });
    gsap.set(cards, { opacity: 0 });
    
    // Fade in card containers
    gsap.to(cards, { opacity: 1, duration: 0.3 });

    // Staggered clip-path reveal masks for images
    gsap.to(images, {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 1.2,
      stagger: 0.15,
      ease: 'power4.inOut'
    });

    // Staggered text reveals
    gsap.to(texts, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.08,
      ease: 'power3.out',
      delay: 0.3
    });
  }, [currentPage]);

  const handleMouseEnter = () => document.body.classList.add('hovered');
  const handleMouseLeave = () => document.body.classList.remove('hovered');

  return (
    <section 
      ref={containerRef} 
      className="py-32 md:py-44 bg-bg overflow-hidden relative border-b border-border/40" 
      id="featured-collections"
    >
      <div className="max-width-showroom mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-[700px] mx-auto mb-20">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold block mb-4">
            Bespoke Portfolios
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-light text-primary tracking-tight mb-6">
            Featured Collections
          </h2>
          <p className="font-body text-base text-muted">
            Delve deeper into our signature finish lines, sanitary configurations, and precision bathroom brassware systems.
          </p>
        </div>

        {/* Paginated Grid (2 Collections Per Page) */}
        <div 
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 min-h-[500px]"
        >
          {currentItems.map((item) => (
            <div 
              key={item.id}
              className="featured-collection-card flex flex-col gap-8 rounded-premium bg-surface border border-border shadow-premium p-8 md:p-10 transition-all duration-500 hover:shadow-premium-hover hover:border-accent/40 group"
            >
              {/* Full Width Image Container with reveal mask */}
              <div 
                className="relative aspect-video w-full rounded-2xl overflow-hidden bg-primary"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="reveal-mask-img w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  style={{ clipPath: "inset(0% 0% 0% 0%)" }} // Standard state, animated by GSAP
                  loading="lazy"
                />
              </div>

              {/* Storytelling Text */}
              <div className="fade-up-text flex flex-col gap-4">
                <span className="text-[10px] uppercase tracking-wider text-accent font-bold">
                  {item.tagline}
                </span>
                <h3 className="font-heading text-3xl text-primary font-light tracking-wide leading-tight">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-muted leading-relaxed font-light">
                  {item.story}
                </p>
              </div>

            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="flex justify-between items-center mt-12 pt-8 border-t border-border-light">
          <span className="font-body text-xs text-muted uppercase tracking-wider">
            Collections {currentPage} of {totalPages}
          </span>
          
          <div className="flex gap-4">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`w-12 h-12 rounded-full border border-primary flex items-center justify-center transition-all duration-300 ${currentPage === 1 ? 'border-primary/10 text-primary/20 cursor-not-allowed' : 'text-primary hover:bg-primary hover:text-surface'}`}
              onMouseEnter={currentPage === 1 ? undefined : handleMouseEnter}
              onMouseLeave={currentPage === 1 ? undefined : handleMouseLeave}
              aria-label="Previous collections"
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
              aria-label="Next collections"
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

export default FeaturedCollections;
