import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { Play, Film } from 'lucide-react';
import { VideoModal } from './VideoModal';
import vivekVideo from '@/assets/sookshma-vivek.mp4';

export const DemoSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section id="demo" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/10 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-radial from-accent/10 via-transparent to-transparent blur-3xl pointer-events-none" />

      <div className="container-narrow mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4 border border-accent/20"
          >
            <Film className="w-4 h-4 inline-block mr-2" />
            See It in Action
          </motion.span>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">
            Product <span className="text-gradient">Demo</span>
          </h2>
          
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">
            A glimpse into how Sookshma aims to protect harvests in the field.
          </p>
        </motion.div>

        {/* Video Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-3xl mx-auto"
        >
          <div 
            onClick={() => setIsVideoOpen(true)}
            className="relative aspect-video rounded-2xl overflow-hidden cursor-pointer group neon-border"
          >
            {/* Video Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-card to-primary">
              {/* Circuit Pattern */}
              <div className="absolute inset-0 circuit-pattern opacity-20" />
            </div>

            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />

            {/* Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="relative"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Pulsing Ring */}
                <motion.div
                  className="absolute inset-0 rounded-full bg-accent/30"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                
                {/* Button */}
                <div className="relative w-20 h-20 rounded-full bg-accent/20 backdrop-blur-xl flex items-center justify-center border border-accent/50 group-hover:bg-accent/30 group-hover:shadow-glow transition-all duration-300">
                  <Play className="w-8 h-8 text-accent ml-1" fill="currentColor" />
                </div>
              </motion.div>
            </div>

            {/* Corner Decorations */}
            <div className="absolute top-4 left-4 w-16 h-16 border-l border-t border-accent/30 rounded-tl-xl" />
            <div className="absolute bottom-4 right-4 w-16 h-16 border-r border-b border-accent/30 rounded-br-xl" />

            {/* Text Overlay */}
            <div className="absolute bottom-6 left-6 text-left">
              <h3 className="text-lg font-serif font-bold text-foreground mb-1">Sookshma Demo</h3>
              <p className="text-sm text-muted-foreground">Click to watch</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Video Modal */}
      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        title="Sookshma Product Demo"
        videoSrc={vivekVideo}
      />
    </section>
  );
};