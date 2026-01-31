import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Hook to animate elements on scroll
 * @param {Object} options - Animation options
 * @param {string} options.trigger - CSS selector or ref for trigger element
 * @param {string} options.animation - Type of animation: 'fadeIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'scaleIn'
 * @param {number} options.duration - Animation duration (default: 0.8)
 * @param {number} options.delay - Animation delay (default: 0)
 * @param {string} options.ease - GSAP easing (default: 'power2.out')
 * @param {number} options.stagger - Stagger delay between child elements (default: 0)
 * @param {string} options.markers - Debug markers (true/false)
 */
export const useScrollAnimation = ({
  trigger,
  animation = "fadeIn",
  duration = 0.8,
  delay = 0,
  ease = "power2.out",
  stagger = 0,
  markers = false,
} = {}) => {
  const ref = useRef(null);

  useEffect(() => {
    const element = trigger || ref.current;
    if (!element) return;

    const animationConfig = {
      fadeIn: {
        opacity: 0,
        fromVars: { opacity: 0 },
        toVars: { opacity: 1 },
      },
      slideInUp: {
        y: 60,
        opacity: 0,
        fromVars: { y: 60, opacity: 0 },
        toVars: { y: 0, opacity: 1 },
      },
      slideInDown: {
        y: -60,
        opacity: 0,
        fromVars: { y: -60, opacity: 0 },
        toVars: { y: 0, opacity: 1 },
      },
      slideInLeft: {
        x: -60,
        opacity: 0,
        fromVars: { x: -60, opacity: 0 },
        toVars: { x: 0, opacity: 1 },
      },
      slideInRight: {
        x: 60,
        opacity: 0,
        fromVars: { x: 60, opacity: 0 },
        toVars: { x: 0, opacity: 1 },
      },
      scaleIn: {
        scale: 0.8,
        opacity: 0,
        fromVars: { scale: 0.8, opacity: 0 },
        toVars: { scale: 1, opacity: 1 },
      },
    };

    const config = animationConfig[animation] || animationConfig.fadeIn;

    gsap.fromTo(element, config.fromVars, {
      ...config.toVars,
      duration,
      delay,
      ease,
      stagger,
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        end: "top 20%",
        toggleActions: "play none none reverse",
        markers,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [trigger, animation, duration, delay, ease, stagger, markers]);

  return ref;
};
