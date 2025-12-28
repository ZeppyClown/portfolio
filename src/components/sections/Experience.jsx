import { useEffect, useRef } from 'react';
import anime from 'animejs';
import SectionWrapper from '../common/SectionWrapper';
import ScrollReveal from '../animated/ScrollReveal';
import { experience } from '../../data/experience';
import styles from './Experience.module.css';

function TimelineItem({ item, index, isLeft }) {
  return (
    <ScrollReveal
      animation={isLeft ? 'fadeLeft' : 'fadeRight'}
      delay={index * 150}
      className={`${styles.item} ${isLeft ? styles.left : styles.right}`}
    >
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <span className={styles.type}>
            {item.type === 'work' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <rect x="2" y="7" width="20" height="14" rx="2" />
                <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            )}
            {item.type === 'work' ? 'Work' : 'Education'}
          </span>
          <span className={styles.period}>{item.period}</span>
        </div>

        <h3 className={styles.cardTitle}>{item.title}</h3>
        <p className={styles.organization}>{item.organization}</p>
        <p className={styles.description}>{item.description}</p>

        <ul className={styles.highlights}>
          {item.highlights.map((highlight, i) => (
            <li key={i}>{highlight}</li>
          ))}
        </ul>
      </div>
    </ScrollReveal>
  );
}

export function Experience() {
  const lineRef = useRef(null);

  useEffect(() => {
    const line = lineRef.current;
    if (!line) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          anime({
            targets: line,
            height: ['0%', '100%'],
            duration: 1500,
            easing: 'easeOutExpo'
          });
          observer.unobserve(line);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(line);
    return () => observer.disconnect();
  }, []);

  return (
    <SectionWrapper id="experience" className={styles.section}>
      <ScrollReveal animation="fadeUp">
        <div className={styles.header}>
          <span className={styles.label}>Journey</span>
          <h2 className={styles.title}>
            Experience & <span className={styles.highlight}>Education</span>
          </h2>
          <p className={styles.subtitle}>
            My professional journey in machine learning and AI
          </p>
        </div>
      </ScrollReveal>

      <div className={styles.timeline}>
        <div className={styles.line}>
          <div ref={lineRef} className={styles.lineFill} />
        </div>

        {experience.map((item, index) => (
          <TimelineItem
            key={item.id}
            item={item}
            index={index}
            isLeft={index % 2 === 0}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Experience;
