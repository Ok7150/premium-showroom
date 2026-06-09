import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const collectionsData = [
  {
    id: 1,
    title: "Architectural Bath",
    desc: "Sculptural freestanding tubs, luxury showers, and brushed gold fittings.",
    img: "/assets/bathroom.png",
    link: "#virtual-tour"
  },
  {
    id: 2,
    title: "Culinary Kitchens",
    desc: "Monolithic marble islands, modern veneer systems, and smart integration.",
    img: "/assets/kitchen.png",
    link: "#spotlight"
  },
  {
    id: 3,
    title: "Sculptural Living",
    desc: "Bespoke luxury sofas, marble low tables, and modern wall panelling.",
    img: "/assets/living.png",
    link: "#philosophy"
  },
  {
    id: 4,
    title: "Precision Lighting",
    desc: "Hand-blown glass chandeliers, designer sconces, and ambient profiles.",
    img: "/assets/lighting.png",
    link: "#spotlight"
  },
  {
    id: 5,
    title: "Wellness & Spa",
    desc: "Bespoke sauna cabins, steam showers, and sensory water fixtures.",
    img: "/assets/bathroom.png",
    link: "#virtual-tour"
  },
  {
    id: 6,
    title: "Bespoke Closets",
    desc: "Italian leather finishes, integrated LED wardrobes, and automated storage.",
    img: "/assets/living.png",
    link: "#philosophy"
  }
];

const Collections = () => {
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
      id="collections"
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
              Exquisite Galleries
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-light text-primary tracking-tight leading-tight">
              The Collections
            </h2>
            <p className="font-body text-sm text-muted leading-relaxed font-light">
              A masterfully curated selection of high-end architectural categories built to inspire the modern connoisseur. Scroll down to discover.
            </p>
          </div>

          {/* Cards Slides 2-7: Collections Gallery */}
          {collectionsData.map((item) => (
            <a 
              key={item.id}
              href={item.link} 
              className="flex-shrink-0 w-[80vw] sm:w-[450px] md:w-[500px] aspect-[16/11] block relative rounded-premium overflow-hidden border border-border shadow-premium bg-primary group"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover transition-all duration-[1.2s] cubic-bezier(0.16, 1, 0.3, 1) opacity-85 group-hover:scale-[1.08] group-hover:opacity-70"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/20 to-transparent z-2 flex flex-col justify-end p-8 md:p-10 transition-all duration-700 group-hover:from-primary/95 group-hover:via-primary/30">
                <h3 className="font-heading text-2xl md:text-3xl text-surface font-light tracking-wide mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                  {item.title}
                </h3>
                <p className="font-body text-xs text-white/70 tracking-wide opacity-0 translate-y-5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 delay-75">
                  {item.desc}
                </p>
              </div>
            </a>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Collections;
