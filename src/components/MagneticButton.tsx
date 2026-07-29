import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface MagneticButtonProps {
  children: ReactNode;
  as?: 'button' | 'a';
  href?: string;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
}

const MAX_PULL = 6;

export function MagneticButton({ children, as = 'button', href, className, type, onClick }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 300, damping: 20, mass: 0.4 });

  const handlePointerMove = (event: React.PointerEvent) => {
    if (reducedMotion || event.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = event.clientX - (rect.left + rect.width / 2);
    const relY = event.clientY - (rect.top + rect.height / 2);
    x.set((relX / rect.width) * MAX_PULL * 2);
    y.set((relY / rect.height) * MAX_PULL * 2);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  const MotionTag = motion.create(as) as React.ComponentType<Record<string, unknown>>;

  return (
    <MotionTag
      ref={ref}
      href={href}
      type={as === 'button' ? (type ?? 'button') : undefined}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.97 }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
