import React, { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

import EntryPortal from '@/components/maria/EntryPortal';
import VoidSection from '@/components/maria/VoidSection';
import CreationSection from '@/components/maria/CreationSection';
import HeartSection from '@/components/maria/HeartSection';

// Lazy load heavy sections
const GalaxyOfMemories = lazy(() => import('@/components/maria/GalaxyOfMemories'));
const SecretChamber = lazy(() => import('@/components/maria/SecretChamber'));
const NebulaPath = lazy(() => import('@/components/maria/NebulaPath'));
const ConstellationMessages = lazy(() => import('@/components/maria/ConstellationMessages'));
const EternalOrbit = lazy(() => import('@/components/maria/EternalOrbit'));
const EasterEggs = lazy(() => import('@/components/maria/EasterEggs'));

const Index = () => {
  const [entered, setEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleEnter = () => {
    setEntered(true);
    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    audioRef.current = new Audio(
      '/bg-music.mp3'
    );
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  return (
    <div className="bg-background text-foreground min-h-[100svh] overflow-x-hidden selection:bg-primary/30 font-montserrat will-change-scroll">

      <AnimatePresence>
        {!entered && <EntryPortal onEnter={handleEnter} />}
      </AnimatePresence>

      {/* Static background — no motion transform, pure CSS */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-maria-dark/20 rounded-full blur-[60px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-maria-red/5 rounded-full blur-[50px]" />
      </div>

      {/* Audio Control */}
      {entered && (
        <button
          onClick={toggleAudio}
          className="fixed top-4 right-4 md:top-8 md:right-8 z-50 p-2.5 md:p-3 rounded-full border border-foreground/10 bg-background/30 transition-colors duration-200 group active:scale-95"
        >
          {isPlaying ? (
            <Volume2 className="w-4 h-4 md:w-5 md:h-5 text-foreground/60 group-hover:text-maria-glow transition-colors" />
          ) : (
            <VolumeX className="w-4 h-4 md:w-5 md:h-5 text-foreground/40 group-hover:text-foreground transition-colors" />
          )}
        </button>
      )}

      {/* Main Journey */}
      {entered && (
        <div className="animate-fade-in">
          <VoidSection />
          <CreationSection />
          <HeartSection />
          <Suspense fallback={null}>
            <GalaxyOfMemories />
            <SecretChamber />
            <NebulaPath />
            <ConstellationMessages />
            <EasterEggs />
            <EternalOrbit />
          </Suspense>

          <footer className="relative z-10 py-12 md:py-16 text-center border-t border-foreground/5">
            <p className="text-foreground/15 text-[10px] md:text-xs tracking-[0.3em] md:tracking-[0.4em] uppercase">The Maria Universe — Infinite & Eternal</p>
            <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-maria-red/20 to-transparent mx-auto mt-3 md:mt-4" />
          </footer>
        </div>
      )}
    </div>
  );
};

export default Index;
