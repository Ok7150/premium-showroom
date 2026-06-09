import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// 6 premium client testimonials to demonstrate 3-per-page pagination
const testimonialsData = [
  {
    id: 1,
    name: "Aryan Sharma",
    project: "Sector 9 Villa, Chandigarh",
    review: "The monolithic black marble kitchen island is the absolute centerpiece of our home. Radha's Showroom delivered craftsmanship that surpassed all Italian design imports we considered.",
    rating: 5,
    photo: "/assets/living.png" // Using existing visual assets for high-quality client project contexts
  },
  {
    id: 2,
    name: "Meera Sen",
    project: "DLF Phase V Penthouse, Gurugram",
    review: "The freestanding stone tub and gold wall mixers transformed our master bathroom suite into a private spa. Their attention to material seams and alignment is outstanding.",
    rating: 5,
    photo: "/assets/bathroom.png"
  },
  {
    id: 3,
    name: "Vikramaditya Roy",
    project: "Lutyens Estate, New Delhi",
    review: "Their curated Calacatta Gold bookmatched slabs are breathtaking. The final installation feels less like wall cladding and more like a museum-quality sculptural painting.",
    rating: 5,
    photo: "/assets/kitchen.png"
  },
  {
    id: 4,
    name: "Ananya Kapoor",
    project: "Bella Vista Estate, Panchkula",
    review: "The invisible home automation and motorized wall panels work seamlessly. Radha's Showroom integrated high-tech performance with a warm, minimalist aesthetic.",
    rating: 5,
    photo: "/assets/living.png"
  },
  {
    id: 5,
    name: "Kabir Mehta",
    project: "Golf Links Mansion, New Delhi",
    review: "The hand-blown glass chandelier suspended in our double-height lounge creates beautiful shadows. A spectacular fixture that commands attention from every angle.",
    rating: 5,
    photo: "/assets/lighting.png"
  },
  {
    id: 6,
    name: "Shreya Ghoshal",
    project: "Waterfront Penthouse, Mumbai",
    review: "Bespoke sauna configurations and copper details have elevated our wellness zone. Radha's team collaborated flawlessly with our chief architect.",
    rating: 5,
    photo: "/assets/bathroom.png"
  }
];

const ITEMS_PER_PAGE = 3;

const Testimonials = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);

  const totalPages = Math.ceil(testimonialsData.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = testimonialsData.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  useEffect(() => {
    // Stagger reveal of section header and testimonial cards on scroll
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

    const cards = gridRef.current.querySelectorAll('.testimonial-card');
    
    gsap.to(cards, {
      opacity: 0,
      x: newPage > currentPage ? -30 : 30, // Slide left if next, right if previous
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
    const cards = gridRef.current.querySelectorAll('.testimonial-card');
    
    gsap.set(cards, { 
      opacity: 0, 
      x: currentPage === 1 ? 30 : -30 // Slide in from right if page 1, left if page 2
    });
    
    gsap.to(cards, {
      opacity: 1,
      x: 0,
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
      className="py-32 md:py-44 bg-bg overflow-hidden relative" 
      id="testimonials"
    >
      <div className="max-width-showroom mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-[700px] mx-auto mb-20">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold block mb-4">
            Client Perspectives
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-light text-primary tracking-tight mb-6">
            Bespoke Testimonials
          </h2>
          <p className="font-body text-base text-muted">
            Hear from the distinguished architects, interior designers, and estate builders who have experienced the quality of Radha's Showroom.
          </p>
        </div>

        {/* Testimonials Grid (3 Cards Per Page) */}
        <div 
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 min-h-[380px]"
        >
          {currentItems.map((item) => (
            <div 
              key={item.id}
              className="testimonial-card flex flex-col justify-between p-8 rounded-premium bg-white/70 backdrop-blur-md border border-white/60 shadow-premium transition-all duration-500 hover:shadow-premium-hover hover:border-accent/40"
            >
              {/* Top: Star Ratings & Content */}
              <div>
                {/* 5 Gold Stars */}
                <div className="flex gap-1 mb-6 text-accent">
                  {[...Array(item.rating)].map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                  ))}
                </div>
                
                {/* Review Copy */}
                <p className="font-body text-sm md:text-base text-secondary leading-relaxed font-light italic mb-8">
                  "{item.review}"
                </p>
              </div>

              {/* Bottom: Client Profile */}
              <div className="flex items-center gap-4 pt-6 border-t border-border-light/50">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-border flex-shrink-0">
                  <img 
                    src={item.photo} 
                    alt={item.name} 
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h4 className="font-body text-sm font-semibold text-primary mb-0.5">{item.name}</h4>
                  <p className="text-[10px] tracking-wider uppercase text-accent font-semibold">{item.project}</p>
                </div>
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
              aria-label="Previous testimonials"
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
              aria-label="Next testimonials"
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

export default Testimonials;
