import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Leaf, Thermometer, Clock, Building2 } from 'lucide-react';

const problems = [
  {
    icon: Leaf,
    title: 'Rapid Post-Harvest Spoilage',
    description: 'Fresh produce deteriorates within hours without proper cooling.',
  },
  {
    icon: Thermometer,
    title: 'Temperature Damage',
    description: 'Heat exposure degrades quality and nutritional value rapidly.',
  },
  {
    icon: Clock,
    title: 'Market Delays',
    description: 'Timing mismatches force farmers into distress sales.',
  },
  {
    icon: Building2,
    title: 'No Affordable Cold Storage',
    description: 'Small farmers lack access to refrigeration facilities.',
  },
];

export const ProblemSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="problem" className="section-padding relative" ref={ref}>
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      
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
          className="inline-block px-4 py-2 rounded-full bg-foreground/10 text-foreground text-sm font-medium mb-4 border border-foreground/20"
        >
          The Challenge
        </motion.span>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">
            The Challenge Farmers Face
          </h2>
          
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Without access to immediate cooling, farmers lose quality and value within hours 
            of harvesting. Heat, delays, and long transport chains force them into distress 
            sales — reducing income and increasing waste.
          </p>
        </motion.div>

        {/* Problem Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="glass-card-hover rounded-2xl p-6 text-center group"
            >
              <motion.div
                className="w-14 h-14 mx-auto mb-4 rounded-xl bg-foreground/10 flex items-center justify-center group-hover:bg-foreground/15 group-hover:shadow-lg transition-all duration-300"
                whileHover={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.4 }}
              >
                <problem.icon className="w-7 h-7 text-foreground" />
              </motion.div>
              
              <h3 className="text-base font-serif font-bold text-foreground mb-2">
                {problem.title}
              </h3>
              
              <p className="text-muted-foreground text-sm leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
