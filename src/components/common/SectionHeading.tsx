import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  children?: ReactNode;
}

export function SectionHeading({ eyebrow, title, subtitle, center = true, children }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className={center ? 'text-center max-w-2xl mx-auto mb-12' : 'max-w-2xl mb-12'}
    >
      {eyebrow && (
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-accent mb-3">{eyebrow}</p>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight">{title}</h2>
      {subtitle && <p className="mt-4 text-base text-muted-foreground leading-relaxed">{subtitle}</p>}
      {children}
    </motion.div>
  );
}
