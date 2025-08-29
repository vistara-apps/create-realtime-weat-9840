import React, { useEffect, useRef } from 'react';
import './RainEffect.css';

const RainEffect = () => {
  const rainRef = useRef(null);

  useEffect(() => {
    const rainContainer = rainRef.current;
    const rainDrops = [];

    // Create rain drops
    for (let i = 0; i < 150; i++) {
      const drop = document.createElement('div');
      drop.className = 'rain-drop';
      drop.style.left = Math.random() * 100 + '%';
      drop.style.animationDelay = Math.random() * 2 + 's';
      drop.style.animationDuration = (Math.random() * 1 + 0.5) + 's';
      drop.style.opacity = Math.random() * 0.6 + 0.4;
      rainContainer.appendChild(drop);
      rainDrops.push(drop);
    }

    return () => {
      rainDrops.forEach(drop => {
        if (drop.parentNode) {
          drop.parentNode.removeChild(drop);
        }
      });
    };
  }, []);

  return <div ref={rainRef} className="rain-effect"></div>;
};

export default RainEffect;