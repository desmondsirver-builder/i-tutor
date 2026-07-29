import { motion } from 'framer-motion';
import type { ElementType, ReactNode } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface RevealProps {
  as?: ElementType;
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  x?: number;
  className?: string;
}

const EASE_STANDARD: [number, number, number, number] = [0.2, 0, 0, 1];

export function Reveal({ as = 'div', children, delay = 0, duration = 0.6, y = 16, x = 0, className }: RevealProps) {
  const reducedMotion = usePrefersReducedMotion();
  const MotionTag = motion.create(as as ElementType);

  if (reducedMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-80px 0px' }}
      transition={{ duration, delay, ease: EASE_STANDARD }}
    >
      {children}
    </MotionTag>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  as?: ElementType;
}

export function StaggerGroup({ children, className, stagger = 0.07, as = 'div' }: StaggerGroupProps) {
  const reducedMotion = usePrefersReducedMotion();
  const MotionTag = motion.create(as as ElementType);

  if (reducedMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px 0px' }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
    >
      {children}
    </MotionTag>
  );
}

export const staggerItem = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_STANDARD } },
};
