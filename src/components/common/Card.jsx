import { useRef } from 'react';
import anime from 'animejs';
import styles from './Card.module.css';

export function Card({ children, className = '', hover = true, ...props }) {
  const cardRef = useRef(null);

  const handleMouseEnter = () => {
    if (!hover) return;
    anime({
      targets: cardRef.current,
      scale: 1.02,
      translateY: -5,
      duration: 300,
      easing: 'easeOutQuad'
    });
  };

  const handleMouseLeave = () => {
    if (!hover) return;
    anime({
      targets: cardRef.current,
      scale: 1,
      translateY: 0,
      duration: 300,
      easing: 'easeOutQuad'
    });
  };

  return (
    <div
      ref={cardRef}
      className={`${styles.card} ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;
