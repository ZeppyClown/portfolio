import styles from './Footer.module.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <a href="#" className={styles.logo}>
            <span className={styles.logoText}>ML</span>
            <span className={styles.logoDot}>.</span>
          </a>
          <p className={styles.tagline}>Building intelligent solutions</p>
        </div>

        <div className={styles.links}>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            {currentYear} ML Portfolio. All rights reserved.
          </p>
          <button onClick={scrollToTop} className={styles.backToTop} aria-label="Back to top">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
              <path d="M12 19V5M5 12l7-7 7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
