'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import Image from 'next/image';
import { EstateImage } from '@/types'; // Import our new Type

// Helper hook for clean parallax
function useParallax(value: MotionValue<number>, distance: number) {
  return useTransform(value, [0, 1], [-distance, distance]);
}

// The individual image column component
function ImageColumn({ images, y }: { images: EstateImage[], y: MotionValue<number> }) {
  return (
    <motion.div className="flex flex-col gap-6" style={{ y }}>
      {images.map((image) => (
        <div key={image._id} className="w-full h-96 relative rounded-lg overflow-hidden shadow-lg">
          <Image
            src={image.imageUrl}
            alt={image.title}
            fill
            style={{ objectFit: 'cover' }}
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      ))}
    </motion.div>
  );
}

// The main showcase component
export default function ParallaxImageScroll({ images }: { images: EstateImage[] }) {
  const containerRef = useRef(null);
  
  // Track scroll progress of the container
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  // Create different parallax "speeds"
  const y1 = useParallax(scrollYProgress, 100); // Fast
  const y2 = useParallax(scrollYProgress, 200); // Medium
  const y3 = useParallax(scrollYProgress, 150); // Slow

  // Split images into three columns
  const column1 = images.filter((_, i) => i % 3 === 0);
  const column2 = images.filter((_, i) => i % 3 === 1);
  const column3 = images.filter((_, i) => i % 3 === 2);

  return (
    <section 
      ref={containerRef} 
      className="py-24 bg-secondary"
    >
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ImageColumn images={column1} y={y1} />
        <ImageColumn images={column2} y={y2} />
        <ImageColumn images={column3} y={y3} />
      </div>
    </section>
  );
}