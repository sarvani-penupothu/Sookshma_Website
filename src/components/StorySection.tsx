import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Quote } from 'lucide-react';

export const StorySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="story" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/5 to-background" />
      <div className="absolute top-20 left-10 w-32 h-32 bg-accent/5 rounded-full blur-2xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-secondary/5 rounded-full blur-2xl" />

      <div className="container-narrow mx-auto relative z-10">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4 border border-secondary/20"
            >
              Our Journey
            </motion.span>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground">
              Why We Created <span className="text-gradient">Sookshma</span>
            </h2>
          </motion.div>

          {/* Story Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="glass-card rounded-2xl p-8 md:p-10 neon-border">
              {/* Quote Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 0.5, type: 'spring' }}
                className="absolute -top-5 left-8 w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center shadow-glow"
              >
                <Quote className="w-5 h-5 text-accent" />
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.6 }}
                className="text-base md:text-lg text-foreground leading-relaxed"
              >
                Growing up near farmlands, we watched farmers lose the value of their harvest 
                simply because they couldn't protect it in time. The losses felt unfair and 
                <span className="font-semibold text-accent"> deeply personal</span>.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={isInView ? { opacity: 1, width: '100%' } : {}}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent my-6"
              />

              <motion.p
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1 }}
                className="text-base md:text-lg text-foreground leading-relaxed"
              >
                <span className="font-serif font-bold text-gradient">Sookshma</span> began as an attempt 
                to change that — to give farmers control, protection, and dignity through accessible technology.
              </motion.p>

              {/* Decorative Line */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="mt-6 h-1 w-20 bg-gradient-to-r from-accent via-secondary to-accent rounded-full"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};