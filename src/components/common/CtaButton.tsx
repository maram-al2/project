import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CtaButtonProps {
  to: string;
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  className?: string;
}

export function CtaButton({ to, children, variant = 'primary', className }: CtaButtonProps) {
  const styles = {
    primary: 'bg-primary text-primary-foreground hover:bg-accent',
    outline: 'border border-primary text-primary hover:bg-primary hover:text-primary-foreground',
    ghost: 'text-primary hover:text-accent',
  };
  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      <Link
        to={to}
        className={cn(
          'inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium tracking-wide transition-colors duration-300',
          styles[variant],
          className
        )}
      >
        {children}
        <ArrowRight className="h-4 w-4" />
      </Link>
    </motion.div>
  );
}
