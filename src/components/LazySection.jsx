import React, { useState, useEffect, useRef, Suspense } from 'react';

const LazySection = ({ importFunc, placeholderHeight = "400px", children, ...props }) => {
  const [isIntersected, setIsIntersected] = useState(false);
  const sectionRef = useRef(null);

  // Lazy-load component dynamically on intersection
  const LazyComponent = React.useMemo(() => {
    if (importFunc) {
      return React.lazy(importFunc);
    }
    return null;
  }, [importFunc]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersected(true);
          observer.unobserve(entry.target); // Unobserve once loaded
        }
      },
      {
        root: null,
        rootMargin: "300px", // Preload when section is within 300px of viewport
        threshold: 0.01
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <div ref={sectionRef} {...props}>
      {isIntersected ? (
        LazyComponent ? (
          <Suspense fallback={<div style={{ height: placeholderHeight }} className="w-full flex items-center justify-center bg-bg/20" />}>
            <LazyComponent />
          </Suspense>
        ) : (
          children
        )
      ) : (
        <div style={{ height: placeholderHeight }} className="w-full flex items-center justify-center bg-bg/10" />
      )}
    </div>
  );
};

export default LazySection;
