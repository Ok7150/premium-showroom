import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Showcase details matching the user's checklist
const experienceCards = [
  {
    num: "01",
    area: "Tile Display Area",
    title: "The Marble & Tile Gallery",
    story: "Walk through an architectural display of bookmatched Calacatta Gold slabs, exotic granites, and handcrafted Italian ceramics. Each slab is suspended under natural-spectrum gallery lighting to reveal its raw mineral vein depth and natural crystalline structures.",
    img: "/assets/kitchen.png",
    alt: "Radha's Showroom Marble & Tile Gallery"
  },
  {
    num: "02",
    area: "Bathroom Display Area",
    title: "Bespoke Bath Suites",
    story: "Step into fully realized master bathroom sanctuaries. Experience floating freestanding solid-stone bathtubs, active therapeutic rain-shower displays, and wall-mounted brushed brass mixers styled in minimalist, high-end layouts.",
    img: "/assets/bathroom.png",
    alt: "Radha's Showroom Bespoke Bath Suites Exhibit"
  },
  {
    num: "03",
    area: "Electronics Zone",
    title: "The Smart Living Lounge",
    story: "Discover invisible home automation systems. Command hidden climate controls, flush-wall sound profiles, motorized architectural panels, and responsive lighting scenes with a single tactile touch from our master panel.",
    img: "/assets/living.png",
    alt: "Radha's Showroom Smart Living Lounge & Electronics Zone"
  },
  {
    num: "04",
    area: "Consultation Desk",
    title: "The Architect's Sanctuary",
    story: "A private consultation workspace equipped with full-scale material libraries, sample cases, and custom draughting desks. Collaborate directly with our design consultants over high-end architectural blueprints.",
    img: "/assets/hero_bg.png",
    alt: "Radha's Showroom Architectural Consultation Desk"
  },
  {
    num: "05",
    area: "Premium Collections",
    title: "The Chandelier Gallery",
    story: "Behold suspended statement lighting fixtures. Experience hand-blown amber glass globes, custom optical crystal rods, and brushed brass details that create beautiful, sculptural shadows across double-height gallery walls.",
    img: "/assets/lighting.png",
    alt: "Radha's Showroom Chandelier Gallery"
  }
];

const ShowroomExperience = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const cardRef = useRef(null);
  const imgRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    // Reveal header and first card on viewport scroll enter
    const reveal = gsap.fromTo([headerRef.current, cardRef.current],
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

  // Handle active card transitions
  const handlePageChange = (newIndex) => {
    if (newIndex < 0 || newIndex >= experienceCards.length) return;

    // Fade out active slide items (image & text contents)
    gsap.timeline()
      .to(imgRef.current, { opacity: 0, scale: 0.95, duration: 0.35, ease: 'power2.in' })
      .to(contentRef.current.children, { opacity: 0, y: 15, duration: 0.25, stagger: 0.05, ease: 'power2.in' }, '-=0.35')
      .add(() => {
        // Change slide state
        setCurrentIndex(newIndex);
      })
      // Fade in new slide items
      .to(imgRef.current, { opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out' })
      .to(contentRef.current.children, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out' }, '-=0.4');
  };

  const handleMouseEnter = () => document.body.classList.add('hovered');
  const handleMouseLeave = () => document.body.classList.remove('hovered');

  const card = experienceCards[currentIndex];

  return (
    <section 
      ref={containerRef} 
      className="py-32 md:py-44 bg-bg overflow-hidden relative" 
      id="showroom-experience"
    >
      <div className="max-width-showroom mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div ref={headerRef} className="mb-16">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold block mb-4">
            Curated Exhibits
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-light text-primary tracking-tight">
            The Showroom Experience
          </h2>
        </div>

        {/* Storytelling Frame (1 Card per Page) */}
        <div 
          ref={cardRef}
          className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16 items-center bg-surface rounded-premium shadow-premium border border-border overflow-hidden"
        >
          
          {/* Left: Large Editorial Photography */}
          <div className="aspect-[4/3] w-full overflow-hidden bg-primary relative">
            <img 
              ref={imgRef}
              src={card.img} 
              alt={card.alt} 
              className="w-full h-full object-cover transition-opacity duration-500"
              loading="lazy"
            />
          </div>

          {/* Right: Storytelling & Navigation */}
          <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-between h-full min-h-[400px]">
            
            {/* Story Text */}
            <div ref={contentRef} className="flex flex-col gap-6">
              <span className="text-[10px] uppercase tracking-widest text-accent font-bold">
                {card.num} &bull; {card.area}
              </span>
              <h3 className="font-heading text-3xl md:text-4xl text-primary font-light tracking-wide leading-tight">
                {card.title}
              </h3>
              <p className="font-body text-sm md:text-base text-muted leading-relaxed font-light">
                {card.story}
              </p>
            </div>

            {/* Pagination Controls */}
            <div className="flex justify-between items-center mt-12 pt-8 border-t border-border-light">
              <span className="font-body text-xs text-muted uppercase tracking-wider font-semibold">
                Area {currentIndex + 1} of {experienceCards.length}
              </span>
              
              <div className="flex gap-4">
                {/* Previous Card */}
                <button
                  onClick={() => handlePageChange(currentIndex - 1)}
                  disabled={currentIndex === 0}
                  className={`w-12 h-12 rounded-full border border-primary flex items-center justify-center transition-all duration-300 ${currentIndex === 0 ? 'border-primary/10 text-primary/20 cursor-not-allowed' : 'text-primary hover:bg-primary hover:text-surface'}`}
                  onMouseEnter={currentIndex === 0 ? undefined : handleMouseEnter}
                  onMouseLeave={currentIndex === 0 ? undefined : handleMouseLeave}
                  aria-label="Previous exhibit"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="19" y1="12" x2="5" y2="12"></line>
                    <polyline points="12 19 5 12 12 5"></polyline>
                  </svg>
                </button>
                {/* Next Card */}
                <button
                  onClick={() => handlePageChange(currentIndex + 1)}
                  disabled={currentIndex === experienceCards.length - 1}
                  className={`w-12 h-12 rounded-full border border-primary flex items-center justify-center transition-all duration-300 ${currentIndex === experienceCards.length - 1 ? 'border-primary/10 text-primary/20 cursor-not-allowed' : 'text-primary hover:bg-primary hover:text-surface'}`}
                  onMouseEnter={currentIndex === experienceCards.length - 1 ? undefined : handleMouseEnter}
                  onMouseLeave={currentIndex === experienceCards.length - 1 ? undefined : handleMouseLeave}
                  aria-label="Next exhibit"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ShowroomExperience;
