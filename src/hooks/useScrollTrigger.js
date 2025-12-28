import { useRef, useEffect, useCallback } from 'react';
import anime from 'animejs';

export function useScrollTrigger(animationConfig, options = {}) {
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  const { threshold = 0.2, once = true } = options;

  const triggerAnimation = useCallback(() => {
    if (once && hasAnimated.current) return;
    if (!elementRef.current) return;

    anime({
      targets: elementRef.current,
      ...animationConfig
    });
    hasAnimated.current = true;
  }, [animationConfig, once]);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Set initial state
    if (animationConfig.opacity) {
      element.style.opacity = '0';
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            triggerAnimation();
            if (once) {
              observer.unobserve(element);
            }
          }
        });
      },
      { threshold }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold, triggerAnimation, once, animationConfig.opacity]);

  return elementRef;
}

export default useScrollTrigger;
