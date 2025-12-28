import { useEffect, useRef } from 'react';
import anime from 'animejs';
import styles from './AnimatedLogo.module.css';

export function AnimatedLogo() {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    // Initial draw animation
    const paths = svg.querySelectorAll('.logo-path');

    anime.set(paths, {
      strokeDashoffset: anime.setDashoffset
    });

    // Draw the paths
    anime({
      targets: paths,
      strokeDashoffset: [anime.setDashoffset, 0],
      duration: 2000,
      easing: 'easeInOutQuad',
      delay: anime.stagger(300),
      complete: () => {
        // After drawing, start the loop animation
        startLoopAnimation(svg);
      }
    });

    function startLoopAnimation(svg) {
      // Continuous glow pulse
      anime({
        targets: svg.querySelectorAll('.logo-path'),
        filter: [
          'drop-shadow(0 0 5px rgba(163, 26, 255, 0.5))',
          'drop-shadow(0 0 20px rgba(163, 26, 255, 0.8))',
          'drop-shadow(0 0 5px rgba(163, 26, 255, 0.5))'
        ],
        duration: 2000,
        easing: 'easeInOutSine',
        loop: true
      });

      // Dot animations
      anime({
        targets: svg.querySelectorAll('.logo-dot'),
        scale: [1, 1.5, 1],
        opacity: [0.8, 1, 0.8],
        duration: 1500,
        delay: anime.stagger(200),
        easing: 'easeInOutSine',
        loop: true
      });
    }

    return () => {
      anime.remove(svg.querySelectorAll('*'));
    };
  }, []);

  return (
    <div className={styles.container}>
      <svg
        ref={svgRef}
        viewBox="0 0 300 100"
        className={styles.svg}
      >
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a31aff" />
            <stop offset="50%" stopColor="#0066e6" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>

        {/* M */}
        <path
          className="logo-path"
          d="M20,80 L20,20 L50,50 L80,20 L80,80"
          fill="none"
          stroke="url(#logoGradient)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* L */}
        <path
          className="logo-path"
          d="M100,20 L100,80 L140,80"
          fill="none"
          stroke="url(#logoGradient)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Decorative dots representing neural network */}
        <circle className="logo-dot" cx="170" cy="30" r="5" fill="#a31aff" />
        <circle className="logo-dot" cx="190" cy="50" r="5" fill="#0066e6" />
        <circle className="logo-dot" cx="170" cy="70" r="5" fill="#a31aff" />
        <circle className="logo-dot" cx="210" cy="40" r="5" fill="#22d3ee" />
        <circle className="logo-dot" cx="210" cy="60" r="5" fill="#22d3ee" />
        <circle className="logo-dot" cx="230" cy="50" r="5" fill="#0066e6" />

        {/* Connection lines */}
        <line className="logo-path" x1="175" y1="30" x2="185" y2="50" stroke="#a31aff" strokeWidth="1" opacity="0.5" />
        <line className="logo-path" x1="175" y1="70" x2="185" y2="50" stroke="#a31aff" strokeWidth="1" opacity="0.5" />
        <line className="logo-path" x1="195" y1="50" x2="205" y2="40" stroke="#0066e6" strokeWidth="1" opacity="0.5" />
        <line className="logo-path" x1="195" y1="50" x2="205" y2="60" stroke="#0066e6" strokeWidth="1" opacity="0.5" />
        <line className="logo-path" x1="215" y1="40" x2="225" y2="50" stroke="#22d3ee" strokeWidth="1" opacity="0.5" />
        <line className="logo-path" x1="215" y1="60" x2="225" y2="50" stroke="#22d3ee" strokeWidth="1" opacity="0.5" />

        {/* Engineer text */}
        <text
          x="250"
          y="55"
          className={styles.text}
          fill="url(#logoGradient)"
          fontSize="14"
          fontFamily="var(--font-mono)"
        >
          .ai
        </text>
      </svg>
    </div>
  );
}

export default AnimatedLogo;
