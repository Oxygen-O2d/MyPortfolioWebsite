import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

interface PopOutProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  scaleFrom?: number;
  tiltIn?: boolean;
}

/**
 * Tactile spring pop-out reveal triggered as the visitor scrolls down.
 * Uses a low viewport threshold so tall cards on mobile always reveal reliably.
 */
export const PopOut: React.FC<PopOutProps> = ({
  children,
  className = '',
  delay = 0,
  distance = 40,
  scaleFrom = 0.91,
  tiltIn = false,
}) => {
  return (
    <motion.div
      className={className}
      style={tiltIn ? { transformPerspective: 1100 } : undefined}
      initial={{
        opacity: 0,
        y: distance,
        scale: scaleFrom,
        rotateX: tiltIn ? 7 : 0,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
      }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        type: 'spring',
        stiffness: 240,
        damping: 22,
        mass: 0.85,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
};

interface TiltPopCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  maxTilt?: number;
}

/**
 * Combines dramatic scroll-triggered pop-out with interactive 3D pointer tilt on hover.
 */
export const TiltPopCard: React.FC<TiltPopCardProps> = ({
  children,
  className = '',
  delay = 0,
  maxTilt = 4.5,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 260,
    damping: 20,
    mass: 0.4,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 260,
    damping: 20,
    mass: 0.4,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        transformPerspective: 1200,
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      initial={{ opacity: 0, y: 48, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -4, scale: 1.008 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        opacity: { duration: 0.35, delay },
        y: { type: 'spring', stiffness: 260, damping: 22, mass: 0.85, delay },
        scale: { type: 'spring', stiffness: 260, damping: 22, mass: 0.85, delay },
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  );
};

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Magnetic pull micro-interaction for primary CTA buttons.
 */
export const Magnetic: React.FC<MagneticProps> = ({
  children,
  className = '',
  strength = 0.28,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 18, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 280, damping: 18, mass: 0.2 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </motion.div>
  );
};

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
  fadeOut?: boolean;
}

/**
 * Subtle scroll-linked parallax drift relative to page scroll progress.
 */
export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  children,
  className = '',
  offset = -38,
  fadeOut = false,
}) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, offset]);
  const opacity = useTransform(scrollY, [0, 620], [1, fadeOut ? 0.35 : 1]);

  return (
    <motion.div className={className} style={{ y, opacity }}>
      {children}
    </motion.div>
  );
};
