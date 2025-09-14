// src/utils/animationUtils.js
import { useEffect, useRef, useState, useCallback } from 'react';

// Core scroll reveal hook for kinetic typography
export const useScrollReveal = (options = {}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setIsVisible(true);
          if (options.once !== false) {
            setHasAnimated(true);
            observer.unobserve(entry.target);
          }
        } else if (options.once === false) {
          setIsVisible(entry.isIntersecting);
        }
      },
      {
        threshold: options.threshold || 0.1,
        rootMargin: options.rootMargin || '-50px 0px',
      }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [options, hasAnimated]);

  return [elementRef, isVisible, hasAnimated];
};

// Staggered reveal for multiple elements
export const useStaggeredReveal = (itemCount, staggerDelay = 0.1) => {
  const [visibleItems, setVisibleItems] = useState(new Set());
  const [isTriggered, setIsTriggered] = useState(false);
  const containerRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isTriggered) {
          setIsTriggered(true);
          
          // Stagger the appearance of items
          for (let i = 0; i < itemCount; i++) {
            setTimeout(() => {
              setVisibleItems(prev => new Set([...prev, i]));
            }, i * staggerDelay * 1000);
          }
          
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [itemCount, staggerDelay, isTriggered]);

  return [containerRef, visibleItems, isTriggered];
};

// Typewriter effect with customizable speed
export const useTypewriter = (text, options = {}) => {
  const { speed = 50, startDelay = 0, cursor = true } = options;
  const [displayText, setDisplayText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [showCursor, setShowCursor] = useState(false);

  useEffect(() => {
    if (!text) return;

    const startTimer = setTimeout(() => {
      setShowCursor(true);
      let currentIndex = 0;
      
      const typeTimer = setInterval(() => {
        if (currentIndex < text.length) {
          setDisplayText(text.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          setIsComplete(true);
          if (!cursor) {
            setShowCursor(false);
          }
          clearInterval(typeTimer);
        }
      }, speed);

      return () => clearInterval(typeTimer);
    }, startDelay);

    return () => clearTimeout(startTimer);
  }, [text, speed, startDelay, cursor]);

  return { displayText, isComplete, showCursor };
};

// Sequential reveal for complex animations
export const useSequentialReveal = (steps) => {
  const [currentStep, setCurrentStep] = useState(-1);
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const triggerRef = useRef();

  const nextStep = useCallback(() => {
    setCurrentStep(prev => {
      const next = prev + 1;
      if (next < steps.length) {
        setCompletedSteps(prevCompleted => new Set([...prevCompleted, prev]));
        return next;
      }
      return prev;
    });
  }, [steps.length]);

  const reset = useCallback(() => {
    setCurrentStep(-1);
    setCompletedSteps(new Set());
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && currentStep === -1) {
          setCurrentStep(0);
        }
      },
      { threshold: 0.3 }
    );

    if (triggerRef.current) {
      observer.observe(triggerRef.current);
    }

    return () => observer.disconnect();
  }, [currentStep]);

  return {
    triggerRef,
    currentStep,
    completedSteps,
    nextStep,
    reset,
    isStepActive: (stepIndex) => currentStep === stepIndex,
    isStepComplete: (stepIndex) => completedSteps.has(stepIndex)
  };
};

// Animation class generator
export const getAnimationClasses = (animationType, isVisible, delay = 0) => {
  const baseClasses = `kinetic-element ${animationType}`;
  const visibleClass = isVisible ? 'visible' : '';
  const delayClass = delay > 0 ? `delay-${Math.min(delay, 10)}` : '';
  
  return `${baseClasses} ${visibleClass} ${delayClass}`.trim();
};

// Timing utilities for coordinated animations
export const timing = {
  // Standard easing functions for different content types
  easing: {
    transformation: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)', // bounce
    flow: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', // ease-out
    breakthrough: 'cubic-bezier(0.55, 0.085, 0.68, 0.53)', // ease-in-out
    meditation: 'cubic-bezier(0.23, 1, 0.32, 1)' // ease-out-back
  },
  
  // Duration presets
  duration: {
    quick: '0.3s',
    normal: '0.6s',
    slow: '1.2s',
    emphasis: '2.0s'
  },
  
  // Delay intervals for staggering
  stagger: {
    tight: 0.1,
    normal: 0.2,
    loose: 0.4,
    dramatic: 0.8
  }
};

// Preset animation configurations for spiritual/consciousness themes
export const animationPresets = {
  // For titles and major concepts
  divineReveal: {
    initial: 'opacity: 0; transform: scale(0.8) translateY(30px);',
    animate: 'opacity: 1; transform: scale(1) translateY(0);',
    duration: timing.duration.emphasis,
    easing: timing.easing.transformation
  },
  
  // For insights and key realizations
  consciousnessAwakening: {
    initial: 'opacity: 0; transform: translateY(20px);',
    animate: 'opacity: 1; transform: translateY(0);',
    duration: timing.duration.slow,
    easing: timing.easing.meditation
  },
  
  // For supporting content
  gentleFlow: {
    initial: 'opacity: 0; transform: translateY(15px);',
    animate: 'opacity: 1; transform: translateY(0);',
    duration: timing.duration.normal,
    easing: timing.easing.flow
  },
  
  // For breakthrough moments
  breakthrough: {
    initial: 'opacity: 0; transform: scale(0.3);',
    animate: 'opacity: 1; transform: scale(1);',
    duration: timing.duration.normal,
    easing: timing.easing.breakthrough
  },
  
  // For transformation states
  metamorphosis: {
    initial: 'opacity: 0; transform: rotateY(90deg);',
    animate: 'opacity: 1; transform: rotateY(0deg);',
    duration: timing.duration.slow,
    easing: timing.easing.transformation
  }
};

// Utility for creating custom delay sequences
export const createDelaySequence = (count, baseDelay = 0.2, pattern = 'linear') => {
  const delays = [];
  
  for (let i = 0; i < count; i++) {
    switch (pattern) {
      case 'linear':
        delays.push(i * baseDelay);
        break;
      case 'exponential':
        delays.push(Math.pow(i + 1, 1.5) * baseDelay);
        break;
      case 'wave':
        delays.push(Math.sin(i * Math.PI / count) * baseDelay * 2);
        break;
      default:
        delays.push(i * baseDelay);
    }
  }
  
  return delays;
};

// Responsive animation adjustments
export const getResponsiveConfig = () => {
  const isMobile = window.innerWidth < 768;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (prefersReducedMotion) {
    return {
      duration: timing.duration.quick,
      easing: timing.easing.flow,
      stagger: timing.stagger.tight,
      effects: 'minimal' // Use fade only, no complex transforms
    };
  }
  
  if (isMobile) {
    return {
      duration: timing.duration.normal,
      easing: timing.easing.flow,
      stagger: timing.stagger.normal,
      effects: 'standard' // Reduced complexity for mobile
    };
  }
  
  return {
    duration: timing.duration.slow,
    easing: timing.easing.transformation,
    stagger: timing.stagger.loose,
    effects: 'full' // Full kinetic typography effects
  };
};