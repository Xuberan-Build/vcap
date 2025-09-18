import React, { useState, useEffect, useRef } from 'react';

const RevealAnimatedText = ({ text, animation = 'divine-reveal', delay = 0, className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef();

  useEffect(() => {
    const handleSlideChanged = () => {
      // Reset animation
      setIsVisible(false);
      
      // Check if this element is in the current slide
      setTimeout(() => {
        if (elementRef.current) {
          const currentSlide = document.querySelector('.reveal .slides section.present');
          if (currentSlide && currentSlide.contains(elementRef.current)) {
            setIsVisible(true);
          }
        }
      }, 100); // Small delay to ensure slide transition is complete
    };

    // Listen for Reveal.js events
    if (window.Reveal) {
      window.Reveal.on('slidechanged', handleSlideChanged);
      window.Reveal.on('ready', handleSlideChanged);
      
      // Trigger immediately if already initialized
      handleSlideChanged();
    }

    return () => {
      if (window.Reveal) {
        window.Reveal.off('slidechanged', handleSlideChanged);
        window.Reveal.off('ready', handleSlideChanged);
      }
    };
  }, []);

  return (
    <span 
      ref={elementRef}
      className={`${animation} ${isVisible ? 'visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}s` }}
    >
      {text}
    </span>
  );
};

export default RevealAnimatedText;
