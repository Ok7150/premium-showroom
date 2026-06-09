import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Custom GSAP Counter sub-component for trust metrics
const MetricCounter = ({ targetValue, suffix = "", delay = 0 }) => {
  const counterRef = useRef(null);

  useEffect(() => {
    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: targetValue,
      duration: 2.2,
      ease: 'power3.out',
      delay: delay,
      onUpdate: () => {
        if (counterRef.current) {
          const formattedVal = Math.floor(obj.val).toLocaleString();
          counterRef.current.textContent = formattedVal + suffix;
        }
      }
    });

    return () => tween.kill();
  }, [targetValue, suffix, delay]);

  return <span ref={counterRef}>0{suffix}</span>;
};

const Hero = () => {
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const contentRef = useRef(null);
  const metricsRef = useRef(null);

  useEffect(() => {
    // Parallax background scroll effect with ScrollTrigger
    const bgAnimation = gsap.fromTo(bgRef.current, 
      { yPercent: 0, scale: 1.05 },
      {
        yPercent: 20,
        scale: 1.15,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      }
    );

    // Staggered text reveals
    const tl = gsap.timeline();
    tl.fromTo(contentRef.current.children, 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: 'power4.out', delay: 0.2 }
    )
    .fromTo(metricsRef.current.children,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power3.out' },
      '-=0.6'
    );

    return () => {
      bgAnimation.scrollTrigger?.kill();
    };
  }, []);

  const handleMouseEnter = () => document.body.classList.add('hovered');
  const handleMouseLeave = () => document.body.classList.remove('hovered');

  const handleMouseMove = (e, strength = 0.2) => {
    const btn = e.currentTarget;
    const bound = btn.getBoundingClientRect();
    const mouseX = e.clientX - bound.left;
    const mouseY = e.clientY - bound.top;
    btn.style.transform = `translate(${(mouseX - bound.width / 2) * strength}px, ${(mouseY - bound.height / 2) * strength}px)`;
  };

  const handleMouseReset = (e) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <section 
      ref={heroRef} 
      className="min-h-screen w-full relative flex flex-col justify-center items-center overflow-hidden bg-primary text-surface pt-32 pb-20"
      id="hero"
    >
      {/* Background Image Container */}
      <div className="absolute top-0 left-0 w-full h-full z-1 overflow-hidden">
        <div 
          ref={bgRef}
          className="w-full h-full bg-cover bg-center brightness-[0.35]"
          style={{ backgroundImage: "url('/assets/hero_bg.png')" }}
        />
      </div>

      {/* Content */}
      <div className="max-width-showroom w-full mx-auto px-6 md:px-12 relative z-2 flex-1 flex flex-col justify-center gap-16">
        
        {/* Editorial Heading Section */}
        <div ref={contentRef} className="max-w-[1000px] flex flex-col gap-6 mt-8">
          <span className="font-body text-xs md:text-sm uppercase tracking-widest text-accent font-semibold block">
            Est. 1998 &bull; Radha's Showroom
          </span>
          
          <h1 className="font-heading text-4xl sm:text-6xl md:text-[80px] leading-[1.05] font-light tracking-tight">
            Transform Every Space<br />Into A Statement Of Luxury
          </h1>
          
          <p className="font-body text-sm sm:text-base md:text-lg text-white/80 leading-relaxed max-w-[700px] mb-4">
            Premium Tiles, Sanitaryware, Bathroom Solutions, Electronics & Home Appliances Under One Roof.
          </p>

          <div className="flex flex-wrap gap-6">
            <a 
              href="#collections" 
              className="inline-flex items-center justify-center h-14 px-10 rounded-full bg-accent text-primary text-xs font-semibold uppercase tracking-widest border border-accent hover:bg-primary hover:text-surface transition-all duration-500"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onMouseMove={(e) => handleMouseMove(e, 0.25)}
              onMouseOut={handleMouseReset}
            >
              Explore Collection
            </a>
            <a 
              href="#booking" 
              className="inline-flex items-center justify-center h-14 px-10 rounded-full bg-transparent text-white text-xs font-semibold uppercase tracking-widest border border-white/30 hover:bg-white hover:text-primary transition-all duration-500"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onMouseMove={(e) => handleMouseMove(e, 0.2)}
              onMouseOut={handleMouseReset}
            >
              Visit Showroom
            </a>
          </div>
        </div>

        {/* Glassmorphic Metrics Row */}
        <div 
          ref={metricsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-[1200px]"
        >
          {[
            { id: 1, target: 10000, suffix: "+", label: "Products Available" },
            { id: 2, target: 20, suffix: "+", label: "Premium Brands" },
            { id: 3, target: 15, suffix: "+", label: "Years Experience" },
            { id: 4, target: 5000, suffix: "+", label: "Happy Customers" }
          ].map((metric, index) => (
            <div 
              key={metric.id}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col justify-center items-center text-center transition-all duration-500 hover:bg-white/10 hover:border-white/30"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <span className="font-heading text-3xl md:text-4xl text-accent font-semibold mb-2">
                <MetricCounter targetValue={metric.target} suffix={metric.suffix} delay={0.6 + index * 0.1} />
              </span>
              <span className="text-[10px] tracking-widest uppercase text-white/50 font-semibold">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

      </div>

      {/* Scroll Down Indicator */}
      <div 
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-2 hidden lg:flex flex-col items-center gap-3 text-[10px] tracking-widest uppercase text-white/30 cursor-pointer"
        onClick={() => document.getElementById('philosophy')?.scrollIntoView({ behavior: 'smooth' })}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <span>Discover More</span>
        <div className="w-[1px] h-10 bg-white/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[20px] bg-accent animate-[scrollDown_2s_infinite_cubic-bezier(0.16,1,0.3,1)]"></div>
        </div>
      </div>
      
      <style>{`
        @keyframes scrollDown {
          0% { transform: translateY(-100%); }
          80% { transform: translateY(200%); }
          100% { transform: translateY(200%); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
