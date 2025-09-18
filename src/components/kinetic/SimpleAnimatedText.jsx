import React, { useState, useEffect } from 'react';

const SimpleAnimatedText = ({ text, animation = 'divine-reveal', className = '' }) => {
  const [key, setKey] = useState(0);

  useEffect(() => {
    setKey(prev => prev + 1);
  }, []);

  return (
    <span 
      key={key}
      className={animation + ' visible ' + className}
    >
      {text}
    </span>
  );
};

export default SimpleAnimatedText;
