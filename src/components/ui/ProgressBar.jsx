import React, { useState, useEffect } from 'react'

const ProgressBar = () => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (window.Reveal) {
      const updateProgress = () => {
        const progress = window.Reveal.getProgress()
        setProgress(progress * 100)
      }

      window.Reveal.addEventListener('slidechanged', updateProgress)
      updateProgress()

      return () => {
        window.Reveal.removeEventListener('slidechanged', updateProgress)
      }
    }
  }, [])

  return (
    <div className="progress-container">
      <div className="progress-bar">
        <div 
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="progress-text">
        {Math.round(progress)}% Complete
      </div>
    </div>
  )
}

export default ProgressBar
