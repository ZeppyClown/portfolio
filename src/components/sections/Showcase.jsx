import { useEffect, useRef } from 'react';
import anime from 'animejs';
import SectionWrapper from '../common/SectionWrapper';
import styles from './Showcase.module.css';

function ScrollSyncAnimation({ children, className }) {
  const containerRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate scroll progress (0 to 1)
      const start = windowHeight;
      const end = -rect.height;
      const current = rect.top;

      let progress = (start - current) / (start - end);
      progress = Math.max(0, Math.min(1, progress));

      if (animationRef.current) {
        animationRef.current.seek(progress * animationRef.current.duration);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={containerRef} className={className}>
      {children({ animationRef })}
    </div>
  );
}

function GridDemo() {
  const gridRef = useRef(null);

  useEffect(() => {
    if (!gridRef.current) return;
    const items = gridRef.current.querySelectorAll(`.${styles.gridItem}`);

    // Set initial state
    anime.set(items, { scale: 0, rotate: -180 });
  }, []);

  const setupAnimation = (animationRef) => {
    if (!gridRef.current) return;
    const items = gridRef.current.querySelectorAll(`.${styles.gridItem}`);

    animationRef.current = anime({
      targets: items,
      scale: [0, 1],
      rotate: [-180, 0],
      delay: anime.stagger(30, { grid: [10, 6], from: 'center' }),
      duration: 2000,
      easing: 'easeOutExpo',
      autoplay: false
    });
  };

  return (
    <ScrollSyncAnimation className={styles.demo}>
      {({ animationRef }) => {
        // Setup animation on first render
        if (!animationRef.current) {
          setTimeout(() => setupAnimation(animationRef), 0);
        }
        return (
          <div className={styles.demoContent}>
            <div className={styles.demoLabel}>
              <span className={styles.labelTitle}>Stagger Grid</span>
              <span className={styles.labelSub}>Scroll to animate</span>
            </div>
            <div ref={gridRef} className={styles.grid}>
              {[...Array(60)].map((_, i) => (
                <div
                  key={i}
                  className={styles.gridItem}
                  style={{ background: `hsl(${260 + (i * 2)}, 80%, 60%)` }}
                />
              ))}
            </div>
          </div>
        );
      }}
    </ScrollSyncAnimation>
  );
}

function SphereDemo() {
  const sphereRef = useRef(null);

  useEffect(() => {
    if (!sphereRef.current) return;
    const dots = sphereRef.current.querySelectorAll(`.${styles.sphereDot}`);
    anime.set(dots, { scale: 0 });
  }, []);

  const setupAnimation = (animationRef) => {
    if (!sphereRef.current) return;
    const dots = sphereRef.current.querySelectorAll(`.${styles.sphereDot}`);

    animationRef.current = anime({
      targets: dots,
      scale: [0, 1],
      translateX: (el, i) => Math.cos(i * 0.5) * 100,
      translateY: (el, i) => Math.sin(i * 0.5) * 100,
      delay: anime.stagger(20, { from: 'center' }),
      duration: 2000,
      easing: 'easeOutElastic(1, .5)',
      autoplay: false
    });
  };

  return (
    <ScrollSyncAnimation className={styles.demo}>
      {({ animationRef }) => {
        if (!animationRef.current) {
          setTimeout(() => setupAnimation(animationRef), 0);
        }
        return (
          <div className={styles.demoContent}>
            <div className={styles.demoLabel}>
              <span className={styles.labelTitle}>Sphere Formation</span>
              <span className={styles.labelSub}>Scroll to animate</span>
            </div>
            <div ref={sphereRef} className={styles.sphere}>
              {[...Array(50)].map((_, i) => (
                <div key={i} className={styles.sphereDot} />
              ))}
            </div>
          </div>
        );
      }}
    </ScrollSyncAnimation>
  );
}

function WaveDemo() {
  const waveRef = useRef(null);

  useEffect(() => {
    if (!waveRef.current) return;
    const bars = waveRef.current.querySelectorAll(`.${styles.waveBar}`);
    anime.set(bars, { scaleY: 0.1 });
  }, []);

  const setupAnimation = (animationRef) => {
    if (!waveRef.current) return;
    const bars = waveRef.current.querySelectorAll(`.${styles.waveBar}`);

    animationRef.current = anime({
      targets: bars,
      scaleY: (el, i) => 0.2 + Math.sin(i * 0.3) * 0.8 + 0.5,
      delay: anime.stagger(15),
      duration: 2000,
      easing: 'easeInOutSine',
      autoplay: false
    });
  };

  return (
    <ScrollSyncAnimation className={styles.demo}>
      {({ animationRef }) => {
        if (!animationRef.current) {
          setTimeout(() => setupAnimation(animationRef), 0);
        }
        return (
          <div className={styles.demoContent}>
            <div className={styles.demoLabel}>
              <span className={styles.labelTitle}>Audio Wave</span>
              <span className={styles.labelSub}>Scroll to animate</span>
            </div>
            <div ref={waveRef} className={styles.wave}>
              {[...Array(40)].map((_, i) => (
                <div key={i} className={styles.waveBar} />
              ))}
            </div>
          </div>
        );
      }}
    </ScrollSyncAnimation>
  );
}

function TextDemo() {
  const textRef = useRef(null);

  useEffect(() => {
    if (!textRef.current) return;
    const chars = textRef.current.querySelectorAll(`.${styles.textChar}`);
    anime.set(chars, { opacity: 0, translateY: 50, rotateX: -90 });
  }, []);

  const setupAnimation = (animationRef) => {
    if (!textRef.current) return;
    const chars = textRef.current.querySelectorAll(`.${styles.textChar}`);

    animationRef.current = anime({
      targets: chars,
      opacity: [0, 1],
      translateY: [50, 0],
      rotateX: [-90, 0],
      delay: anime.stagger(40),
      duration: 1500,
      easing: 'easeOutExpo',
      autoplay: false
    });
  };

  const text = "MACHINE LEARNING";

  return (
    <ScrollSyncAnimation className={styles.demo}>
      {({ animationRef }) => {
        if (!animationRef.current) {
          setTimeout(() => setupAnimation(animationRef), 0);
        }
        return (
          <div className={styles.demoContent}>
            <div className={styles.demoLabel}>
              <span className={styles.labelTitle}>Text Reveal</span>
              <span className={styles.labelSub}>Scroll to animate</span>
            </div>
            <div ref={textRef} className={styles.text}>
              {text.split('').map((char, i) => (
                <span key={i} className={styles.textChar}>
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </div>
          </div>
        );
      }}
    </ScrollSyncAnimation>
  );
}

function LineDrawDemo() {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!svgRef.current) return;
    const paths = svgRef.current.querySelectorAll('path');
    paths.forEach(path => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;
    });
  }, []);

  const setupAnimation = (animationRef) => {
    if (!svgRef.current) return;
    const paths = svgRef.current.querySelectorAll('path');

    animationRef.current = anime({
      targets: paths,
      strokeDashoffset: [anime.setDashoffset, 0],
      delay: anime.stagger(200),
      duration: 2000,
      easing: 'easeInOutSine',
      autoplay: false
    });
  };

  return (
    <ScrollSyncAnimation className={styles.demo}>
      {({ animationRef }) => {
        if (!animationRef.current) {
          setTimeout(() => setupAnimation(animationRef), 0);
        }
        return (
          <div className={styles.demoContent}>
            <div className={styles.demoLabel}>
              <span className={styles.labelTitle}>Line Drawing</span>
              <span className={styles.labelSub}>Scroll to animate</span>
            </div>
            <svg ref={svgRef} viewBox="0 0 200 100" className={styles.lineSvg}>
              <path
                d="M10,50 Q50,10 100,50 T190,50"
                fill="none"
                stroke="url(#lineGrad1)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M10,70 Q50,30 100,70 T190,70"
                fill="none"
                stroke="url(#lineGrad2)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M10,30 Q50,70 100,30 T190,30"
                fill="none"
                stroke="url(#lineGrad3)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="lineGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#a31aff" />
                  <stop offset="100%" stopColor="#0066e6" />
                </linearGradient>
                <linearGradient id="lineGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0066e6" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
                <linearGradient id="lineGrad3" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        );
      }}
    </ScrollSyncAnimation>
  );
}

function RotateDemo() {
  const boxesRef = useRef(null);

  useEffect(() => {
    if (!boxesRef.current) return;
    const boxes = boxesRef.current.querySelectorAll(`.${styles.rotateBox}`);
    anime.set(boxes, { rotate: 0, scale: 0.5, borderRadius: '0%' });
  }, []);

  const setupAnimation = (animationRef) => {
    if (!boxesRef.current) return;
    const boxes = boxesRef.current.querySelectorAll(`.${styles.rotateBox}`);

    animationRef.current = anime({
      targets: boxes,
      rotate: 360,
      scale: [0.5, 1],
      borderRadius: ['0%', '50%'],
      delay: anime.stagger(100, { from: 'center' }),
      duration: 2000,
      easing: 'easeInOutQuad',
      autoplay: false
    });
  };

  return (
    <ScrollSyncAnimation className={styles.demo}>
      {({ animationRef }) => {
        if (!animationRef.current) {
          setTimeout(() => setupAnimation(animationRef), 0);
        }
        return (
          <div className={styles.demoContent}>
            <div className={styles.demoLabel}>
              <span className={styles.labelTitle}>Rotate & Morph</span>
              <span className={styles.labelSub}>Scroll to animate</span>
            </div>
            <div ref={boxesRef} className={styles.rotateContainer}>
              {[...Array(9)].map((_, i) => (
                <div
                  key={i}
                  className={styles.rotateBox}
                  style={{ background: `hsl(${260 + (i * 15)}, 80%, 60%)` }}
                />
              ))}
            </div>
          </div>
        );
      }}
    </ScrollSyncAnimation>
  );
}

export function Showcase() {
  return (
    <SectionWrapper id="showcase" className={styles.section}>
      <div className={styles.header}>
        <span className={styles.label}>Scroll Synchronized</span>
        <h2 className={styles.title}>
          Animation <span className={styles.highlight}>Showcase</span>
        </h2>
        <p className={styles.subtitle}>
          Animations sync with your scroll position - scroll up to reverse
        </p>
      </div>

      <div className={styles.demos}>
        <GridDemo />
        <TextDemo />
        <WaveDemo />
        <LineDrawDemo />
        <SphereDemo />
        <RotateDemo />
      </div>
    </SectionWrapper>
  );
}

export default Showcase;
