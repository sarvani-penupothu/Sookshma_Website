import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, ChevronDown, Cpu } from 'lucide-react';
import { ParticleBackground } from './ParticleBackground';
import { VideoModal } from './VideoModal';
import tentHero from '@/assets/tent-hero.png';
import demoVideo from '@/assets/sookshma-demo.mp4';

export const HeroSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const scrollToEdge = () => {
    const element = document.querySelector('#edge-technology');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-background">
      {/* Particle Background */}
      <ParticleBackground />

      {/* Dark Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-background to-primary/20 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none" />

      {/* Content */}
      <div className="container-narrow mx-auto px-6 md:px-12 pt-24 pb-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-8 items-center min-h-[80vh]">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block mb-4"
            >
              <span className="px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium border border-accent/30 flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                Edge-Powered Innovation
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight mb-4"
            >
              Portable Cold-Storage{' '}
              <span className="text-gradient">Powered by Edge Intelligence.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-base md:text-lg text-muted-foreground leading-relaxed mb-6 max-w-xl mx-auto lg:mx-0"
            >
              A customizable insulated tent combined with on-device Edge Technology 
              that helps farmers protect the freshness and value of their harvest — 
              right where it is grown.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6"
            >
              <motion.button
                onClick={() => setIsVideoOpen(true)}
                className="btn-primary flex items-center justify-center gap-3 group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-8 h-8 rounded-full bg-accent-foreground/20 flex items-center justify-center group-hover:bg-accent-foreground/30 transition-colors">
                  <Play className="w-4 h-4 text-accent-foreground ml-0.5" fill="currentColor" />
                </div>
                Watch Demo
              </motion.button>

              <motion.button
                onClick={scrollToEdge}
                className="btn-secondary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Explore Technology
              </motion.button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="text-sm text-muted-foreground"
            >
              From idea to prototype — engineered for real field conditions.
            </motion.p>
          </motion.div>

          {/* Right Content - Tent Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative flex items-center justify-center"
          >
            {/* Neon Glow Effect */}
            <div className="absolute inset-0 bg-gradient-radial from-accent/20 via-accent/5 to-transparent blur-3xl" />
            
            {/* Floating Tent */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10"
            >
              <motion.img
                src={tentHero}
                alt="Sookshma Portable Cold Storage Tent with Edge Technology"
                className="w-full max-w-md mx-auto drop-shadow-2xl"
                style={{ filter: 'drop-shadow(0 0 40px hsl(82 77% 55% / 0.3))' }}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              />
              
              {/* Neon Accents */}
              <motion.div
                className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-accent/20 blur-xl"
                animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div
                className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-secondary/30 blur-xl"
                animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2"
        >
          <motion.button
            onClick={() => {
              const element = document.querySelector('#problem');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ChevronDown className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>

      {/* Video Modal */}
      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        title="Sookshma Product Demo"
        videoSrc={demoVideo}
      />
    </section>
  );
};