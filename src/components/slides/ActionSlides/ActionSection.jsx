import React from 'react'

const ActionSection = () => {
  return (
    <>
      {/* Slide 26: Transformation Timeline */}
      <section className="timeline-slide">
        <div className="slide-content">
          <h1 className="slide-title">Your Transformation Timeline</h1>
          <div className="timeline-visualization">
            <div className="timeline-step">
              <div className="timeline-marker today">TODAY</div>
              <h3>Foundation Set</h3>
              <ul>
                <li>Understand presuppositions</li>
                <li>Identify current identity</li>
                <li>Clarify core values</li>
              </ul>
            </div>
            
            <div className="timeline-step">
              <div className="timeline-marker week">WEEK 1</div>
              <h3>Integration Begins</h3>
              <ul>
                <li>Practice new beliefs daily</li>
                <li>Start acting from new identity</li>
                <li>Align one behavior with values</li>
              </ul>
            </div>
            
            <div className="timeline-step">
              <div className="timeline-marker month">MONTH 1</div>
              <h3>Momentum Builds</h3>
              <ul>
                <li>New patterns become natural</li>
                <li>Evidence of change accumulates</li>
                <li>Others notice your transformation</li>
              </ul>
            </div>
            
            <div className="timeline-step">
              <div className="timeline-marker quarter">90 DAYS</div>
              <h3>New Normal</h3>
              <ul>
                <li>Operating from aligned identity</li>
                <li>Consistent values-based decisions</li>
                <li>Breakthrough results appearing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 27: Your Next Steps */}
      <section className="next-steps-slide" data-background="linear-gradient(135deg, #667eea 0%, #764ba2 100%)">
        <div className="slide-content">
          <h1 className="slide-title">Your Next Steps</h1>
          <div className="action-plan">
            <div className="step-card immediate">
              <h3>Immediate Action (Today)</h3>
              <div className="time-estimate">30-45 minutes</div>
              <ul>
                <li>Complete your values elicitation</li>
                <li>Identify your top 3 limiting beliefs</li>
                <li>Write your new identity statement</li>
                <li>Find 3 pieces of evidence for your new identity</li>
              </ul>
              <button className="action-button">Start Values Work</button>
            </div>
            
            <div className="step-card weekly">
              <h3>This Week</h3>
              <div className="time-estimate">Daily practice</div>
              <ul>
                <li>Practice new presuppositions daily</li>
                <li>Make one decision from your new identity</li>
                <li>Align one behavior with your top value</li>
                <li>Journal your transformation insights</li>
              </ul>
              <button className="action-button">Set Daily Reminder</button>
            </div>
            
            <div className="step-card monthly">
              <h3>Next 30 Days</h3>
              <div className="time-estimate">Ongoing integration</div>
              <ul>
                <li>Embody your new identity consistently</li>
                <li>Track alignment between values and actions</li>
                <li>Celebrate your transformation wins</li>
                <li>Share your journey with others</li>
              </ul>
              <button className="action-button">Create 30-Day Plan</button>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 28: Key Takeaways */}
      <section className="takeaways-slide" data-background="#2c3e50">
        <div className="slide-content">
          <h1 className="slide-title">Key Takeaways</h1>
          <div className="takeaway-grid">
            <div className="takeaway-card">
              <div className="takeaway-icon">🧠</div>
              <h3>Presuppositions</h3>
              <p>Your beliefs shape your reality - choose them consciously. Question limiting beliefs and adopt empowering ones.</p>
            </div>
            
            <div className="takeaway-card">
              <div className="takeaway-icon">🎯</div>
              <h3>Identity</h3>
              <p>Who you think you are determines what you do. Change your self-concept and your behavior automatically follows.</p>
            </div>
            
            <div className="takeaway-card">
              <div className="takeaway-icon">💎</div>
              <h3>Values</h3>
              <p>Alignment between values and actions creates effortless flow. Honor what matters most to you.</p>
            </div>
            
            <div className="takeaway-card">
              <div className="takeaway-icon">🚀</div>
              <h3>Transformation</h3>
              <p>Change happens from the inside out, not outside in. Transform your inner world first.</p>
            </div>
          </div>
          
          <div className="final-message">
            <h2 className="final-title">The Truth About You</h2>
            <p className="conclusion">
              You have everything you need to create the transformation you desire.
              You are not broken. You don't need fixing.
              <br/>
              <strong>You need alignment. And now you have the tools.</strong>
            </p>
            <p className="call-to-action">
              The question is not whether you CAN transform.
              <br/>
              The question is: <strong>Will you choose to activate it?</strong>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

export default ActionSection
