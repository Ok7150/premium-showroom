import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Booking = () => {
  const [focusType, setFocusType] = useState('tour');
  const [isSuccess, setIsSuccess] = useState(false);
  const containerRef = useRef(null);
  const infoRef = useRef(null);
  const cardRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    // Reveal text and form card staggeringly
    const reveal = gsap.fromTo([infoRef.current, cardRef.current],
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

  // Animating the success modal trigger
  useEffect(() => {
    if (isSuccess) {
      document.body.style.overflow = 'hidden';
      gsap.fromTo(modalRef.current,
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, visibility: 'visible', duration: 0.5, ease: 'power4.out' }
      );
    } else {
      document.body.style.overflow = '';
      gsap.to(modalRef.current, {
        scale: 0.9,
        opacity: 0,
        duration: 0.4,
        onComplete: () => {
          gsap.set(modalRef.current, { visibility: 'hidden' });
        }
      });
    }
  }, [isSuccess]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    e.target.reset();
  };

  const handleMouseEnter = () => document.body.classList.add('hovered');
  const handleMouseLeave = () => document.body.classList.remove('hovered');

  return (
    <section 
      ref={containerRef} 
      className="py-32 md:py-44 bg-bg relative" 
      id="booking"
    >
      <div className="max-width-showroom mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-20 items-start">
        
        {/* Left Col: Info desk */}
        <div ref={infoRef} className="max-w-[480px]">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold block mb-4">
            Concierge Desk
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-light text-primary tracking-tight mb-6">
            Arrange Your Private Tour
          </h2>
          <p className="font-body text-base text-muted leading-relaxed mb-6">
            Experience Radha's Showroom in total privacy. We offer exclusive viewings tailored to architects, interior designers, and discerning homeowners.
          </p>
          <p className="font-body text-sm text-muted/80 leading-relaxed mb-12">
            Please reserve your consultation slot. A design specialist will reach out within 2 hours to curate your tour experience.
          </p>

          <div className="flex flex-col gap-8">
            <div className="flex gap-6">
              <div className="w-14 h-14 bg-surface border border-border rounded-premium flex items-center justify-center text-accent shadow-premium flex-shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              </div>
              <div>
                <h4 className="font-body text-base font-semibold text-primary mb-1">Private Time Slots</h4>
                <p className="text-sm text-muted">Monday to Sunday: 10:00 AM – 8:00 PM</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-14 h-14 bg-surface border border-border rounded-premium flex items-center justify-center text-accent shadow-premium flex-shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div>
                <h4 className="font-body text-base font-semibold text-primary mb-1">Showroom Location</h4>
                <p className="text-sm text-muted">Madhya Marg, Sector 9-D, Chandigarh</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Booking Form Card */}
        <div 
          ref={cardRef} 
          className="bg-surface p-8 md:p-14 rounded-premium shadow-premium-hover border border-border"
        >
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-2.5">
              <label className="text-[10px] uppercase tracking-wider font-bold text-primary" htmlFor="booking-name">Full Name</label>
              <input 
                type="text" 
                id="booking-name" 
                required 
                placeholder="e.g., Aryan Sharma" 
                className="h-14 rounded-xl border border-border px-5 bg-bg text-sm text-primary transition-all duration-300 focus:outline-none focus:border-accent focus:bg-surface focus:shadow-[0_0_0_4px_rgba(200,169,107,0.08)]"
              />
            </div>
            
            <div className="flex flex-col gap-2.5">
              <label className="text-[10px] uppercase tracking-wider font-bold text-primary" htmlFor="booking-phone">Phone Number</label>
              <input 
                type="tel" 
                id="booking-phone" 
                required 
                placeholder="e.g., +91 98765 43210" 
                className="h-14 rounded-xl border border-border px-5 bg-bg text-sm text-primary transition-all duration-300 focus:outline-none focus:border-accent focus:bg-surface focus:shadow-[0_0_0_4px_rgba(200,169,107,0.08)]"
              />
            </div>

            <div className="md:col-span-2 flex flex-col gap-2.5">
              <label className="text-[10px] uppercase tracking-wider font-bold text-primary" htmlFor="booking-email">Email Address</label>
              <input 
                type="email" 
                id="booking-email" 
                required 
                placeholder="e.g., aryan@designhouse.com" 
                className="h-14 rounded-xl border border-border px-5 bg-bg text-sm text-primary transition-all duration-300 focus:outline-none focus:border-accent focus:bg-surface focus:shadow-[0_0_0_4px_rgba(200,169,107,0.08)]"
              />
            </div>

            <div className="flex flex-col gap-2.5">
              <label className="text-[10px] uppercase tracking-wider font-bold text-primary" htmlFor="booking-date">Preferred Date</label>
              <input 
                type="date" 
                id="booking-date" 
                required 
                className="h-14 rounded-xl border border-border px-5 bg-bg text-sm text-primary transition-all duration-300 focus:outline-none focus:border-accent focus:bg-surface focus:shadow-[0_0_0_4px_rgba(200,169,107,0.08)]"
              />
            </div>

            <div className="flex flex-col gap-2.5">
              <label className="text-[10px] uppercase tracking-wider font-bold text-primary" htmlFor="booking-time">Preferred Time</label>
              <select 
                id="booking-time" 
                required 
                className="h-14 rounded-xl border border-border px-5 bg-bg text-sm text-primary transition-all duration-300 focus:outline-none focus:border-accent focus:bg-surface focus:shadow-[0_0_0_4px_rgba(200,169,107,0.08)]"
              >
                <option value="" disabled>Select Slot</option>
                <option value="morning">Morning (10:00 AM - 1:00 PM)</option>
                <option value="afternoon">Afternoon (1:00 PM - 5:00 PM)</option>
                <option value="evening">Evening (5:00 PM - 8:00 PM)</option>
              </select>
            </div>

            {/* Consultation focus custom cards */}
            <div className="md:col-span-2 flex flex-col gap-2.5">
              <label className="text-[10px] uppercase tracking-wider font-bold text-primary">Consultation Focus</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { key: 'tour', label: 'Private Tour', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 22s1-4 4-4h5c3 0 4 4 4 4M9 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"></path></svg> },
                  { key: 'architect', label: 'Architect Desk', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg> },
                  { key: 'material', label: 'Material Pick', icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle></svg> }
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setFocusType(opt.key)}
                    className={`border-1.5 rounded-xl p-4 text-center cursor-pointer flex flex-col items-center gap-2 transition-all duration-300 ${focusType === opt.key ? 'border-accent bg-gold-light border-solid text-accent' : 'border-dashed border-border text-muted hover:border-accent hover:text-accent'}`}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    {opt.icon}
                    <span className="text-[10px] tracking-wider uppercase font-semibold">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-2 flex flex-col gap-2.5">
              <label className="text-[10px] uppercase tracking-wider font-bold text-primary" htmlFor="booking-notes">Special Requests & Architect Details</label>
              <textarea 
                id="booking-notes" 
                placeholder="Describe your project, timeline, or architect references..." 
                className="min-h-[120px] rounded-xl border border-border p-5 bg-bg text-sm text-primary resize-y transition-all duration-300 focus:outline-none focus:border-accent focus:bg-surface focus:shadow-[0_0_0_4px_rgba(200,169,107,0.08)]"
              />
            </div>

            <div className="md:col-span-2 mt-4">
              <button 
                type="submit" 
                className="w-full inline-flex items-center justify-center h-14 rounded-full bg-accent text-primary text-xs font-semibold uppercase tracking-widest border border-accent hover:bg-primary hover:text-surface transition-all duration-500 cursor-pointer"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                Submit Reservation Request &rarr;
              </button>
            </div>
          </form>
        </div>

      </div>

      {/* Success Notification Modal popup */}
      <div 
        ref={modalRef}
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-[500px] bg-surface rounded-premium shadow-[0_30px_80px_rgba(15,23,42,0.15)] border border-border p-12 text-center z-[1010] opacity-0 invisible"
      >
        <div className="w-20 h-20 bg-gold-light text-accent rounded-full flex items-center justify-center mx-auto mb-6">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <h3 className="font-heading text-3xl text-primary font-semibold mb-4">Request Received</h3>
        <p className="font-body text-sm text-muted leading-relaxed mb-8">
          Thank you. Your reservation request has been transmitted. A concierge design partner will verify your appointment slot and send a digital pass shortly.
        </p>
        <button 
          onClick={() => setIsSuccess(false)}
          className="w-full inline-flex items-center justify-center h-14 rounded-full bg-primary text-surface text-xs font-semibold uppercase tracking-widest border border-primary hover:bg-accent hover:border-accent hover:text-primary transition-all duration-300 cursor-pointer"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          Close Panel
        </button>
      </div>

    </section>
  );
};

export default Booking;
