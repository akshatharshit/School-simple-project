import { animate } from "framer-motion";

/**
 * Premium Smooth Scroll Utility
 * @param {string} id - The HTML id of the target element
 * @param {number} offset - Pixel offset (useful for fixed navbars)
 * @param {function} onDone - Callback function after animation completes
 */
export const scrollToSection = (id, offset = -80, onDone) => {
  const element = document.getElementById(id);
  
  if (!element) {
    console.warn(`Element with id "${id}" not found.`);
    return;
  }

  // Calculate position
  const bodyRect = document.body.getBoundingClientRect().top;
  const elementRect = element.getBoundingClientRect().top;
  const elementPosition = elementRect - bodyRect;
  const targetPosition = elementPosition + offset;

  // Animate from current scroll position to target
  animate(window.scrollY, targetPosition, {
    type: "spring", // Spring feels more "premium" than easeInOut
    stiffness: 40,
    damping: 15,
    mass: 1,
    onUpdate: (latest) => window.scrollTo(0, latest),
    onComplete: () => {
      if (onDone) onDone();
    }
  });
};