import React from 'react';
import { motion } from 'framer-motion';

interface FadeInSectionProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  className?: string;
  once?: boolean;
}

const FadeInSection: React.FC<FadeInSectionProps> = ({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  once = true,
}) => {
  let initial = { opacity: 0 };
  
  // Add directional movement
  if (direction === 'up') initial = { ...initial, y: 40 };
  if (direction === 'down') initial = { ...initial, y: -40 };
  if (direction === 'left') initial = { ...initial, x: 40 };
  if (direction === 'right') initial = { ...initial, x: -40 };
  
  return (
    <motion.div
      initial={initial}
      whileInView={{ 
        opacity: 1, 
        y: 0, 
        x: 0,
        transition: {
          duration: 0.6,
          delay: delay,
          ease: [0.22, 1, 0.36, 1],
        }
      }}
      viewport={{ once }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default FadeInSection;