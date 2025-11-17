'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export default function FeaturedWine() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 20%']
  });
  
  // Parallax for the image
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);
  
  // Stagger-fade in the text column
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [50, 0]);

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-24 items-center">
        
        {/* === Text Column (Staggered In) === */}
        {/* We put the text on the left this time */}
        <motion.div 
          className="text-left md:order-last" // 'md:order-last' moves it to the right on desktop
          style={{ opacity: textOpacity, y: textY }}
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Our Flagship</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-base mb-6">
            The Estate Merlot
          </h2>
          <p className="text-lg text-muted leading-relaxed mb-8">
            Available only at the estate, our limited-run Merlot is a true
            expression of the Summerhill terroir. Rich, complex, and 
            crafted with a modern touch.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              href="/wines"
              className="inline-block bg-primary text-white font-semibold py-3 px-8 rounded-full 
                         shadow-lg hover:bg-primary-dark transition-colors duration-300"
            >
              Discover Our Wine
            </Link>
          </motion.div>
        </motion.div>
        
        {/* === Image Column (Parallax) === */}
        <div className="relative h-[500px] md:h-[70vh] rounded-lg overflow-hidden shadow-2xl">
          <motion.div
            className="absolute inset-0"
            style={{ y: imageParallaxY }}
          >
            <Image
              src="/Merlot-scaled.jpg" // Your Merlot image
              alt="Summerhill Estate Merlot bottle"
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}