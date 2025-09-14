import React from 'react';
import TypewriterText from '../../kinetic/TypewriterText';

const TitleSlideEnhanced = () => {
  return (
    <section className="title-slide enhanced" data-background="linear-gradient(135deg, #667eea 0%, #764ba2 100%)">
      <div className="slide-content">
        <div className="title-content">
          <h1 className="main-title">
            <TypewriterText 
              text="Visionary Creator's"
              speed={80}
              className="kinetic-h1"
            />
            <br />
            <TypewriterText 
              text="Activation Protocol"
              speed={60}
              startDelay={2000}
              className="kinetic-h1 highlight"
            />
          </h1>
          
          <div className="subtitle-container">
            <TypewriterText 
              text="Transform Your Limiting Beliefs & Align Your Identity with Your Values"
              speed={30}
              startDelay={4000}
              className="kinetic-h2"
            />
          </div>
          
          <div className="interactive-prompt fade-in-up" style={{transitionDelay: '6s'}}>
            <p className="prompt-text">Ready to reprogram your consciousness?</p>
            <button className="start-button" onClick={() => window.Reveal?.next()}>
              Begin Your Transformation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TitleSlideEnhanced;
