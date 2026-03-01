import React from 'react';
import { motion } from 'framer-motion';

const CreationSection = () => (
  <section className="min-h-[100svh] flex flex-col items-center justify-center relative z-10 py-16 md:py-20 px-6">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto text-center relative z-10"
    >
      <h2 className="text-2xl sm:text-3xl md:text-5xl font-light mb-10 md:mb-16 leading-relaxed">
        Some people don't just exist... <br />
        <span className="text-maria-glow font-cinzel italic">They create gravity.</span>
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-16">
        {['Strong', 'Elegant', 'Rare', 'Unforgettable'].map((word, index) => (
          <motion.div
            key={word}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="text-lg sm:text-xl md:text-2xl font-light tracking-widest cursor-default text-foreground/70 hover:text-maria-glow transition-colors duration-200"
          >
            {word}
          </motion.div>
        ))}
      </div>
    </motion.div>
  </section>
);

export default CreationSection;
