import React from 'react';
import { motion } from 'framer-motion';

const NebulaPath = () => (
  <section className="relative z-10 py-20 md:py-40 px-4 sm:px-6 overflow-hidden">
    {/* Static nebula — no animated layers */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-0 left-0 w-[60%] h-[60%] bg-gradient-to-br from-maria-dark/30 via-maria-red/8 to-transparent rounded-full blur-[60px]" />
      <div className="absolute bottom-0 right-0 w-[50%] h-[50%] bg-gradient-to-tl from-maria-red/10 via-maria-dark/15 to-transparent rounded-full blur-[60px]" />
    </div>

    <div className="max-w-3xl mx-auto relative z-10 space-y-14 md:space-y-28">
      {[
        { text: 'Through the red nebula clouds...', sub: 'Where light bends around your gravity.' },
        { text: 'Past the dying stars...', sub: 'That still glow because you told them to.' },
        { text: 'Into the deepest void...', sub: 'Where only your voice echoes.' },
      ].map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-cinzel text-foreground/90 mb-2 md:mb-3">{item.text}</h3>
          <p className="text-base md:text-lg text-maria-gold/55 font-light italic">{item.sub}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default NebulaPath;
