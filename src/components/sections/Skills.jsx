import { useState, useEffect, useRef } from 'react';
import anime from 'animejs';
import SectionWrapper from '../common/SectionWrapper';
import ScrollReveal from '../animated/ScrollReveal';
import { skills, skillCategories } from '../../data/skills';
import styles from './Skills.module.css';

function SkillBar({ name, level, delay }) {
  const barRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          anime({
            targets: bar,
            width: `${level}%`,
            duration: 1000,
            delay,
            easing: 'easeOutExpo'
          });
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(bar);
    return () => observer.disconnect();
  }, [level, delay]);

  return (
    <div className={styles.skillItem}>
      <div className={styles.skillHeader}>
        <span className={styles.skillName}>{name}</span>
        <span className={styles.skillLevel}>{level}%</span>
      </div>
      <div className={styles.skillTrack}>
        <div ref={barRef} className={styles.skillBar} style={{ width: 0 }} />
      </div>
    </div>
  );
}

export function Skills() {
  const [activeCategory, setActiveCategory] = useState('frameworks');

  return (
    <SectionWrapper id="skills" className={styles.section}>
      <ScrollReveal animation="fadeUp">
        <div className={styles.header}>
          <span className={styles.label}>Skills</span>
          <h2 className={styles.title}>
            Technical <span className={styles.highlight}>Expertise</span>
          </h2>
          <p className={styles.subtitle}>
            Proficient in modern ML frameworks, programming languages, and cloud tools
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal animation="fadeUp" delay={200}>
        <div className={styles.tabs}>
          {skillCategories.map((category) => (
            <button
              key={category.id}
              className={`${styles.tab} ${activeCategory === category.id ? styles.active : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              <span className={styles.tabIcon}>{category.icon}</span>
              {category.label}
            </button>
          ))}
        </div>
      </ScrollReveal>

      <div className={styles.skillsGrid}>
        {skills[activeCategory]?.map((skill, index) => (
          <SkillBar
            key={skill.name}
            name={skill.name}
            level={skill.level}
            delay={index * 100}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}

export default Skills;
