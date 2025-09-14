import React, { useEffect, useRef } from 'react'
import Reveal from 'reveal.js'
import TitleSlide from './components/slides/TitleSlide'
import FoundationSection from './components/slides/FoundationSlides/FoundationSection'
import PresuppositionSection from './components/slides/PresuppositionSlides/PresuppositionSection'
import IdentitySection from './components/slides/IdentitySlides/IdentitySection'
import ActionSection from './components/slides/ActionSlides/ActionSection'
import Navigation from './components/ui/Navigation'
import ProgressBar from './components/ui/ProgressBar'

function App() {
  const deckRef = useRef(null)
  const revealRef = useRef(null)

  useEffect(() => {
    if (deckRef.current && !revealRef.current) {
      revealRef.current = new Reveal(deckRef.current, {
        // Disable Reveal's sizing to let our CSS handle layout
        width: '100%',
        height: '100%',
        margin: 0,
        minScale: 1,
        maxScale: 1,
        
        // Navigation settings
        hash: true,
        controls: false,
        progress: false,
        center: false,
        touch: true,
        loop: false,
        fragments: true,
        
        // Transitions
        transition: 'slide',
        transitionSpeed: 'default',
        backgroundTransition: 'fade',
        
        // Disable responsive scaling
        respondToHashChanges: true,
        disableLayout: false
      })

      // Expose Reveal to window for navigation components
      window.Reveal = revealRef.current

      revealRef.current.initialize().then(() => {
        console.log('Reveal.js initialized successfully')
        console.log('Total slides:', revealRef.current.getTotalSlides())
      }).catch(err => {
        console.error('Reveal.js initialization error:', err)
      })
    }

    return () => {
      if (revealRef.current) {
        try {
          revealRef.current.destroy()
        } catch (err) {
          console.warn('Error destroying Reveal.js:', err)
        } finally {
          revealRef.current = null
          window.Reveal = null
        }
      }
    }
  }, [])

  return (
    <div className="app">
      <ProgressBar />
      <Navigation />
      
      <div className="reveal" ref={deckRef}>
        <div className="slides">
          <TitleSlide />
          <FoundationSection />
          <PresuppositionSection />
          <IdentitySection />
          <ActionSection />
        </div>
      </div>
    </div>
  )
}

export default App
