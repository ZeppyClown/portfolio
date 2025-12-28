import { useEffect, useRef } from 'react';
import anime from 'animejs';
import styles from './ScrollReveal.module.css';

export function ScrollReveal({
  children,
  animation = 'fadeUp',
  delay = 0,
  duration = 800,
  threshold = 0.2,
  className = ''
}) {
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  const animations = {
    fadeUp: {
      translateY: [40, 0],
      opacity: [0, 1]
    },
    fadeLeft: {
      translateX: [-40, 0],
      opacity: [0, 1]
    },
    fadeRight: {
      translateX: [40, 0],
      opacity: [0, 1]
    },
    scaleIn: {
      scale: [0.9, 1],
      opacity: [0, 1]
    },
    fadeIn: {
      opacity: [0, 1]
    }
  };

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Set initial state
    element.style.opacity = '0';

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          anime({
            targets: element,
            ...animations[animation],
            duration,
            delay,
            easing: 'easeOutExpo'
          });

          observer.unobserve(element);
        }
      },
      { threshold }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [animation, delay, duration, threshold]);

  return (
    <div ref={elementRef} className={`${styles.wrapper} ${className}`}>
      {children}
    </div>
  );
}

export default ScrollReveal;
