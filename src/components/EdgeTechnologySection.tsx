import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Thermometer, Cpu, Zap, Bell, Shield } from 'lucide-react';

const features = [
  {
    icon: Thermometer,
    title: 'Real-time Temperature Monitoring',
    description: 'Continuous tracking of internal conditions to ensure optimal storage.',
  },
  {
    icon: Cpu,
    title: 'On-device Processing',
    description: 'No internet required — all intelligence runs locally on the edge node.',
  },
  {
    icon: Zap,
    title: 'Low Power Consumption',
    description: 'Designed for rural areas with limited or inconsistent power supply.',
  },
  {
    icon: Bell,
    title: 'Simple LED + Phone Alerts',
    description: 'Instant notifications when conditions need attention.',
  },
  {
    icon: Shield,
    title: 'Rugged & Field-Ready',
    description: 'Built to withstand harsh agricultural environments.',
  },
];

export const EdgeTechnologySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="edge-technology" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Circuit Pattern Background */}
      <div className="absolute inset-0 circuit-pattern opacity-30" />
      
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-accent/10 via-transparent to-transparent" />

      <div className="container-narrow mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4 border border-accent/20"
          >
            Edge Intelligence
          </motion.span>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">
            Edge-Enabled Storage <span className="text-gradient">Intelligence</span>
          </h2>
          
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            The Sookshma Smart Edge Node brings real-time intelligence directly to the farm. 
            It monitors internal temperature, humidity, and environmental conditions on-device — 
            with no dependency on internet or cloud connectivity. Built for rural reliability.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Edge Device Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              {/* Outer Glow Ring */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-accent/30"
                animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.2, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              
              {/* Middle Ring */}
              <motion.div
                className="absolute inset-4 rounded-full border border-accent/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                {/* Data Points */}
                {[0, 90, 180, 270].map((rotation) => (
                  <motion.div
                    key={rotation}
                    className="absolute w-2 h-2 bg-accent rounded-full"
                    style={{
                      top: '50%',
                      left: '50%',
                      transform: `rotate(${rotation}deg) translateY(-100%) translateX(-50%)`,
                    }}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, delay: rotation / 360 }}
                  />
                ))}
              </motion.div>

              {/* Inner Circle - Device */}
              <motion.div
                className="absolute inset-12 rounded-2xl bg-card border border-accent/30 flex items-center justify-center shadow-neon"
                animate={{ boxShadow: ['0 0 30px hsl(82 77% 55% / 0.2)', '0 0 50px hsl(82 77% 55% / 0.4)', '0 0 30px hsl(82 77% 55% / 0.2)'] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="text-center">
                  <Cpu className="w-12 h-12 text-accent mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">Edge Node</p>
                  <motion.p 
                    className="text-2xl font-bold text-accent mt-1"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    10°C
                  </motion.p>
                </div>
              </motion.div>

              {/* Pulse Lines */}
              {[45, 135, 225, 315].map((angle, i) => (
                <motion.div
                  key={angle}
                  className="absolute top-1/2 left-1/2 h-px bg-gradient-to-r from-accent/50 to-transparent"
                  style={{
                    width: '120px',
                    transform: `rotate(${angle}deg)`,
                    transformOrigin: 'left center',
                  }}
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={isInView ? { scaleX: 1, opacity: [0, 1, 0] } : {}}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                />
              ))}
            </div>
          </motion.div>

          {/* Feature Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-4"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="group"
              >
                <div className="flex items-start gap-4 p-4 rounded-xl bg-card/40 border border-border hover:border-accent/30 hover:bg-card/60 transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 group-hover:shadow-glow transition-all duration-300">
                    <feature.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1 text-sm">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};