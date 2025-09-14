import React, { useState, useEffect } from 'react'

const IntegrationBreak = () => {
  const [timeRemaining, setTimeRemaining] = useState(600) // 10 minutes in seconds
  const [isActive, setIsActive] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)

  useEffect(() => {
    let interval = null
    if (isActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(timeRemaining => {
          if (timeRemaining <= 1) {
            setIsActive(false)
            setIsCompleted(true)
            return 0
          }
          return timeRemaining - 1
        })
      }, 1000)
    } else if (!isActive && timeRemaining !== 0) {
      clearInterval(interval)
    }
    return () => clearInterval(interval)
  }, [isActive, timeRemaining])

  const toggleTimer = () => {
    if (isCompleted) {
      // Reset timer
      setTimeRemaining(600)
      setIsCompleted(false)
      setIsActive(false)
    } else {
      setIsActive(!isActive)
    }
  }

  const resetTimer = () => {
    setTimeRemaining(600)
    setIsActive(false)
    setIsCompleted(false)
  }

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  return (
    <section className="break-slide scrollable" data-background="#2c3e50">
      <div className="slide-content scrollable-content">
        <h1 className="break-title">INTEGRATION</h1>
        
        <p className="break-message">
          Take 10 minutes to get a drink and snack and journal about your presuppositions.
        </p>

        <div className="evaluation-areas">
          <h2 className="section-header">IMPORTANT AREAS FOR EVALUATION:</h2>
          
          <div className="evaluation-list">
            <div className="evaluation-item">
              <strong>Mind:</strong> What beliefs do you hold about your creative abilities?
            </div>
            <div className="evaluation-item">
              <strong>Body:</strong> How do you physically embody your identity?
            </div>
            <div className="evaluation-item">
              <strong>Spirit:</strong> What deeper purpose drives your work?
            </div>
            <div className="evaluation-item">
              <strong>Money:</strong> What specific money blocks are holding you back?
            </div>
            <div className="evaluation-item">
              <strong>Relationships:</strong> How do you connect with clients and peers?
            </div>
          </div>
        </div>

        <div className="timer-container">
          <div className={`timer-display ${isCompleted ? 'completed' : ''}`}>
            {formatTime(timeRemaining)}
          </div>
          
          <div className="timer-controls">
            <button 
              className="timer-button" 
              onClick={toggleTimer}
            >
              {isCompleted ? 'Reset Timer' : isActive ? 'Pause' : 'Start Timer'}
            </button>
            
            {timeRemaining !== 600 && !isCompleted && (
              <button 
                className="timer-button secondary" 
                onClick={resetTimer}
              >
                Reset
              </button>
            )}
          </div>

          {isCompleted && (
            <div className="completion-message">
              <p>Integration time complete! Ready to continue your transformation journey.</p>
            </div>
          )}
        </div>

        <div className="break-instruction">
          Use this time to reflect deeply on each area. Your insights will guide the next phase of your transformation.
        </div>
      </div>
    </section>
  )
}

export default IntegrationBreak