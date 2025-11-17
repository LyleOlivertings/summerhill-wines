'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDownIcon } from './Icons';

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.3, // Start after the image reveal
      staggerChildren: 0.15, // Animate each text element
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', damping: 20, stiffness: 100 },
  },
};

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  // --- 3D Parallax "Wow" Twist ---
  // We track the mouse position
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // 1. We'll use this to fade out the content on scroll
  const contentOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  // 2. And this to create a subtle parallax for the text
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  // 3. This is the 3D mouse tilt
  const x = useSpring(0, { stiffness: 150, damping: 20 });
  const y = useSpring(0, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(y, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(x, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!heroRef.current) return;
    
    // Get mouse position relative to the center of the element
    const rect = heroRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Normalize mouse position from -0.5 to 0.5
    const mouseX = (e.clientX - rect.left - width / 2) / width;
    const mouseY = (e.clientY - rect.top - height / 2) / height;
    
    // Update motion values
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    // Reset to center
    x.set(0);
    y.set(0);
  };

  return (
    // The 'perspective' class is CRITICAL for the 3D effect
    <div 
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-screen overflow-hidden [perspective:1000px]"
    >
      {/* === The 3D Tilting Background Image === */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{
          rotateX,
          rotateY,
          scale: 1.1, // Scale up to hide edges when tilting
        }}
      >
        {/* Cinematic "Ken Burns" zoom for mobile / fallback */}
        <div className="absolute inset-0 animate-[kenburns_40s_ease-in-out_infinite_alternate]">
          <Image
            src="/Summerhill-Wine-Estate-2-2048x1024.jpg" // [cite: lyleolivertings/summerhill-estate-website/LyleOlivertings-summerhill-estate-website-01a7de14d8f422bfc8dbe35f3845837e27041099/public/Summerhill-Wine-Estate-2-2048x1024.jpg]
            alt="The Summerhill Wines estate vineyards"
            fill
            style={{ objectFit: 'cover' }}
            priority
            quality={90}
          />
        </div>
      </motion.div>
      
      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/50 via-primary/30 to-transparent" />

      {/* === The Animated Content === */}
      <motion.div 
        className="relative z-20 flex h-full flex-col items-center justify-center text-center text-white p-4"
        style={{ opacity: contentOpacity, y: contentY }} // Fade out on scroll
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 
          className="text-6xl md:text-8xl font-bold tracking-tight"
          style={{ textShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
          variants={itemVariants}
        >
          Summerhill Wines
        </motion.h1>
        
        <motion.p
          className="text-2xl md:text-3xl mt-4 font-light text-light/90"
          style={{ textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}
          variants={itemVariants}
        >
          A New Generation of Stellenbosch Tradition.
        </motion.p>
        
        <motion.div 
          className="mt-10 flex flex-col sm:flex-row gap-4"
          variants={itemVariants}
        >
          {/* Main "Wow" Button */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              href="/estate"
              className="inline-block bg-light text-primary font-semibold 
                         py-3 px-8 rounded-full text-lg shadow-2xl
                         hover:bg-gray-200 transition-colors duration-300"
            >
              Explore The Estate
            </Link>
          </motion.div>
          
          {/* Secondary "Ghost" Button */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              href="/wines"
              className="inline-block bg-transparent border-2 border-light text-light font-semibold 
                         py-3 px-8 rounded-full text-lg
                         hover:bg-light/10 transition-colors duration-300"
            >
              Our Wines
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
      
      {/* Animated Scroll Down Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
        style={{ opacity: contentOpacity }} // Fades out on scroll
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }} // Bounces
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDownIcon className="w-8 h-8 text-white" />
        </motion.div>
      </motion.div>
    </div>
  );
}