import React from 'react';
import { motion } from 'framer-motion';

const EternalOrbit = () => (
  <section className="min-h-[100svh] flex flex-col items-center justify-center relative z-10 text-center px-4 sm:px-6 py-20 md:py-32">
    {/* CSS-only rotating rings */}
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-15">
      <div className="w-[200px] h-[200px] sm:w-[350px] sm:h-[350px] md:w-[600px] md:h-[600px] rounded-full border border-maria-red/15 border-dashed animate-orbit-slow" />
      <div className="absolute w-[140px] h-[140px] sm:w-[250px] sm:h-[250px] md:w-[420px] md:h-[420px] rounded-full border border-maria-red/10 border-dotted animate-orbit-slow" style={{ animationDirection: 'reverse', animationDuration: '25s' }} />
    </div>

    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative z-10"
    >
      <h2 className="text-3xl sm:text-4xl md:text-7xl font-cinzel text-foreground mb-6 md:mb-8 leading-tight">
        Some stars fade.<br />
        Some stay.<br />
        <span className="text-maria-glow inline-block mt-2 md:mt-4">
          You stay.
        </span>
      </h2>

      <div className="w-16 md:w-20 h-[1px] bg-gradient-to-r from-transparent via-maria-gold to-transparent mx-auto mt-10 md:mt-16" />
      <p className="mt-6 md:mt-8 text-[10px] md:text-xs text-foreground/25 tracking-[0.2em] md:tracking-[0.3em] uppercase">The Maria Universe</p>
      <p className="mt-1 md:mt-2 text-[10px] md:text-xs text-foreground/10 tracking-widest">∞ Forever in orbit ∞</p>
    </motion.div>
  </section>
);

export default EternalOrbit;
