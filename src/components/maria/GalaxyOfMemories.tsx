import React from 'react';
import { motion } from 'framer-motion';

const memories = [
  { title: 'The First Light', text: 'The moment you appeared, the darkness learned what it was missing.' },
  { title: 'Cosmic Whisper', text: 'Some connections transcend space and time. Ours is one of them.' },
  { title: 'Nebula Dreams', text: "In every dream, there's a red glow that reminds me of your warmth." },
  { title: 'Stellar Bond', text: 'Two stars that orbit each other — never too close, never too far.' },
  { title: 'Infinite Echo', text: "Your laughter echoes through galaxies I haven't even discovered yet." },
  { title: 'Gravity Well', text: "You don't try to pull people in. They just... fall toward you." },
  { title: 'Supernova Heart', text: 'Your kindness burns brighter than any supernova in the cosmos.' },
  { title: 'Dark Matter', text: "The invisible force that holds everything together — that's you." },
  { title: 'Quantum Entangled', text: 'No matter the distance, we are always connected at the deepest level.' },
  { title: 'Red Horizon', text: 'Every ending with you feels like a new beginning painted in crimson.' },
  { title: 'Astral Thread', text: 'A single thread of light connects your soul to every star that shines.' },
  { title: 'Celestial Grace', text: 'You move through life the way comets move through the sky — breathtaking.' },
];

const GalaxyOfMemories = () => (
  <section className="relative z-10 py-20 md:py-32 px-4 sm:px-6">
    <div className="absolute inset-0 bg-gradient-to-b from-background via-maria-dark/8 to-background pointer-events-none" />

    <motion.h2
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-3xl sm:text-4xl md:text-6xl font-cinzel text-center mb-4 md:mb-6 text-foreground relative z-10"
    >
      Galaxy of Memories
    </motion.h2>
    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="text-center text-foreground/30 tracking-widest uppercase text-xs md:text-sm mb-12 md:mb-20 relative z-10"
    >
      Each card holds a fragment of your universe
    </motion.p>

    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 relative z-10">
      {memories.map((mem, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20px' }}
          transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
          className="bg-background/40 border border-foreground/5 p-5 md:p-7 rounded-sm border-l-2 border-l-maria-red/30 hover:border-l-maria-glow transition-colors duration-200 group cursor-default"
        >
          <h3 className="text-maria-gold/70 font-cinzel text-base md:text-lg mb-2 group-hover:text-maria-gold transition-colors duration-200">
            {mem.title}
          </h3>
          <p className="text-foreground/55 font-light leading-relaxed text-sm group-hover:text-foreground/75 transition-colors duration-200">
            {mem.text}
          </p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default GalaxyOfMemories;
