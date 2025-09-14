// src/components/kinetic/TypewriterText.jsx
import React, { useState, useEffect } from 'react';
import { useScrollReveal, useTypewriter } from '../../utils/animationUtils';

const TypewriterText = ({ 
  text, 
  speed = 50, 
  startDelay = 0,
  cursor = true,
  className = '',
  style = {},
  onComplete = null,
  trigger = 'scroll' // 'scroll' | 'immediate' | 'manual'
}) => {
  const [shouldStart, setShouldStart] = useState(trigger === 'immediate');
  const [scrollRef, isVisible] = useScrollReveal({ threshold: 0.5 });
  const { displayText, isComplete, showCursor } = useTypewriter(
    shouldStart ? text : '', 
    { speed, startDelay, cursor }
  );

  // Trigger typewriter when element becomes visible
  useEffect(() => {
    if (trigger === 'scroll' && isVisible && !shouldStart) {
      setShouldStart(true);
    }
  }, [isVisible, shouldStart, trigger]);

  // Manual trigger function
  const startTypewriting = () => {
    if (trigger === 'manual') {
      setShouldStart(true);
    }
  };

  // Call onComplete callback when typing finishes
  useEffect(() => {
    if (isComplete && onComplete) {
      onComplete();
    }
  }, [isComplete, onComplete]);

  const typewriterClasses = [
    'typewriter',
    shouldStart ? 'active' : '',
    isComplete ? 'complete' : '',
    showCursor ? 'show-cursor' : '',
    className
  ].filter(Boolean).join(' ');

  const typewriterStyle = {
    '--char-count': text.length,
    '--typing-duration': `${(text.length * speed) / 1000}s`,
    '--accent-color': '#F59E0B',
    ...style
  };

  if (trigger === 'manual') {
    return (
      <div>
        <span 
          className={typewriterClasses}
          style={typewriterStyle}
        >
          {displayText}
        </span>
        {!shouldStart && (
          <button onClick={startTypewriting} className="trigger-button">
            Start Animation
          </button>
        )}
      </div>
    );
  }

  return (
    <span 
      ref={scrollRef}
      className={typewriterClasses}
      style={typewriterStyle}
    >
      {displayText}
    </span>
  );
};

export default TypewriterText;