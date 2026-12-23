import React from 'react';
import { motion } from 'framer-motion';

/** Apparition discrète au défilement. */
export function Reveal({ children, delay = 0, className, as = 'div' }) {
  const Component = motion[as];
  return (
    <Component
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Component>
  );
}
