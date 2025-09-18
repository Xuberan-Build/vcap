import React, { useState, useEffect, useRef } from 'react';
import { useScrollReveal, getAnimationClasses } from '../../utils/animationUtils';

const AnimatedText = ({ text, animation = 'fade-in-up', delay = 0, className = '' }) => {
  const [elementRef, isVisible] = useScrollReveal({ threshold: 0.1 });
  
  return (
    <span 
      ref={elementRef}
      className={getAnimationClasses(animation, isVisible, delay) + ' ' + className}
    >
      {text}
    </span>
  );
};

export default AnimatedText;
