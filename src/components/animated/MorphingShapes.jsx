import { useEffect, useRef } from 'react';
import anime from 'animejs';
import styles from './MorphingShapes.module.css';

export function MorphingShapes() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Morphing blob animation
    anime({
      targets: container.querySelector('.morph-blob'),
      d: [
        { value: 'M60,10 C100,0 140,20 150,60 C160,100 140,140 100,150 C60,160 20,140 10,100 C0,60 20,20 60,10 Z' },
        { value: 'M80,5 C130,10 160,40 155,90 C150,140 120,165 70,160 C20,155 0,120 5,70 C10,20 30,0 80,5 Z' },
        { value: 'M70,15 C110,5 150,30 155,80 C160,130 130,160 80,155 C30,150 5,115 10,65 C15,15 30,25 70,15 Z' },
        { value: 'M60,10 C100,0 140,20 150,60 C160,100 140,140 100,150 C60,160 20,140 10,100 C0,60 20,20 60,10 Z' }
      ],
      duration: 8000,
      easing: 'easeInOutQuad',
      loop: true
    });

    // Rotating shapes
    anime({
      targets: container.querySelectorAll('.rotate-shape'),
      rotate: 360,
      duration: 20000,
      easing: 'linear',
      loop: true
    });

    // Pulsing circles
    anime({
      targets: container.querySelectorAll('.pulse-circle'),
      scale: [1, 1.5, 1],
      opacity: [0.8, 0.3, 0.8],
      duration: 3000,
      delay: anime.stagger(500),
      easing: 'easeInOutSine',
      loop: true
    });

    // Floating animation
    anime({
      targets: container.querySelectorAll('.float-element'),
      translateY: [-15, 15],
      duration: 3000,
      direction: 'alternate',
      easing: 'easeInOutSine',
      delay: anime.stagger(200),
      loop: true
    });

    return () => {
      anime.remove(container.querySelectorAll('*'));
    };
  }, []);

  return (
    <div ref={containerRef} className={styles.container}>
      <svg viewBox="0 0 400 300" className={styles.svg}>
        <defs>
          <linearGradient id="blobGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a31aff" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#0066e6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="shapeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0066e6" />
            <stop offset="100%" stopColor="#a31aff" />
          </linearGradient>
        </defs>

        {/* Main morphing blob */}
        <g transform="translate(120, 70)">
          <path
            className="morph-blob"
            d="M60,10 C100,0 140,20 150,60 C160,100 140,140 100,150 C60,160 20,140 10,100 C0,60 20,20 60,10 Z"
            fill="url(#blobGradient)"
          />
        </g>

        {/* Rotating hexagon */}
        <g className="rotate-shape float-element" style={{ transformOrigin: '60px 60px' }}>
          <polygon
            points="60,20 95,40 95,80 60,100 25,80 25,40"
            fill="none"
            stroke="url(#shapeGradient)"
            strokeWidth="2"
            opacity="0.6"
          />
        </g>

        {/* Rotating triangle */}
        <g className="rotate-shape float-element" transform="translate(300, 180)" style={{ transformOrigin: '40px 40px' }}>
          <polygon
            points="40,10 70,70 10,70"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="2"
            opacity="0.6"
          />
        </g>

        {/* Pulsing circles */}
        <circle className="pulse-circle" cx="350" cy="50" r="20" fill="none" stroke="#a31aff" strokeWidth="2" />
        <circle className="pulse-circle" cx="50" cy="250" r="15" fill="none" stroke="#0066e6" strokeWidth="2" />
        <circle className="pulse-circle" cx="380" cy="220" r="12" fill="none" stroke="#22d3ee" strokeWidth="2" />

        {/* Data points */}
        {[...Array(8)].map((_, i) => (
          <circle
            key={i}
            className="float-element"
            cx={50 + Math.random() * 300}
            cy={50 + Math.random() * 200}
            r="3"
            fill="#ffffff"
            opacity="0.5"
          />
        ))}
      </svg>
    </div>
  );
}

export default MorphingShapes;
