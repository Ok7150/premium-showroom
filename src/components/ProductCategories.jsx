import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// 8 product categories matching user list exactly
const categoriesData = [
  {
    id: 1,
    title: "Floor Tiles",
    desc: "Bespoke large-format porcelain and stone slabs designed for heavy-traffic architectural flooring.",
    img: "/assets/kitchen.png"
  },
  {
    id: 2,
    title: "Wall Tiles",
    desc: "Textured ceramic panels, handcrafted mosaics, and bookmatched stone slabs for accent features.",
    img: "/assets/kitchen.png"
  },
  {
    id: 3,
    title: "Marble Collection",
    desc: "Direct imports of Calacatta Gold, Carrara, and Onyx blocks selected from Italian quarries.",
    img: "/assets/kitchen.png"
  },
  {
    id: 4,
    title: "Sanitaryware",
    desc: "Minimalist freestanding tubs, tankless smart commodes, and custom composite basins.",
    img: "/assets/bathroom.png"
  },
  {
    id: 5,
    title: "Bathroom Fittings",
    desc: "Brushed gold shower columns, automated thermostats, and wall-mounted basin mixers.",
    img: "/assets/bathroom.png"
  },
  {
    id: 6,
    title: "Kitchen Solutions",
    desc: "Modular Italian kitchen cabinets, monolithic stone islands, and soft-close storage setups.",
    img: "/assets/kitchen.png"
  },
  {
    id: 7,
    title: "Electronics",
    desc: "Invisible multi-room sound profiles, flush wall interfaces, and smart climate controls.",
    img: "/assets/living.png"
  },
  {
    id: 8,
    title: "Home Appliances",
    desc: "Integrated designer ovens, cooling columns, and professional induction cooktops.",
    img: "/assets/kitchen.png"
  }
];

const ProductCategories = () => {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const container = containerRef.current;
    
    if (!track || !container) return;

    // Calculate translation amount (total width of scrolling track minus browser viewport width)
    const getScrollAmount = () => {
      const trackWidth = track.scrollWidth;
      const windowWidth = window.innerWidth;
      return -(trackWidth - windowWidth + 96); // includes safety layout padding
    };

    // GSAP ScrollTrigger to pin the section and scroll horizontally
    const scrollTween = gsap.fromTo(track,
      { x: 0 },
      {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top 10%', // Pin when section is near top of viewport
          end: () => `+=${track.scrollWidth - window.innerWidth + 200}`, // Scroll length proportional to track width
          scrub: 1.2, // Smooth scroll dampening
          pin: true, // Pin section in place
          invalidateOnRefresh: true, // Recalculate dimensions on window resize
        }
      }
    );

    // Refresh ScrollTrigger once loaded to avoid width offset calculations
    ScrollTrigger.refresh();

    return () => {
      scrollTween.scrollTrigger?.kill();
    };
  }, []);

  const handleMouseEnter = () => document.body.classList.add('hovered');
  const handleMouseLeave = () => document.body.classList.remove('hovered');

  return (
    <section 
      ref={containerRef} 
      className="py-24 bg-surface overflow-hidden relative" 
      id="product-categories"
    >
      {/* Horizontal Scrolling Wrapper */}
      <div className="w-full flex items-center h-full px-6 md:px-12">
        <div 
          ref={trackRef}
          className="flex gap-8 items-center flex-nowrap will-change-transform"
        >
          
          {/* Slide 1: Editorial Title Block */}
          <div className="flex-shrink-0 w-[85vw] md:w-[450px] flex flex-col gap-6 pr-10">
            <span className="text-xs uppercase tracking-widest text-accent font-semibold block">
              Explore Spaces
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-light text-primary tracking-tight leading-tight">
              Product Categories
            </h2>
            <p className="font-body text-sm text-muted leading-relaxed font-light">
              Discover the complete layout portfolio of Radha's Showroom, curating everything from bespoke slab stones to smart home systems.
            </p>
          </div>

          {/* Cards Slides 2-9: Categories Gallery */}
          {categoriesData.map((item) => (
            <div 
              key={item.id}
              className="flex-shrink-0 w-[75vw] sm:w-[320px] md:w-[350px] flex flex-col gap-6 p-6 rounded-premium bg-surface border border-border shadow-premium transition-all duration-500 hover:shadow-premium-hover hover:border-accent/40 hover:-translate-y-1.5 group"
            >
              {/* Category Image with Hover Zoom */}
              <div 
                className="relative aspect-video w-full rounded-2xl overflow-hidden bg-primary"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Title & Description */}
              <div className="flex flex-col gap-2">
                <h3 className="font-heading text-2xl text-primary font-medium group-hover:text-accent transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="font-body text-xs md:text-sm text-muted leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default ProductCategories;
