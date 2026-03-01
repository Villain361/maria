import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const constellations = [
  {
    name: "Orion's Heart",
    points: [
      { x: 30, y: 20 }, { x: 50, y: 10 }, { x: 70, y: 20 },
      { x: 65, y: 45 }, { x: 50, y: 60 }, { x: 35, y: 45 },
    ],
    message: "In Orion's chest, there beats a light that was named after you.",
  },
  {
    name: 'The Crown',
    points: [
      { x: 20, y: 40 }, { x: 35, y: 15 }, { x: 50, y: 25 },
      { x: 65, y: 15 }, { x: 80, y: 40 },
    ],
    message: 'Every queen needs a crown. The stars made yours from fire.',
  },
  {
    name: 'The Bridge',
    points: [
      { x: 15, y: 50 }, { x: 30, y: 30 }, { x: 50, y: 25 },
      { x: 70, y: 30 }, { x: 85, y: 50 },
    ],
    message: 'Between two worlds, a bridge of light — and you are the reason it exists.',
  },
];

const ConstellationMessages = () => {
  const [revealed, setRevealed] = useState<number | null>(null);

  return (
    <section className="min-h-[80svh] relative z-10 py-16 md:py-32 px-4 sm:px-6">
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl md:text-6xl font-cinzel text-center mb-4 md:mb-6 text-foreground"
      >
        Constellation Messages
      </motion.h2>
      <p className="text-center text-foreground/30 tracking-widest uppercase text-xs md:text-sm mb-10 md:mb-20">
        Tap a constellation to reveal its secret
      </p>

      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-10">
        {constellations.map((c, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <button
              onClick={() => setRevealed(revealed === idx ? null : idx)}
              className="w-full aspect-square relative bg-background/40 border border-foreground/5 rounded-sm p-4 hover:border-maria-red/25 transition-colors duration-200 group cursor-pointer active:scale-[0.98]"
            >
              <svg viewBox="0 0 100 70" className="w-full h-full">
                {c.points.slice(0, -1).map((p, i) => (
                  <line
                    key={`line-${i}`}
                    x1={p.x} y1={p.y}
                    x2={c.points[i + 1].x} y2={c.points[i + 1].y}
                    stroke="rgba(255,26,26,0.2)"
                    strokeWidth="0.5"
                  />
                ))}
                {c.points.map((p, i) => (
                  <circle
                    key={`star-${i}`}
                    cx={p.x} cy={p.y} r="2"
                    fill="#ff1a1a"
                    opacity="0.8"
                  />
                ))}
              </svg>
              <p className="absolute bottom-3 md:bottom-4 left-0 right-0 text-center text-foreground/35 text-xs md:text-sm font-cinzel group-hover:text-maria-gold transition-colors duration-200">
                {c.name}
              </p>
            </button>

            <AnimatePresence>
              {revealed === idx && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-3 overflow-hidden w-full"
                >
                  <div className="bg-background/40 border border-foreground/5 p-4 md:p-5 rounded-sm border-l-2 border-l-maria-glow">
                    <p className="text-foreground/65 font-light italic text-xs md:text-sm leading-relaxed">{c.message}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ConstellationMessages;
