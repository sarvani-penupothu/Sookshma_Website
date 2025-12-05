import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Linkedin } from 'lucide-react';

const founders = [
  {
    name: 'Sai Sarvani Penupothu',
    role: 'Co-Founder & CEO',
    quote: 'Sookshma is our commitment to protecting a farmer\'s hard work from the moment it\'s harvested.',
    initials: 'SP',
    linkedin: 'https://www.linkedin.com/in/sarvanipenupothu/',
  },
  {
    name: 'Vivek Reddy Palsani',
    role: 'Co-Founder & CTO',
    quote: 'Through Sookshma, we aim to bring dignity, stability, and time back into a farmer\'s hands.',
    initials: 'VP',
    linkedin: 'https://www.linkedin.com/in/vivekreddypalsani/',
  },
];

export const FoundersSection = () => {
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
            The Team
          </motion.span>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground">
            Who We Are
          </h2>
        </motion.div>

        {/* Founder Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {founders.map((founder, index) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
              className="group"
            >
              <div className="glass-card rounded-2xl p-6 h-full transition-all duration-500 hover:shadow-glow hover:-translate-y-2 neon-border text-center">
                {/* Avatar */}
                <motion.div
                  className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-accent/30 to-secondary/30 flex items-center justify-center shadow-lg group-hover:shadow-glow transition-shadow duration-500 border border-accent/20"
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="text-xl font-serif font-bold text-foreground">
                    {founder.initials}
                  </span>
                </motion.div>

                {/* Info */}
                <h3 className="text-lg font-serif font-bold text-foreground mb-1">
                  {founder.name}
                </h3>
                
                <p className="text-sm font-medium text-accent mb-3">
                  {founder.role}
                </p>

                {/* Quote */}
                <p className="text-muted-foreground text-sm italic leading-relaxed mb-4">
                  "{founder.quote}"
                </p>

                {/* LinkedIn */}
                <motion.a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex p-3 rounded-full bg-muted hover:bg-accent/20 hover:text-accent transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Linkedin className="w-5 h-5" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};