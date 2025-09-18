import React, { useState } from 'react';
import P01_ProblemStatement from './P01_ProblemStatement';
import P01_NewBelief from './P01_NewBelief';

const Presupposition01Container = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    { component: P01_ProblemStatement, title: "Problem Statement" },
    { component: P01_NewBelief, title: "New Belief" }
  ];
  
  const CurrentSlideComponent = slides[currentSlide].component;
  
  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      // Move to next presupposition or continue with reveal.js
      window.Reveal?.next();
    }
  };
  
  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    } else {
      // Move to previous slide in reveal.js
      window.Reveal?.prev();
    }
  };
  
  return (
    <div className="presupposition-container">
      <CurrentSlideComponent />
      
      {/* Navigation controls */}
      <div className="micro-navigation">
        <button 
          onClick={prevSlide}
          className="nav-button"
          disabled={currentSlide === 0}
        >
          ← Previous
        </button>
        
        <div className="slide-indicator">
          {slides.map((_, index) => (
            <div 
              key={index}
              className={`indicator-dot ${currentSlide === index ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
        
        <button 
          onClick={nextSlide}
          className="nav-button"
        >
          {currentSlide === slides.length - 1 ? 'Next Presupposition' : 'Continue'} →
        </button>
      </div>
    </div>
  );
};

export default Presupposition01Container;
