import styles from './SectionWrapper.module.css';

export function SectionWrapper({ children, id, className = '' }) {
  return (
    <section id={id} className={`${styles.section} ${className}`}>
      <div className={styles.container}>
        {children}
      </div>
    </section>
  );
}

export default SectionWrapper;
