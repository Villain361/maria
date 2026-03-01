import React from 'react';
import { motion } from 'framer-motion';

interface EntryPortalProps {
  onEnter: () => void;
}

const EntryPortal: React.FC<EntryPortalProps> = ({ onEnter }) => {
  return (
    <motion.div
      className="fixed inset-0 z-[90] bg-background flex flex-col items-center justify-center px-6"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      {/* Simple static nebula — no animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[60%] h-[60%] bg-maria-dark/30 rounded-full blur-[60px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[50%] h-[50%] bg-maria-red/8 rounded-full blur-[50px]" />
      </div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="text-sm sm:text-base md:text-xl text-foreground/40 tracking-[0.2em] md:tracking-[0.3em] uppercase font-montserrat mb-4 md:mb-6 relative z-10 text-center"
      >
        Welcome to the Maria Universe
      </motion.p>

      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1 }}
        className="text-5xl sm:text-7xl md:text-[10rem] font-cinzel font-bold tracking-[0.1em] md:tracking-[0.15em] text-transparent bg-clip-text bg-gradient-to-b from-maria-glow via-maria-red to-maria-dark relative z-10"
      >
        MARIA
      </motion.h1>

      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 2 }}
        className="text-3xl md:text-5xl mt-2 relative z-10"
      >
        ❤️
      </motion.span>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 0.8 }}
        whileTap={{ scale: 0.97 }}
        onClick={onEnter}
        className="mt-10 md:mt-16 px-8 md:px-14 py-4 md:py-5 border border-maria-red/30 bg-background/50 text-foreground uppercase tracking-[0.15em] md:tracking-[0.25em] font-montserrat text-xs md:text-sm hover:border-maria-glow hover:bg-maria-red/10 transition-colors duration-300 relative z-10 active:bg-maria-red/20"
      >
        Enter the Universe
      </motion.button>

      {/* Static stars — CSS only, no JS animation */}
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-foreground/30 rounded-full animate-twinkle"
          style={{
            left: `${10 + (i * 37) % 80}%`,
            top: `${5 + (i * 23) % 90}%`,
            animationDelay: `${i * 0.5}s`,
          }}
        />
      ))}
    </motion.div>
  );
};

export default EntryPortal;
