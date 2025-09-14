import React from 'react'
import ProcessFlow from '../../visualizations/ProcessFlow'

const FoundationSection = () => {
  return (
    <>
      {/* Slide 2: My Role as Your Guide */}
      <section className="guide-slide" data-background="linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)">
        <div className="slide-content">
          <h1 className="slide-title">My Role as Your Guide</h1>
          <div className="guide-content">
            <p className="core-message">
              You already possess a <strong>divine creative authority</strong> that will transform every aspect of your business and life from the inside out, allowing you to manifest success as naturally as the universe creates stars.
            </p>
            <div className="guide-principles">
              <div className="principle">
                <h3>You Are The Creator</h3>
                <p>I am not the hero in your story - you are the divine creator of your reality. My purpose is to awaken you to the god-like creative power that has always resided within you.</p>
              </div>
              <div className="principle">
                <h3>You Are Not Lacking</h3>
                <p>When you haven't yet manifested your desires, it's not because you are lacking or imperfect - it's because you haven't fully claimed your divine authority as the architect of your existence.</p>
              </div>
              <div className="principle">
                <h3>Your Challenges Are Perfect</h3>
                <p>Your challenges are not evidence of imperfection but the perfected vehicle for consciousness to experience its own expansion and reclaim the power that has always been yours.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 3: My Approach - The Mindset Revolution for Entrepreneurs */}
      <section className="approach-slide">
        <div className="slide-content">
          <h1 className="slide-title">My Approach: The Mindset Revolution for Entrepreneurs</h1>
          <div className="approach-content">
            <div className="problem-statement">
              <h3>Why Traditional Entrepreneurship Training Falls Short</h3>
              <p>Most entrepreneurship training focuses solely on tactics, strategies, and external systems. While these are important, they overlook the fundamental truth that all states of success begin within the mind. Traditional approaches teach you what to do, but rarely address who you must become to achieve lasting success.</p>
            </div>
            
            <div className="solution-method">
              <h3>The Inner-Outer Alignment Method</h3>
              <p>My approach differs because it addresses entrepreneurship from the inside out:</p>
              
              {/* Add ProcessFlow visualization */}
              <ProcessFlow />
            </div>
          </div>
        </div>
      </section>

      {/* Slide 4: The Measurable Difference */}
      <section className="benefits-slide" data-background="linear-gradient(135deg, #11998e 0%, #38ef7d 100%)">
        <div className="slide-content">
          <h1 className="slide-title">The Measurable Difference</h1>
          <div className="benefits-content">
            <p className="intro-text">Entrepreneurs who master this inner alignment approach experience:</p>
            <div className="benefits-grid">
              <div className="benefit-item">
                <h4>Consistent Motivation</h4>
                <p>That doesn't require external stimulation</p>
              </div>
              <div className="benefit-item">
                <h4>Natural Confidence</h4>
                <p>That doesn't fluctuate with circumstances</p>
              </div>
              <div className="benefit-item">
                <h4>Faster Manifestation</h4>
                <p>Of business goals aligned with core values</p>
              </div>
              <div className="benefit-item">
                <h4>Greater Resilience</h4>
                <p>In the face of inevitable challenges</p>
              </div>
              <div className="benefit-item">
                <h4>Deeper Fulfillment</h4>
                <p>Regardless of external outcomes</p>
              </div>
            </div>
            
            <div className="credentials">
              <h3>My Approach Combines:</h3>
              <p>Ancient wisdom with cutting-edge neuroscience and proven psychological techniques to create a comprehensive system for entrepreneurial transformation that works from the inside out.</p>
              <div className="training-background">
                <p><strong>Training Background:</strong> I've studied the work of <strong>Dr. Milton Erickson</strong>, the father of modern hypnotherapy, and <strong>Steve Andreas</strong>, pioneer of the Self-Concept Model, and was personally mentored by <strong>Damon Cart</strong>, master NLP practitioner and transformational coach.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 5: Transition to Presuppositions */}
      <section className="transition-slide" data-background="#2c3e50">
        <div className="slide-content">
          <h1 className="slide-title">The Mindset Architecture</h1>
          <div className="transition-content">
            <p className="transition-message">
              Now that we understand your divine nature as infinite consciousness experiencing the beauty of limitation, let's explore how to practically architect your mindset for success.
            </p>
            <div className="architecture-components">
              <h3>The Two Essential Components:</h3>
              <div className="component-list">
                <div className="component">
                  <h4>Your Presuppositions</h4>
                  <p>The lens through which you view reality</p>
                </div>
                <div className="component">
                  <h4>The Psycho-Cybernetic Process</h4>
                  <p>The mechanism that moves you toward your goals</p>
                </div>
              </div>
            </div>
            <div className="next-section-preview">
              <p><strong>Coming Next:</strong> We'll dive deep into presuppositions - the building blocks of your reality.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default FoundationSection
