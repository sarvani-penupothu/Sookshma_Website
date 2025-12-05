import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { TrendingDown, Heart, MapPin, DollarSign } from 'lucide-react';

const impacts = [
  {
    icon: TrendingDown,
    title: 'Reduce Post-Harvest Losses',
    description: 'Help farmers retain more of their harvest value.',
  },
  {
    icon: Heart,
    title: 'Preserve Crop Quality',
    description: 'Maintain freshness and nutritional value longer.',
  },
  {
    icon: MapPin,
    title: 'On-Field Cooling',
    description: 'Reliable storage right where the harvest happens.',
  },
  {
    icon: DollarSign,
    title: 'Better Price Realization',
    description: 'More flexibility for optimal market timing.',
  },
];

export const ImpactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="impact" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-primary/10 to-background" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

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
            Our Vision
          </motion.span>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">
            Impact We Aim to <span className="text-gradient">Create</span>
          </h2>
        </motion.div>

        {/* Impact Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {impacts.map((impact, index) => (
            <motion.div
              key={impact.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="group"
            >
              <div className="h-full glass-card rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2 neon-border">
                <motion.div
                  className="w-12 h-12 mb-4 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 group-hover:shadow-glow transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                >
                  <impact.icon className="w-6 h-6 text-accent" />
                </motion.div>
                
                <h3 className="text-base font-serif font-bold text-foreground mb-2">
                  {impact.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {impact.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};