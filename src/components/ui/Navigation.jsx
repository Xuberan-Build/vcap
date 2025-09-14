import React, { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Menu, Home } from 'lucide-react'

const Navigation = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [totalSlides, setTotalSlides] = useState(0)

  useEffect(() => {
    const initializeNavigation = () => {
      if (window.Reveal && window.Reveal.isReady && window.Reveal.isReady()) {
        const updateSlideInfo = () => {
          const indices = window.Reveal.getIndices()
          setCurrentSlide(indices.h)
          setTotalSlides(window.Reveal.getTotalSlides())
        }

        window.Reveal.addEventListener('slidechanged', updateSlideInfo)
        updateSlideInfo()

        return () => {
          window.Reveal.removeEventListener('slidechanged', updateSlideInfo)
        }
      } else {
        // Retry after a short delay if Reveal isn't ready
        setTimeout(initializeNavigation, 100)
      }
    }

    initializeNavigation()
  }, [])

  const goToSlide = (slideIndex) => {
    if (window.Reveal && window.Reveal.isReady && window.Reveal.isReady()) {
      window.Reveal.slide(slideIndex)
    }
  }

  // Corrected slide indices based on actual presentation structure
  const sections = [
    { name: 'Introduction', slide: 0 },
    { name: 'Foundation', slide: 1 },    
    { name: 'Presuppositions', slide: 5 }, // Fixed: starts at slide 6 (index 5)
    { name: 'Identity', slide: 18 },       // Fixed: starts at slide 19 (index 18)
    { name: 'Action', slide: 21 }          // Fixed: starts at slide 22 (index 21)
  ]

  const getCurrentSection = () => {
    for (let i = sections.length - 1; i >= 0; i--) {
      if (currentSlide >= sections[i].slide) {
        return i
      }
    }
    return 0
  }

  const currentSectionIndex = getCurrentSection()

  return (
    <nav className="presentation-nav">
      <div className="nav-controls">
        <button 
          className="nav-button"
          onClick={() => window.Reveal?.prev()}
          aria-label="Previous slide"
        >
          <ChevronLeft size={20} />
        </button>
        
        <button 
          className="nav-button"
          onClick={() => window.Reveal?.next()}
          aria-label="Next slide"
        >
          <ChevronRight size={20} />
        </button>
        
        <button 
          className="nav-button"
          onClick={() => goToSlide(0)}
          aria-label="Go to home"
        >
          <Home size={20} />
        </button>
      </div>

      <div className="section-nav">
        {sections.map((section, index) => (
          <button
            key={index}
            className={`section-button ${index === currentSectionIndex ? 'active' : ''}`}
            onClick={() => goToSlide(section.slide)}
          >
            {section.name}
          </button>
        ))}
      </div>

      <div className="slide-counter">
        {currentSlide + 1} / {totalSlides}
      </div>
    </nav>
  )
}

export default Navigation