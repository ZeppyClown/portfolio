import { useEffect, useRef } from 'react';
import anime from 'animejs';
import styles from './DataVisualization.module.css';

export function DataVisualization() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Animate bars
    anime({
      targets: container.querySelectorAll('.data-bar'),
      height: (el) => el.getAttribute('data-height'),
      duration: 1500,
      delay: anime.stagger(100),
      easing: 'easeOutElastic(1, .5)',
      loop: true,
      direction: 'alternate',
      endDelay: 1000
    });

    // Animate line chart points
    anime({
      targets: container.querySelectorAll('.line-point'),
      scale: [0, 1],
      opacity: [0, 1],
      duration: 800,
      delay: anime.stagger(150),
      easing: 'easeOutBack',
      loop: true,
      direction: 'alternate',
      endDelay: 2000
    });

    // Animate line path
    const linePath = container.querySelector('.line-path');
    if (linePath) {
      anime({
        targets: linePath,
        strokeDashoffset: [anime.setDashoffset, 0],
        duration: 2000,
        easing: 'easeInOutQuad',
        loop: true,
        direction: 'alternate',
        endDelay: 1000
      });
    }

    // Animate pie segments
    anime({
      targets: container.querySelectorAll('.pie-segment'),
      strokeDashoffset: [anime.setDashoffset, 0],
      duration: 1500,
      delay: anime.stagger(300),
      easing: 'easeInOutQuad',
      loop: true,
      direction: 'alternate',
      endDelay: 1500
    });

    return () => {
      anime.remove(container.querySelectorAll('*'));
    };
  }, []);

  const barData = [60, 85, 45, 90, 70, 55, 80];
  const linePoints = [
    { x: 20, y: 60 },
    { x: 50, y: 30 },
    { x: 80, y: 50 },
    { x: 110, y: 20 },
    { x: 140, y: 40 },
    { x: 170, y: 15 }
  ];

  return (
    <div ref={containerRef} className={styles.container}>
      {/* Bar Chart */}
      <div className={styles.chart}>
        <svg viewBox="0 0 200 100" className={styles.svg}>
          {barData.map((height, i) => (
            <rect
              key={i}
              className="data-bar"
              x={15 + i * 25}
              y={100 - height}
              width="18"
              height="0"
              data-height={height}
              fill={`url(#barGradient${i % 3})`}
              rx="2"
            />
          ))}
          <defs>
            <linearGradient id="barGradient0" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a31aff" />
              <stop offset="100%" stopColor="#a31aff" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="barGradient1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0066e6" />
              <stop offset="100%" stopColor="#0066e6" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="barGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>
        <span className={styles.label}>Training Metrics</span>
      </div>

      {/* Line Chart */}
      <div className={styles.chart}>
        <svg viewBox="0 0 200 80" className={styles.svg}>
          <path
            className="line-path"
            d={`M ${linePoints.map(p => `${p.x},${p.y}`).join(' L ')}`}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {linePoints.map((point, i) => (
            <circle
              key={i}
              className="line-point"
              cx={point.x}
              cy={point.y}
              r="5"
              fill="#0066e6"
              stroke="#ffffff"
              strokeWidth="2"
            />
          ))}
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a31aff" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
        </svg>
        <span className={styles.label}>Loss Curve</span>
      </div>

      {/* Pie/Donut Chart */}
      <div className={styles.chart}>
        <svg viewBox="0 0 100 100" className={styles.svg}>
          <circle
            className="pie-segment"
            cx="50"
            cy="50"
            r="35"
            fill="none"
            stroke="#a31aff"
            strokeWidth="12"
            strokeDasharray="77 143"
            transform="rotate(-90 50 50)"
          />
          <circle
            className="pie-segment"
            cx="50"
            cy="50"
            r="35"
            fill="none"
            stroke="#0066e6"
            strokeWidth="12"
            strokeDasharray="55 165"
            strokeDashoffset="-77"
            transform="rotate(-90 50 50)"
          />
          <circle
            className="pie-segment"
            cx="50"
            cy="50"
            r="35"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="12"
            strokeDasharray="44 176"
            strokeDashoffset="-132"
            transform="rotate(-90 50 50)"
          />
          <circle
            className="pie-segment"
            cx="50"
            cy="50"
            r="35"
            fill="none"
            stroke="#10b981"
            strokeWidth="12"
            strokeDasharray="44 176"
            strokeDashoffset="-176"
            transform="rotate(-90 50 50)"
          />
          <text x="50" y="50" textAnchor="middle" dy="5" fill="#fff" fontSize="12" fontWeight="bold">95%</text>
        </svg>
        <span className={styles.label}>Model Accuracy</span>
      </div>
    </div>
  );
}

export default DataVisualization;
