'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

// Animation variants for the text
const textVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { type: 'spring', damping: 20, stiffness: 100 } 
  },
};

export default function AboutLegacy() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Track scroll progress of this section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 20%'] 
  });
  
  // Create a parallax effect for the image
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);
  
  // Stagger-fade in the text column
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [50, 0]);     

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-24 items-center">
        
        {/* === Image Column (Parallax) === */}
        <div className="relative h-[400px] md:h-[600px] rounded-lg overflow-hidden shadow-2xl">
          <motion.div
            className="absolute inset-0"
            style={{ y: imageParallaxY }}
          >
            <Image
              src="/Summerhill-Wine-Estate-3-1-1024x576.jpg" // Using your real image
              alt="A beautiful view of the Summerhill Estate vineyards"
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </div>

        {/* === Text Column (Staggered In) === */}
        <motion.div 
          className="text-left"
          style={{ opacity: textOpacity, y: textY }}
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Our Story</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-base mb-6">
            A Legacy of Passion
          </h2>
          <p className="text-lg text-muted leading-relaxed mb-8">
            Founded on a deep respect for the land, Summerhill has always been
            a place where tradition and terroir meet. We carry that legacy
            forward, honoring the work that came before us while forging a
            new path.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              href="/about"
              className="inline-block bg-primary text-white font-semibold py-3 px-8 rounded-full 
                         shadow-lg hover:bg-primary-dark transition-colors duration-300"
            >
              Read Our Story
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}