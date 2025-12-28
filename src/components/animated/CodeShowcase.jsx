import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import styles from './CodeShowcase.module.css';

const codeExamples = [
  {
    title: 'Neural Network',
    code: `anime({
  targets: '.neuron',
  scale: [1, 1.3, 1],
  opacity: [0.6, 1, 0.6],
  delay: anime.stagger(100),
  loop: true
});`,
    animation: (container) => {
      return anime({
        targets: container.querySelectorAll('.demo-circle'),
        scale: [1, 1.4, 1],
        opacity: [0.5, 1, 0.5],
        duration: 1500,
        delay: anime.stagger(100),
        easing: 'easeInOutSine',
        loop: true
      });
    }
  },
  {
    title: 'Data Flow',
    code: `anime({
  targets: '.data-point',
  translateX: [0, 200],
  opacity: [0, 1, 0],
  easing: 'easeInOutQuad',
  loop: true
});`,
    animation: (container) => {
      return anime({
        targets: container.querySelectorAll('.demo-dot'),
        translateX: [0, 150],
        opacity: [0, 1, 1, 0],
        duration: 2000,
        delay: anime.stagger(300),
        easing: 'easeInOutQuad',
        loop: true
      });
    }
  },
  {
    title: 'Training Progress',
    code: `anime({
  targets: '.progress-bar',
  width: ['0%', '95%'],
  easing: 'easeOutExpo',
  duration: 2000,
  loop: true
});`,
    animation: (container) => {
      return anime({
        targets: container.querySelector('.demo-bar'),
        width: ['0%', '90%'],
        duration: 2500,
        easing: 'easeOutExpo',
        loop: true,
        direction: 'alternate'
      });
    }
  }
];

export function CodeShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const demoRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    if (animationRef.current) {
      anime.remove(demoRef.current?.querySelectorAll('*'));
    }

    if (demoRef.current) {
      animationRef.current = codeExamples[activeIndex].animation(demoRef.current);
    }

    return () => {
      if (animationRef.current) {
        anime.remove(demoRef.current?.querySelectorAll('*'));
      }
    };
  }, [activeIndex]);

  // Auto-rotate examples
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % codeExamples.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const renderDemo = () => {
    switch (activeIndex) {
      case 0: // Neural Network
        return (
          <svg viewBox="0 0 200 100" className={styles.demoSvg}>
            {[30, 50, 70].map((y, i) => (
              <circle key={`l1-${i}`} className="demo-circle" cx="30" cy={y} r="8" fill="#a31aff" />
            ))}
            {[25, 50, 75].map((y, i) => (
              <circle key={`l2-${i}`} className="demo-circle" cx="100" cy={y} r="8" fill="#0066e6" />
            ))}
            {[40, 60].map((y, i) => (
              <circle key={`l3-${i}`} className="demo-circle" cx="170" cy={y} r="8" fill="#22d3ee" />
            ))}
          </svg>
        );
      case 1: // Data Flow
        return (
          <svg viewBox="0 0 200 100" className={styles.demoSvg}>
            <line x1="20" y1="50" x2="180" y2="50" stroke="#333" strokeWidth="2" strokeDasharray="5,5" />
            {[0, 1, 2, 3].map((i) => (
              <circle
                key={i}
                className="demo-dot"
                cx="20"
                cy={35 + i * 10}
                r="6"
                fill={['#a31aff', '#0066e6', '#22d3ee', '#10b981'][i]}
              />
            ))}
          </svg>
        );
      case 2: // Training Progress
        return (
          <div className={styles.progressDemo}>
            <div className={styles.progressTrack}>
              <div className="demo-bar" style={{ width: 0, height: '100%', background: 'linear-gradient(90deg, #a31aff, #0066e6, #22d3ee)', borderRadius: '4px' }} />
            </div>
            <div className={styles.progressLabels}>
              <span>Epoch 1</span>
              <span>95%</span>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.tabs}>
        {codeExamples.map((example, i) => (
          <button
            key={i}
            className={`${styles.tab} ${activeIndex === i ? styles.active : ''}`}
            onClick={() => setActiveIndex(i)}
          >
            {example.title}
          </button>
        ))}
      </div>

      <div className={styles.content}>
        <div className={styles.codePanel}>
          <div className={styles.codeHeader}>
            <span className={styles.dot} style={{ background: '#ff5f56' }} />
            <span className={styles.dot} style={{ background: '#ffbd2e' }} />
            <span className={styles.dot} style={{ background: '#27ca40' }} />
            <span className={styles.filename}>animation.js</span>
          </div>
          <pre className={styles.code}>
            <code>{codeExamples[activeIndex].code}</code>
          </pre>
        </div>

        <div ref={demoRef} className={styles.demoPanel}>
          {renderDemo()}
        </div>
      </div>
    </div>
  );
}

export default CodeShowcase;
