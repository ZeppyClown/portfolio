import { useRef } from 'react';
import anime from 'animejs';
import styles from './Button.module.css';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  href,
  ...props
}) {
  const buttonRef = useRef(null);

  const handleMouseEnter = () => {
    anime({
      targets: buttonRef.current,
      scale: 1.05,
      duration: 200,
      easing: 'easeOutQuad'
    });
  };

  const handleMouseLeave = () => {
    anime({
      targets: buttonRef.current,
      scale: 1,
      duration: 200,
      easing: 'easeOutQuad'
    });
  };

  const className = `${styles.button} ${styles[variant]} ${styles[size]}`;

  if (href) {
    return (
      <a
        ref={buttonRef}
        href={href}
        className={className}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={buttonRef}
      className={className}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
