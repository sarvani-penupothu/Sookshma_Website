import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const produce = [
  'Spinach', 'Coriander', 'Lettuce', 'Fenugreek', 'Tomatoes', 'Beans',
  'Capsicum', 'Okra', 'Brinjals', 'Cucumbers', 'Mangoes', 'Grapes',
  'Bananas', 'Papayas', 'Oranges', 'Apples', 'Green Chilies', 'Carrots',
  'Radishes', 'Cabbage', 'Cauliflower'
];

export const ProduceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section-padding relative" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/10 to-background" />
      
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
            Made for Freshness
          </motion.span>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">
            Designed for <span className="text-gradient">Perishable Produce</span>
          </h2>
          
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Fruits and vegetables naturally deteriorate faster under heat. By creating a cooler, 
            protected environment, Sookshma slows down this deterioration and helps preserve 
            freshness for additional days — giving farmers flexibility before selling.
          </p>
        </motion.div>

        {/* Produce Grid */}
        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {produce.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ 
                duration: 0.3, 
                delay: 0.3 + index * 0.03,
                type: 'spring',
                stiffness: 200
              }}
              whileHover={{ 
                scale: 1.08, 
                y: -3,
                transition: { duration: 0.2 }
              }}
              className="px-4 py-2 rounded-full bg-card/60 border border-border hover:border-accent/50 hover:bg-accent/10 hover:shadow-glow cursor-default transition-all duration-300"
            >
              <span className="font-medium text-foreground text-sm">{item}</span>
            </motion.div>
          ))}
        </div>

        {/* Decorative Elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.5 } : {}}
          transition={{ delay: 1 }}
          className="mt-12 flex justify-center gap-6"
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-accent"
              animate={{ 
                y: [0, -8, 0],
                opacity: [0.3, 0.8, 0.3]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                delay: i * 0.2 
              }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};