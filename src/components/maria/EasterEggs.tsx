import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const easterEggMessages = [
  "You found a hidden star! ✨ You're special.",
  "Secret detected: You are loved beyond measure.",
  "Hidden message: The universe conspired to create you.",
  "Easter egg: You are literally stardust.",
];

const EasterEggs = () => {
  const [found, setFound] = useState<number[]>([]);
  const [showMessage, setShowMessage] = useState<string | null>(null);

  const reveal = (idx: number) => {
    if (found.includes(idx)) return;
    setFound([...found, idx]);
    setShowMessage(easterEggMessages[idx]);
    setTimeout(() => setShowMessage(null), 3000);
  };

  return (
    <section className="relative z-10 py-14 md:py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-foreground/15 text-[10px] md:text-xs tracking-widest uppercase mb-8 md:mb-14">
          {found.length} / {easterEggMessages.length} secrets found
        </p>

        <div className="relative h-40 sm:h-52 md:h-64">
          {easterEggMessages.map((_, i) => (
            <button
              key={i}
              onClick={() => reveal(i)}
              className={`absolute w-5 h-5 md:w-4 md:h-4 rounded-full transition-colors duration-200 ${
                found.includes(i)
                  ? 'bg-maria-glow shadow-[0_0_8px_rgba(255,26,26,0.6)]'
                  : 'bg-foreground/8 hover:bg-foreground/20 active:bg-foreground/30'
              }`}
              style={{
                left: `${15 + i * 20}%`,
                top: `${25 + (i % 2) * 35}%`,
              }}
            />
          ))}
        </div>

        <AnimatePresence>
          {showMessage && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-background/40 border border-foreground/5 p-4 md:p-5 rounded-sm max-w-md mx-auto border-l-2 border-l-maria-gold/30"
            >
              <p className="text-maria-gold/70 font-light italic text-xs md:text-sm">{showMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default EasterEggs;
