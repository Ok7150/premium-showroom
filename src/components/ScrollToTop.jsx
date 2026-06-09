import React, { useState, useEffect } from 'react';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button once scrolled past 400px
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleMouseEnter = () => document.body.classList.add('hovered');
  const handleMouseLeave = () => document.body.classList.remove('hovered');

  // Magnetic hover pull
  const handleMouseMove = (e) => {
    const btn = e.currentTarget;
    const bound = btn.getBoundingClientRect();
    const mouseX = e.clientX - bound.left;
    const mouseY = e.clientY - bound.top;
    const centerX = bound.width / 2;
    const centerY = bound.height / 2;
    btn.style.transform = `translate(${(mouseX - centerX) * 0.25}px, ${(mouseY - centerY) * 0.25}px) scale(1.05)`;
  };

  const handleMouseReset = (e) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <button
      onClick={scrollToTop}
      onMouseMove={handleMouseMove}
      onMouseOut={handleMouseReset}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`fixed bottom-8 right-8 w-14 h-14 rounded-full bg-primary/95 backdrop-blur-md border border-accent/40 text-accent shadow-premium z-50 flex items-center justify-center transition-all duration-500 cursor-pointer ${
        isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-90 pointer-events-none'
      } hover:bg-accent hover:text-primary hover:border-primary`}
      aria-label="Scroll to top"
    >
      <svg 
        width="18" 
        height="18" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      >
        <line x1="12" y1="19" x2="12" y2="5"></line>
        <polyline points="5 12 12 5 19 12"></polyline>
      </svg>
    </button>
  );
};

export default ScrollToTop;
