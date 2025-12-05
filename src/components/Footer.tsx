import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal border-t border-border py-10 relative overflow-hidden">
      {/* Circuit Pattern */}
      <div className="absolute inset-0 circuit-pattern opacity-10" />

      <div className="container-narrow mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="font-serif text-xl font-bold text-accent mb-1">Sookshma</h3>
            <p className="text-muted-foreground text-sm">
              Portable Cold-Storage for Every Farmer
            </p>
          </div>

          {/* Domain */}
          <div className="text-center">
            <a 
              href="https://sookshma.co.in" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-accent hover:text-accent/80 font-medium transition-colors text-sm"
            >
              sookshma.co.in
            </a>
          </div>

          {/* Back to Top */}
          <motion.button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted hover:bg-accent/20 hover:text-accent transition-colors duration-300 text-sm"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Divider */}
        <div className="h-px bg-border my-6" />

        {/* Copyright */}
        <div className="text-center text-muted-foreground text-sm">
          <p>© {new Date().getFullYear()} Sookshma — Portable Cold-Storage for Every Farmer</p>
        </div>
      </div>
    </footer>
  );
};