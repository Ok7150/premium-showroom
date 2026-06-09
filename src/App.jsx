import React, { useEffect, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import LazySection from './components/LazySection';
import ScrollToTop from './components/ScrollToTop';

// Dynamic dynamic imports for deferred viewport components
const PhilosophyImport = () => import('./components/Philosophy');
const BrandShowcaseImport = () => import('./components/BrandShowcase');
const TrustBuilderImport = () => import('./components/TrustBuilder');
const CollectionsImport = () => import('./components/Collections');
const ProductCategoriesImport = () => import('./components/ProductCategories');
const FeaturedCollectionsImport = () => import('./components/FeaturedCollections');
const PortfolioImport = () => import('./components/Portfolio');
const VirtualTourImport = () => import('./components/VirtualTour');
const ShowroomExperienceImport = () => import('./components/ShowroomExperience');
const SpotlightImport = () => import('./components/Spotlight');
const TestimonialsImport = () => import('./components/Testimonials');
const BookingImport = () => import('./components/Booking');
const CTAImport = () => import('./components/CTA');
const FooterImport = () => import('./components/Footer');

function App() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  // Custom Cursor mouse tracking
  useEffect(() => {
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      if (cursorRef.current) {
        cursorRef.current.style.left = `${mouseX}px`;
        cursorRef.current.style.top = `${mouseY}px`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Follower smooth lag interpolation loop
    let animId;
    const animateFollower = () => {
      followerX += (mouseX - followerX) * 0.15;
      followerY += (mouseY - followerY) * 0.15;

      if (followerRef.current) {
        followerRef.current.style.left = `${followerX}px`;
        followerRef.current.style.top = `${followerY}px`;
      }
      animId = requestAnimationFrame(animateFollower);
    };
    animateFollower();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="bg-bg text-text min-h-screen">
      {/* Custom Cursor */}
      <div ref={cursorRef} className="custom-cursor hidden md:block" id="cursor" />
      <div ref={followerRef} className="custom-cursor-follower hidden md:block" id="cursor-follower" />

      {/* Navigation Header */}
      <Header />

      {/* Main Sections */}
      <main>
        {/* Above-the-fold content loaded instantly (Fast LCP) */}
        <Hero />

        {/* Viewport Lazy-Loaded Sections */}
        <LazySection importFunc={PhilosophyImport} placeholderHeight="500px" />
        <LazySection importFunc={BrandShowcaseImport} placeholderHeight="300px" />
        <LazySection importFunc={TrustBuilderImport} placeholderHeight="500px" />
        <LazySection importFunc={CollectionsImport} placeholderHeight="600px" />
        <LazySection importFunc={ProductCategoriesImport} placeholderHeight="600px" />
        <LazySection importFunc={FeaturedCollectionsImport} placeholderHeight="600px" />
        <LazySection importFunc={PortfolioImport} placeholderHeight="600px" />
        <LazySection importFunc={VirtualTourImport} placeholderHeight="700px" />
        <LazySection importFunc={ShowroomExperienceImport} placeholderHeight="600px" />
        <LazySection importFunc={SpotlightImport} placeholderHeight="600px" />
        <LazySection importFunc={TestimonialsImport} placeholderHeight="500px" />
        <LazySection importFunc={BookingImport} placeholderHeight="700px" />
        <LazySection importFunc={CTAImport} placeholderHeight="400px" />
      </main>

      {/* Footer */}
      <LazySection importFunc={FooterImport} placeholderHeight="350px" />

      {/* Floating Scroll to Top */}
      <ScrollToTop />
    </div>
  );
}

export default App;
