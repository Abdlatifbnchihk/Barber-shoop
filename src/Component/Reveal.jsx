// src/components/Reveal.js
import { motion } from 'framer-motion';

const Reveal = ({
  children,
  direction = 'up',     // 'up', 'down', 'left', 'right'
  delay = 0,            // delay before animation
  zoom = false,         // zoom effect
  scale = false,        // subtle scale on scroll
  stagger = false,      // stagger child animations
}) => {
//   const baseDistance = 40;

  // motion variant for the main element
  const variants = {
    hidden: {
      opacity: 0,
      scale: zoom ? 0.8 : scale ? 0.95 : 1,
      x: direction === 'left' ? -40 : direction === 'right' ? 40 : 0,
      y: direction === 'up' ? 40 : direction === 'down' ? -40 : 0,
    },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
        delay,
        ...(stagger && { staggerChildren: 0.2 }),
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.3 }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;