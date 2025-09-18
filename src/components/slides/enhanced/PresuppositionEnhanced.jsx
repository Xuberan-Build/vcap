import React, { useState } from 'react';
import TypewriterText from '../../kinetic/TypewriterText';
import { useScrollReveal, getAnimationClasses } from '../../utils/animationUtils';

const PresuppositionEnhanced = ({ 
  number, 
  title, 
  explanation, 
  visual, 
  challenge,
  originalSlide 
}) => {
  const [showEnhanced, setShowEnhanced] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [titleRef, titleVisible] = useScrollReveal();

  // If not enhanced, show original slide
  if (!showEnhanced) {
    return (
      <div className="presupposition-container">
        <button 
          onClick={() => setShowEnhanced(true)}
          className="enhance-button"
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: '#F59E0B',
            color: 'white',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '6px',
            cursor: 'pointer',
            zIndex: 10
          }}
        >
          🎬 Enhance
        </button>
        {originalSlide}
      </div>
    );
  }

  // Enhanced version with micro-slides
  return (
    <section className="presupposition-enhanced" data-background="linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)">
      
      {/* Step 0: Title Reveal */}
      {currentStep === 0 && (
        <div className="micro-slide" ref={titleRef}>
          <div className="slide-content">
            <div className="presupposition-number">
              <TypewriterText 
                text={`${number}.`}
                speed={200}
                className="kinetic-h1"
                style={{ color: '#F59E0B' }}
              />
            </div>
            <h1>
              <TypewriterText 
                text={title}
                speed={60}
                startDelay={1000}
                className="kinetic-h1"
              />
            </h1>
            <div className={getAnimationClasses('fade-in-up', titleVisible, 3)}>
              <button onClick={() => setCurrentStep(1)} className="continue-button">
                Explore This Concept →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 1: Explanation with kinetic typography */}
      {currentStep === 1 && (
        <div className="micro-slide">
          <div className="slide-content">
            <div className="explanation-content">
              <TypewriterText 
                text={explanation}
                speed={25}
                className="kinetic-body"
              />
            </div>
            <div className="step-navigation">
              <button onClick={() => setCurrentStep(0)}>← Back</button>
              <button onClick={() => setCurrentStep(2)}>See Visual →</button>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Visual Metaphor */}
      {currentStep === 2 && (
        <div className="micro-slide">
          <div className="slide-content">
            {visual}
            <div className="step-navigation">
              <button onClick={() => setCurrentStep(1)}>← Back</button>
              <button onClick={() => setCurrentStep(3)}>Challenge →</button>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Challenge Question */}
      {currentStep === 3 && (
        <div className="micro-slide">
          <div className="slide-content">
            <div className="challenge-section">
              <h3>
                <TypewriterText 
                  text="Challenge:"
                  speed={100}
                  className="kinetic-h3"
                  style={{ color: '#F59E0B' }}
                />
              </h3>
              <TypewriterText 
                text={challenge}
                speed={30}
                startDelay={1200}
                className="kinetic-body"
              />
              <div style={{ marginTop: '2rem', opacity: 0, animation: 'fadeIn 1s ease-out 4s forwards' }}>
                <textarea 
                  placeholder="Your reflection..."
                  className="reflection-input"
                  rows={3}
                />
              </div>
            </div>
            <div className="step-navigation">
              <button onClick={() => setCurrentStep(2)}>← Back</button>
              <button onClick={() => setShowEnhanced(false)}>Back to Original</button>
              <button onClick={() => window.Reveal?.next()}>Next →</button>
            </div>
          </div>
        </div>
      )}

      {/* Progress dots */}
      <div className="micro-progress">
        {[0,1,2,3].map(step => (
          <div 
            key={step}
            className={`progress-dot ${currentStep === step ? 'active' : ''}`}
            onClick={() => setCurrentStep(step)}
          />
        ))}
      </div>
    </section>
  );
};

export default PresuppositionEnhanced;
