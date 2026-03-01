import React from 'react';
import { motion } from 'framer-motion';

const VoidSection = () => (
  <section className="h-[100svh] flex flex-col items-center justify-center relative z-10 px-6 text-center">
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.3 }}
      className="text-base sm:text-xl md:text-2xl text-foreground/50 font-light tracking-widest uppercase mb-6 md:mb-8"
    >
      Before you… there was just silence.
    </motion.p>

    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 2 }}
      className="text-xl sm:text-2xl md:text-3xl text-maria-gold/80 italic font-cinzel mb-8 md:mb-12"
    >
      Then the universe changed.
    </motion.p>

    <motion.h2
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, delay: 3.5 }}
      className="text-5xl sm:text-7xl md:text-9xl font-bold tracking-[0.15em] md:tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-b from-foreground via-foreground to-muted-foreground"
    >
      MARIA
    </motion.h2>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 5, duration: 1 }}
      className="absolute bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
    >
      <span className="text-[10px] md:text-xs tracking-widest text-foreground/25 uppercase">Scroll to begin</span>
      <div className="w-[1px] h-10 md:h-16 bg-gradient-to-b from-maria-red/40 to-transparent" />
    </motion.div>
  </section>
);

export default VoidSection;
