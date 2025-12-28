import anime from 'animejs';

export const presets = {
  fadeInUp: {
    translateY: [30, 0],
    opacity: [0, 1],
    duration: 800,
    easing: 'easeOutExpo'
  },
  fadeInLeft: {
    translateX: [-50, 0],
    opacity: [0, 1],
    duration: 800,
    easing: 'easeOutExpo'
  },
  fadeInRight: {
    translateX: [50, 0],
    opacity: [0, 1],
    duration: 800,
    easing: 'easeOutExpo'
  },
  scaleIn: {
    scale: [0.9, 1],
    opacity: [0, 1],
    duration: 600,
    easing: 'easeOutBack'
  },
  staggerFadeUp: {
    translateY: [30, 0],
    opacity: [0, 1],
    duration: 600,
    delay: anime.stagger(100),
    easing: 'easeOutExpo'
  }
};

export const animateElement = (target, preset, options = {}) => {
  const config = { ...presets[preset], ...options, targets: target };
  return anime(config);
};

export const animateStagger = (targets, preset, staggerDelay = 100) => {
  return anime({
    targets,
    ...presets[preset],
    delay: anime.stagger(staggerDelay)
  });
};
