import { useEffect, useRef } from 'react';
import anime from 'animejs';
import styles from './AnimatedText.module.css';

export function AnimatedText({
  text,
  tag: Tag = 'span',
  animation = 'letters',
  delay = 0,
  className = ''
}) {
  const containerRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || hasAnimated.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          if (animation === 'letters') {
            const chars = container.querySelectorAll(`.${styles.char}`);
            anime({
              targets: chars,
              translateY: [20, 0],
              opacity: [0, 1],
              duration: 600,
              delay: (el, i) => delay + i * 30,
              easing: 'easeOutExpo'
            });
          } else if (animation === 'words') {
            const words = container.querySelectorAll(`.${styles.word}`);
            anime({
              targets: words,
              translateY: [30, 0],
              opacity: [0, 1],
              duration: 800,
              delay: (el, i) => delay + i * 100,
              easing: 'easeOutExpo'
            });
          }

          observer.unobserve(container);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(container);

    return () => observer.disconnect();
  }, [animation, delay]);

  const renderContent = () => {
    if (animation === 'letters') {
      return text.split('').map((char, i) => (
        <span
          key={i}
          className={styles.char}
          style={{ opacity: 0, display: char === ' ' ? 'inline' : 'inline-block' }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ));
    }

    if (animation === 'words') {
      return text.split(' ').map((word, i) => (
        <span key={i} className={styles.word} style={{ opacity: 0 }}>
          {word}
          {i < text.split(' ').length - 1 && '\u00A0'}
        </span>
      ));
    }

    return text;
  };

  return (
    <Tag ref={containerRef} className={`${styles.container} ${className}`}>
      {renderContent()}
    </Tag>
  );
}

export default AnimatedText;
