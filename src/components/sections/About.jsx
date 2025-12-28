import SectionWrapper from '../common/SectionWrapper';
import ScrollReveal from '../animated/ScrollReveal';
import styles from './About.module.css';

export function About() {
  return (
    <SectionWrapper id="about">
      <div className={styles.container}>
        <ScrollReveal animation="fadeLeft">
          <div className={styles.imageContainer}>
            <div className={styles.imagePlaceholder}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
              </svg>
            </div>
            <div className={styles.imageDecor} />
          </div>
        </ScrollReveal>

        <div className={styles.content}>
          <ScrollReveal animation="fadeUp">
            <span className={styles.label}>About Me</span>
            <h2 className={styles.title}>
              Passionate about transforming data into{' '}
              <span className={styles.highlight}>intelligent solutions</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal animation="fadeUp" delay={200}>
            <p className={styles.text}>
              I'm a Machine Learning Engineer with a deep passion for building AI systems
              that solve real-world problems. With expertise in computer vision, natural
              language processing, and recommendation systems, I've helped organizations
              leverage the power of data-driven decision making.
            </p>
          </ScrollReveal>

          <ScrollReveal animation="fadeUp" delay={400}>
            <p className={styles.text}>
              My journey in ML started during my graduate studies, where I fell in love
              with the elegance of neural networks and their ability to learn complex
              patterns. Since then, I've deployed models serving millions of predictions
              daily, always focusing on both accuracy and production reliability.
            </p>
          </ScrollReveal>

          <ScrollReveal animation="fadeUp" delay={600}>
            <div className={styles.highlights}>
              <div className={styles.highlightItem}>
                <span className={styles.highlightIcon}>&#9670;</span>
                <span>Deep Learning & Neural Networks</span>
              </div>
              <div className={styles.highlightItem}>
                <span className={styles.highlightIcon}>&#9670;</span>
                <span>MLOps & Production Systems</span>
              </div>
              <div className={styles.highlightItem}>
                <span className={styles.highlightIcon}>&#9670;</span>
                <span>Research to Deployment Pipeline</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </SectionWrapper>
  );
}

export default About;
