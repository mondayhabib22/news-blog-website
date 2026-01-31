import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Smooth fade-in and slide-up animation on scroll
 */
export const animateFadeInUp = (element, options = {}) => {
  const {
    duration = 0.9,
    delay = 0,
    ease = "cubic.out",
    stagger = 0,
  } = options;

  return gsap.fromTo(
    element,
    {
      opacity: 0,
      y: 60,
    },
    {
      opacity: 1,
      y: 0,
      duration,
      delay,
      ease,
      stagger,
      scrollTrigger: {
        trigger: element,
        start: "top 85%",
        end: "top 50%",
        toggleActions: "play none none reverse",
        markers: false,
      },
    }
  );
};

/**
 * Smooth fade-in and slide-left animation on scroll
 */
export const animateFadeInLeft = (element, options = {}) => {
  const { duration = 0.9, delay = 0, ease = "cubic.out" } = options;

  return gsap.fromTo(
    element,
    {
      opacity: 0,
      x: -80,
    },
    {
      opacity: 1,
      x: 0,
      duration,
      delay,
      ease,
      scrollTrigger: {
        trigger: element,
        start: "top 85%",
        end: "top 50%",
        toggleActions: "play none none reverse",
      },
    }
  );
};

/**
 * Smooth fade-in and slide-right animation on scroll
 */
export const animateFadeInRight = (element, options = {}) => {
  const { duration = 0.9, delay = 0, ease = "cubic.out" } = options;

  return gsap.fromTo(
    element,
    {
      opacity: 0,
      x: 80,
    },
    {
      opacity: 1,
      x: 0,
      duration,
      delay,
      ease,
      scrollTrigger: {
        trigger: element,
        start: "top 85%",
        end: "top 50%",
        toggleActions: "play none none reverse",
      },
    }
  );
};

/**
 * Smooth entrance animation on page load
 */
export const animateEntrance = (element, options = {}) => {
  const {
    duration = 0.8,
    delay = 0,
    ease = "cubic.out",
    stagger = 0,
    type = "fadeInUp", // fadeInUp, fadeInLeft, fadeInRight, scaleIn
  } = options;

  const animations = {
    fadeInUp: {
      fromVars: { opacity: 0, y: 40 },
      toVars: { opacity: 1, y: 0 },
    },
    fadeInLeft: {
      fromVars: { opacity: 0, x: -40 },
      toVars: { opacity: 1, x: 0 },
    },
    fadeInRight: {
      fromVars: { opacity: 0, x: 40 },
      toVars: { opacity: 1, x: 0 },
    },
    scaleIn: {
      fromVars: { opacity: 0, scale: 0.85 },
      toVars: { opacity: 1, scale: 1 },
    },
  };

  const config = animations[type] || animations.fadeInUp;

  return gsap.fromTo(element, config.fromVars, {
    ...config.toVars,
    duration,
    delay,
    ease,
    stagger,
  });
};

/**
 * Smooth scale and fade entrance on load
 */
export const animateScaleIn = (element, options = {}) => {
  const { duration = 0.8, delay = 0, ease = "back.out" } = options;

  return gsap.fromTo(
    element,
    {
      opacity: 0,
      scale: 0.9,
    },
    {
      opacity: 1,
      scale: 1,
      duration,
      delay,
      ease,
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    }
  );
};

/**
 * Create a timeline with staggered animations
 */
export const createStaggerTimeline = (elements, options = {}) => {
  const { duration = 0.6, stagger = 0.15, ease = "cubic.out" } = options;

  const tl = gsap.timeline();

  gsap.fromTo(
    elements,
    {
      opacity: 0,
      y: 50,
    },
    {
      opacity: 1,
      y: 0,
      duration,
      ease,
      stagger,
    }
  );

  return tl;
};

/**
 * Parallax scroll effect
 */
export const addParallax = (element, speed = 0.5) => {
  gsap.to(element, {
    y: () => window.innerHeight * speed,
    scrollTrigger: {
      trigger: element,
      start: "top center",
      end: "bottom center",
      scrub: 1,
      markers: false,
    },
  });
};
