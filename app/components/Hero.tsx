'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDownIcon } from './Icons';

// --- Slide Data Configuration ---
const slides = [
  {
    id: 1,
    image: '/hero_uspcale.png', //
    title: "Summerhill Wines",
    subtitle: "A New Generation of Stellenbosch Tradition.",
    ctaText: "Explore The Estate",
    ctaLink: "/estate"
  },
  {
    id: 2,
    image: '/hero4.jpg', // Reusing your dining image for variety
    title: "Taste the Valley",
    subtitle: "Award-winning vintages paired with breathtaking views.",
    ctaText: "Book a Tasting",
    ctaLink: "/contact"
  },
  {
    id: 3,
    image: '/Summerhill-Wine-Estate-3.jpg', // Reusing your wine bottle image
    title: "Crafted with Passion",
    subtitle: "Small batch wines that honor our unique terroir.",
    ctaText: "View Our Wines",
    ctaLink: "/wines"
  }
];

const AUTO_DELAY = 6000; // 6 seconds per slide

// --- Animation Variants ---
const slideVariants = {
  initial: { scale: 1.1, opacity: 0 },
  animate: { 
    scale: 1, 
    opacity: 1,
    transition: { duration: 1.5, ease: "easeOut" }
  },
  exit: { 
    opacity: 0,
    transition: { duration: 1 }
  }
};

const textVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { duration: 0.8, ease: "easeOut", delay: 0.5 } 
  }
};

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // For future slide directions if needed

  // --- Auto-Play Logic ---
  const nextSlide = useCallback(() => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, AUTO_DELAY);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const currentSlide = slides[index];

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      
      {/* === The Carousel Images === */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.id}
          className="absolute inset-0 z-0"
          variants={slideVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <Image
            src={currentSlide.image}
            alt={currentSlide.title}
            fill
            style={{ objectFit: 'cover' }}
            priority
            className="brightness-[0.65]" // Darkens image for text readability
          />
        </motion.div>
      </AnimatePresence>

      {/* === Text Content Overlay === */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="max-w-4xl"
          >
            <motion.h1 
              variants={textVariants}
              className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight mb-4 drop-shadow-2xl"
            >
              {currentSlide.title}
            </motion.h1>
            
            <motion.p 
              variants={textVariants}
              className="text-lg md:text-2xl text-white/90 font-light mb-10 max-w-2xl mx-auto drop-shadow-lg"
            >
              {currentSlide.subtitle}
            </motion.p>

            <motion.div variants={textVariants}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link 
                  href={currentSlide.ctaLink}
                  className="bg-white text-primary font-bold py-4 px-10 rounded-full text-lg shadow-xl hover:bg-gray-100 transition-colors"
                >
                  {currentSlide.ctaText}
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* === Navigation Controls (Arrows) === */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors hidden md:block backdrop-blur-sm"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
      </button>
      
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors hidden md:block backdrop-blur-sm"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
      </button>

      {/* === Progress Indicators (Bottom) === */}
      <div className="absolute bottom-10 left-0 right-0 z-20 flex flex-col items-center gap-8">
        
        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDownIcon className="w-8 h-8 text-white/70" />
        </motion.div>

        {/* Dots / Progress Bars */}
        <div className="flex gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className="relative h-1.5 rounded-full overflow-hidden transition-all duration-300"
              style={{ 
                width: i === index ? '48px' : '12px',
                backgroundColor: 'rgba(255, 255, 255, 0.3)'
              }}
            >
              {i === index && (
                <motion.div
                  layoutId="progress"
                  className="absolute inset-0 bg-white"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: AUTO_DELAY / 1000, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}