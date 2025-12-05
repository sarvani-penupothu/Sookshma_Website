import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Layers, ArrowRight } from 'lucide-react';
import insulationDiagram from '@/assets/engineered-insulation.svg';

const layers = [
  {
    name: 'Reflective Outer Layer',
    material: 'Aluminum foil laminate',
    description: 'Metalized skin that bounces radiant heat away and seals the surface.',
    color: 'from-slate-200 to-slate-300',
  },
  {
    name: 'Thermal Foam Core',
    material: 'High-density PU foam',
    description: 'Thick insulation block that slows conductive heat transfer and holds cool air.',
    color: 'from-amber-200 to-amber-300',
  },
  {
    name: 'Vapor Barrier',
    material: 'Moisture control membrane',
    description: 'Light, semi-transparent layer that blocks condensation and preserves the foam.',
    color: 'from-sky-100 to-sky-200',
  },
];

export const HowItWorksSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="how-it-works" className="section-padding relative" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/10 via-background to-background" />
      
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
            The Technology
          </motion.span>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">
            Engineered for <span className="text-gradient">Insulation</span>
          </h2>
          
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A three-layer insulated structure that maintains a cooler, controlled environment. 
            Internal temperature band of approximately 8–12°C supports short-term freshness preservation.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Layered Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 via-transparent to-accent/10 blur-3xl pointer-events-none" />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="relative max-w-2xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-foreground/10 bg-white"
            >
              <img
                src={insulationDiagram}
                alt="Exploded view of the engineered insulation panel with three layers"
                className="w-full h-auto"
              />
            </motion.div>
          </motion.div>

          {/* Layer Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-4"
          >
            {layers.map((layer, index) => (
              <motion.div
                key={layer.name}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.15 }}
                className="glass-card rounded-xl p-4 hover:shadow-glow transition-all duration-300 neon-border"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${layer.color} flex items-center justify-center flex-shrink-0`}>
                    <Layers className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-foreground text-sm mb-1">
                      {layer.name}
                    </h3>
                    <p className="text-xs font-medium text-accent mb-1">
                      {layer.material}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      {layer.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Temperature Comparison */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1 }}
              className="glass-card rounded-xl p-4 bg-gradient-to-r from-foreground/10 via-card to-accent/10 neon-border"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="text-center flex-1">
                  <p className="text-2xl font-serif font-bold text-foreground">35°C+</p>
                  <p className="text-xs text-muted-foreground">Outside</p>
                </div>
                <ArrowRight className="w-6 h-6 text-accent" />
                <div className="text-center flex-1">
                  <p className="text-2xl font-serif font-bold text-accent">8-12°C</p>
                  <p className="text-xs text-muted-foreground">Inside</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
