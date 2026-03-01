import React from 'react';
import { motion } from 'framer-motion';

const HeartSection = () => (
  <section className="h-[100svh] flex flex-col items-center justify-center relative z-10 overflow-hidden px-6">
    {/* Simple CSS rotating rings — no framer-motion for continuous rotation */}
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
      <div className="w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] md:w-[600px] md:h-[600px] rounded-full border border-maria-red/15 border-dashed animate-orbit-slow" />
      <div className="absolute w-[180px] h-[180px] sm:w-[280px] sm:h-[280px] md:w-[400px] md:h-[400px] rounded-full border border-maria-red/10 border-dotted animate-orbit-slow" style={{ animationDirection: 'reverse', animationDuration: '30s' }} />
    </div>

    <motion.div
      className="relative z-10 text-center"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-15%' }}
      transition={{ duration: 0.8 }}
    >
      <div className="mb-6 md:mb-8 relative mx-auto w-24 h-24 sm:w-32 sm:h-32 md:w-44 md:h-44">
        <svg viewBox="0 0 24 24" className="w-full h-full text-maria-glow animate-pulse-glow">
          <path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </div>

      <h2 className="text-2xl sm:text-3xl md:text-5xl font-cinzel text-foreground mb-3 md:mb-4">Every universe has a center.</h2>
      <p className="text-lg sm:text-xl md:text-2xl text-maria-gold/90 font-light tracking-wide">This one has you.</p>
    </motion.div>
  </section>
);

export default HeartSection;
