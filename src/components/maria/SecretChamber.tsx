import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const secrets = [
  "You don't know this… But your presence changes energy.",
  "The universe whispered your name before you were born.",
  "You are the reason the stars learned how to glow.",
  "In every timeline, in every reality — I find you.",
];

const SecretChamber = () => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [currentSecret, setCurrentSecret] = useState(0);

  const nextSecret = () => {
    setCurrentSecret((prev) => (prev + 1) % secrets.length);
  };

  return (
    <section className="min-h-[100svh] flex items-center justify-center relative z-10 px-4 sm:px-6 bg-gradient-to-b from-background via-maria-dark/8 to-background">
      <div className="text-center w-full max-w-3xl">
        <AnimatePresence mode="wait">
          {!isRevealed ? (
            <motion.div key="button" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <p className="text-foreground/30 text-xs md:text-sm tracking-widest uppercase mb-6 md:mb-8">
                Something is hidden here...
              </p>
              <button
                onClick={() => setIsRevealed(true)}
                className="px-8 md:px-14 py-4 md:py-6 bg-background/40 border border-maria-red/30 text-foreground uppercase tracking-[0.15em] md:tracking-[0.2em] text-xs md:text-sm transition-colors duration-200 hover:border-maria-glow hover:bg-maria-red/10 active:bg-maria-red/20 active:scale-[0.98]"
              >
                Enter the Inner Orbit
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="secrets"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              {/* Simple portal ring — CSS only rotation */}
              <div className="w-32 h-32 sm:w-44 sm:h-44 md:w-56 md:h-56 mx-auto mb-8 md:mb-10 rounded-full border-2 border-maria-glow/25 flex items-center justify-center relative">
                <div className="absolute inset-0 rounded-full border border-dashed border-maria-red/15 animate-orbit-slow" />
                <svg viewBox="0 0 24 24" className="w-10 h-10 md:w-14 md:h-14 text-maria-glow">
                  <path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSecret}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="bg-background/40 border border-foreground/5 p-6 md:p-10 rounded-sm border-l-4 border-l-maria-glow"
                >
                  <p className="text-xl sm:text-2xl md:text-3xl font-light leading-relaxed text-foreground/80 italic font-cinzel">
                    "{secrets[currentSecret]}"
                  </p>
                  <div className="h-[1px] bg-gradient-to-r from-transparent via-maria-red/30 to-transparent mt-6 md:mt-8" />
                </motion.div>
              </AnimatePresence>

              <button
                onClick={nextSecret}
                className="mt-6 md:mt-8 px-6 md:px-8 py-3 text-foreground/40 text-xs md:text-sm uppercase tracking-widest hover:text-maria-glow transition-colors duration-200 border border-foreground/10 hover:border-maria-red/30 active:bg-maria-red/10"
              >
                Next Secret →
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default SecretChamber;
