import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Ruler, Thermometer, Package } from 'lucide-react';

const features = [
  {
    icon: Ruler,
    title: 'Customizable Size',
    description: 'Adapts to different storage needs — from small batches to larger quantities.',
  },
  {
    icon: Thermometer,
    title: 'Cooler Internal Band',
    description: 'Maintains approximately 8–12°C, helping preserve freshness.',
  },
  {
    icon: Package,
    title: 'Lightweight & Easy',
    description: 'Portable design allows setup right where farmers need it.',
  },
];

export const SolutionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="solution" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-muted/10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-radial from-accent/5 to-transparent blur-3xl pointer-events-none" />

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
            className="inline-block px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4 border border-secondary/20"
          >
            Our Solution
          </motion.span>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">
            A Portable Cold-Storage <span className="text-gradient">Tent for the Field</span>
          </h2>
          
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Sookshma is a customizable, insulated tent designed to maintain a cooler internal 
            environment and protect perishable produce immediately after harvest.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
              className="group relative"
            >
              <div className="glass-card rounded-2xl p-6 h-full transition-all duration-500 hover:shadow-glow hover:-translate-y-2 neon-border">
                {/* Glow Effect on Hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/0 to-secondary/0 group-hover:from-accent/5 group-hover:to-secondary/5 transition-all duration-500" />
                
                <div className="relative z-10">
                  <motion.div
                    className="w-14 h-14 mb-4 rounded-xl bg-gradient-to-br from-accent/20 to-secondary/20 flex items-center justify-center shadow-lg group-hover:shadow-glow transition-shadow duration-500"
                    whileHover={{ scale: 1.1 }}
                  >
                    <feature.icon className="w-7 h-7 text-accent" />
                  </motion.div>
                  
                  <h3 className="text-lg font-serif font-bold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};