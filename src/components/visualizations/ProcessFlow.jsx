import React from 'react'
import './ProcessFlow.css'

const ProcessFlow = () => {
  const steps = [
    {
      number: 1,
      title: "Identify",
      description: "Uncover hidden beliefs driving your behavior",
      color: "#6B46C1"
    },
    {
      number: 2,
      title: "Transform",
      description: "Align who you are with who you want to become",
      color: "#7C3AED"
    },
    {
      number: 3,
      title: "Connect",
      description: "Connect with what truly matters to you",
      color: "#0F766E"
    },
    {
      number: 4,
      title: "Align",
      description: "Close the space between values and behavior",
      color: "#059669"
    },
    {
      number: 5,
      title: "Embody",
      description: "Live from your new aligned identity",
      color: "#F59E0B"
    }
  ]

  return (
    <div className="process-flow-container">
      <h2 className="process-flow-title">The 5-Step Transformation Process</h2>
      <div className="process-flow-grid">
        {steps.map((step, index) => (
          <div key={step.number} className="process-step-card">
            <div 
              className="step-number-circle"
              style={{ backgroundColor: step.color }}
            >
              {step.number}
            </div>
            <h3 className="step-title">{step.title}</h3>
            <p className="step-description">{step.description}</p>
            
            {/* Connection arrow - don't show after last step */}
            {index < steps.length - 1 && (
              <div className="step-connector">
                <div className="connector-arrow">→</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProcessFlow
