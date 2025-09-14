import React from 'react'

const TitleSlide = () => {
  return (
    <section className="title-slide" data-background="linear-gradient(135deg, #667eea 0%, #764ba2 100%)">
      <div className="slide-content">
        <div className="title-content">
          <h1 className="main-title">
            Visionary Creator's
            <span className="highlight">Activation Protocol</span>
          </h1>
          
          <p className="subtitle">
            Transform Your Limiting Beliefs & Align Your Identity with Your Values
          </p>
          
          <div className="interactive-prompt">
            <p className="prompt-text">Ready to reprogram your consciousness?</p>
            <button className="start-button" onClick={() => window.Reveal?.next()}>
              Begin Your Transformation
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TitleSlide
