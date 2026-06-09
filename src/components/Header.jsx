import React, { useState, useEffect, useRef } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuToggleRef = useRef(null);

  // Monitor scroll for header background transition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle custom cursor hover triggers
  const handleMouseEnter = () => document.body.classList.add('hovered');
  const handleMouseLeave = () => document.body.classList.remove('hovered');

  // Magnetic interaction feel for elements
  const handleMouseMove = (e, strength = 0.25) => {
    const btn = e.currentTarget;
    const bound = btn.getBoundingClientRect();
    const mouseX = e.clientX - bound.left;
    const mouseY = e.clientY - bound.top;
    const centerX = bound.width / 2;
    const centerY = bound.height / 2;
    const deltaX = mouseX - centerX;
    const deltaY = mouseY - centerY;
    btn.style.transform = `translate(${deltaX * strength}px, ${deltaY * strength}px)`;
  };

  const handleMouseReset = (e) => {
    e.currentTarget.style.transform = '';
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  const handleMenuLinkClick = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = '';
  };

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-100 transition-all duration-500 ${isScrolled ? 'py-4.5 bg-bg/85 backdrop-blur-md border-b border-border/50' : 'py-8'}`}>
        <div className="max-width-showroom mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <a 
            href="#" 
            className={`font-heading text-2xl md:text-3xl font-semibold tracking-widest uppercase transition-colors duration-300 flex items-center gap-2 z-102 ${(isScrolled && !isMenuOpen) ? 'text-primary' : 'text-white'}`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onMouseMove={(e) => handleMouseMove(e, 0.15)}
            onMouseOut={handleMouseReset}
          >
            Radha's<span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
          </a>

          {/* Desktop Nav links */}
          <nav className="hidden md:flex gap-12 items-center">
            {['Philosophy', 'Collections', 'Virtual Tour', 'Spotlight', 'Booking'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className={`text-xs uppercase tracking-widest font-medium relative py-2 transition-colors duration-300 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-accent after:transition-all after:duration-300 hover:after:w-full ${isScrolled ? 'text-secondary' : 'text-white/80 hover:text-white'}`}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                {item}
              </a>
            ))}
          </nav>

          {/* CTA & Menu Toggle */}
          <div className="flex items-center gap-6">
            <a
              href="#booking"
              className={`hidden sm:inline-flex items-center justify-center h-11 px-6 text-xs font-semibold uppercase tracking-widest rounded-full transition-all duration-300 ${isScrolled ? 'text-primary border-primary hover:bg-primary hover:text-surface' : 'text-white border-white/30 hover:bg-white hover:text-primary'}`}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Reserve Tour
            </a>

            <button
              ref={menuToggleRef}
              onClick={toggleMenu}
              className="flex flex-col gap-1.5 p-2 w-10 bg-transparent border-none cursor-pointer z-102"
              aria-label="Toggle menu"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onMouseMove={(e) => handleMouseMove(e, 0.3)}
              onMouseOut={handleMouseReset}
            >
              <span className={`h-0.5 transition-all duration-300 ${isMenuOpen ? 'w-full translate-y-2 rotate-45' : 'w-full'} ${(isScrolled && !isMenuOpen) ? 'bg-primary' : 'bg-white'}`}></span>
              <span className={`h-0.5 transition-all duration-300 ${isMenuOpen ? 'opacity-0 w-full' : 'w-full'} ${(isScrolled && !isMenuOpen) ? 'bg-primary' : 'bg-white'}`}></span>
              <span className={`h-0.5 transition-all duration-300 ${isMenuOpen ? 'w-full -translate-y-2 -rotate-45' : 'w-full'} ${(isScrolled && !isMenuOpen) ? 'bg-primary' : 'bg-white'}`}></span>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Overlay Menu */}
      <div className={`fixed top-0 left-0 w-full h-full bg-primary z-101 flex items-center justify-center p-12 transition-transform duration-800 cubic-bezier(0.85, 0, 0.15, 1) ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="max-width-showroom w-full grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-20 items-center">
          <div className="flex flex-col gap-8">
            {[
              { num: '01', label: 'Philosophy', id: 'philosophy' },
              { num: '02', label: 'Collections', id: 'collections' },
              { num: '03', label: 'Virtual Tour', id: 'virtual-tour' },
              { num: '04', label: 'Spotlight', id: 'spotlight' },
              { num: '05', label: 'Book Appointment', id: 'booking' }
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={handleMenuLinkClick}
                className="font-heading text-4xl sm:text-5xl md:text-6xl text-white/40 font-light tracking-wide transition-all duration-500 hover:text-white hover:translate-x-5"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <span className="font-body text-sm text-accent mr-6">{item.num}</span>
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-10 pl-0 md:pl-12 border-l-0 md:border-l border-white/10 text-white/60">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-accent mb-4 font-semibold">The Showroom</h4>
              <p className="text-lg leading-relaxed text-surface font-light">
                Plot 14, Sector 9-D<br />
                Madhya Marg, Chandigarh<br />
                India
              </p>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest text-accent mb-4 font-semibold">Inquiries</h4>
              <p className="text-lg leading-relaxed text-surface font-light">
                concierge@radhasshowroom.com<br />
                +91 172 555 0198
              </p>
            </div>
            <div className="flex gap-6">
              {['Instagram', 'Pinterest', 'LinkedIn'].map((soc) => (
                <a
                  key={soc}
                  href="#"
                  className="text-xs uppercase tracking-widest text-white/60 hover:text-accent"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  {soc}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
