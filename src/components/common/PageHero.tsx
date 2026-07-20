import { motion } from 'framer-motion';

export function PageHero({ title, subtitle, breadcrumb }: { title: string; subtitle?: string; breadcrumb?: string }) {
  return (
    <section className="relative pt-16 pb-12 sm:pt-24 sm:pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/60 to-background -z-10" />
      <div className="absolute inset-0 opacity-30 -z-10" style={{ backgroundImage: 'radial-gradient(circle at 30% 20%, hsl(var(--accent) / 0.15), transparent 60%)' }} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {breadcrumb && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs tracking-[0.2em] uppercase text-accent mb-4"
          >
            {breadcrumb}
          </motion.p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight text-balance"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 text-base sm:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
