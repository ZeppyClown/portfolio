import { useEffect, useRef } from 'react';
import anime from 'animejs';
import ParticleBackground from '../animated/ParticleBackground';
import AnimatedText from '../animated/AnimatedText';
import NeuralNetwork from '../animated/NeuralNetwork';
import Button from '../common/Button';
import styles from './Hero.module.css';

export function Hero() {
  const scrollIndicatorRef = useRef(null);

  useEffect(() => {
    // Animate scroll indicator
    anime({
      targets: scrollIndicatorRef.current,
      translateY: [0, 10, 0],
      opacity: [0.5, 1, 0.5],
      duration: 2000,
      easing: 'easeInOutSine',
      loop: true
    });
  }, []);

  const handleScrollDown = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={styles.hero}>
      <ParticleBackground />
      <div className={styles.gradientOverlay} />

      <div className={styles.content}>
        <div className={styles.tagline}>
          <span className={styles.taglineIcon}>*</span>
          Machine Learning Engineer
        </div>

        <h1 className={styles.title}>
          <AnimatedText text="Building" animation="letters" delay={200} />
          <br />
          <span className={styles.highlight}>
            <AnimatedText text="Intelligent" animation="letters" delay={500} />
          </span>
          <br />
          <AnimatedText text="Solutions" animation="letters" delay={800} />
        </h1>

        <p className={styles.subtitle}>
          I craft machine learning models and AI systems that transform
          complex data into actionable insights and automated solutions.
        </p>

        <div className={styles.cta}>
          <Button href="#projects" size="lg">
            View Projects
          </Button>
          <Button href="#contact" variant="secondary" size="lg">
            Get in Touch
          </Button>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>4+</span>
            <span className={styles.statLabel}>Years Experience</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>15+</span>
            <span className={styles.statLabel}>Projects Completed</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>95%</span>
            <span className={styles.statLabel}>Model Accuracy</span>
          </div>
        </div>

        <div className={styles.neuralNetwork}>
          <NeuralNetwork />
          <a href="#/3d" className={styles.view3dLink}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
            View 3D Robot Animation
          </a>
        </div>
      </div>

      <button
        className={styles.scrollIndicator}
        onClick={handleScrollDown}
        ref={scrollIndicatorRef}
        aria-label="Scroll down"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </button>
    </section>
  );
}

export default Hero;
