import { Link } from 'react-router-dom';
import { Sun, Home } from 'lucide-react';
import { motion } from 'framer-motion';

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center py-16">
      <div className="container mx-auto px-4 text-center max-w-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Sun className="h-16 w-16 mx-auto text-accent mb-6" />
          <h1 className="font-display text-7xl font-medium mb-4">404</h1>
          <p className="font-display text-2xl mb-3">Page Not Found</p>
          <p className="text-muted-foreground text-sm mb-8">
            The page you are looking for has drifted out of focus. Let us guide you back.
          </p>
          <Link to="/" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-full text-sm font-medium hover:bg-accent transition-colors">
            <Home className="h-4 w-4" /> Back to Home
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
