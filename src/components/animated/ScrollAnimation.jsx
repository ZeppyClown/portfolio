import { useEffect, useRef } from 'react';
import anime from 'animejs';
import styles from './ScrollAnimation.module.css';

export function ScrollAnimation({ type = 'stagger-grid', children }) {
  const containerRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const runAnimation = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;

      switch (type) {
        case 'stagger-grid':
          anime({
            targets: container.querySelectorAll('.anim-item'),
            scale: [0, 1],
            opacity: [0, 1],
            delay: anime.stagger(50, { grid: [5, 5], from: 'center' }),
            duration: 800,
            easing: 'easeOutElastic(1, .5)'
          });
          break;

        case 'stagger-list':
          anime({
            targets: container.querySelectorAll('.anim-item'),
            translateX: [-50, 0],
            opacity: [0, 1],
            delay: anime.stagger(100),
            duration: 600,
            easing: 'easeOutExpo'
          });
          break;

        case 'wave':
          anime({
            targets: container.querySelectorAll('.anim-item'),
            translateY: [30, 0],
            opacity: [0, 1],
            delay: anime.stagger(80, { from: 'first' }),
            duration: 800,
            easing: 'easeOutQuad'
          });
          break;

        case 'scatter':
          anime({
            targets: container.querySelectorAll('.anim-item'),
            translateX: () => anime.random(-100, 100),
            translateY: () => anime.random(-100, 100),
            scale: [0, 1],
            opacity: [0, 1],
            delay: anime.stagger(30),
            duration: 1000,
            easing: 'easeOutExpo'
          });
          break;

        default:
          break;
      }
    };

    // Set initial state
    const items = container.querySelectorAll('.anim-item');
    items.forEach(item => {
      item.style.opacity = '0';
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          runAnimation();
          observer.unobserve(container);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(container);

    return () => observer.disconnect();
  }, [type]);

  return (
    <div ref={containerRef} className={styles.container}>
      {children}
    </div>
  );
}

export default ScrollAnimation;
