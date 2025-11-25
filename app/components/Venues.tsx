'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const venues = [
  {
    id: 'tasting',
    title: 'The Tasting Room',
    description: 'Sample our award-winning vintages in an intimate setting overlooking the valley.',
    image: '/Summerhill-Wine-Estate-3-1-1024x576.jpg', //
    link: '/experiences',
    colSpan: 'md:col-span-2',
  },
  {
    id: 'cellar',
    title: 'Cellar Tours',
    description: 'Journey underground to see where the magic happens.',
    image: '/Merlot-scaled.jpg', //
    link: '/experiences',
    colSpan: 'md:col-span-1',
  },
  {
    id: 'dining',
    title: 'Al Fresco Dining',
    description: 'Seasonal platters paired perfectly with our wines.',
    image: '/Summerhill-Wine-Estate-2-2048x1024.jpg', //
    link: '/restaurant',
    colSpan: 'md:col-span-3',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 20 }
  },
};

export default function Venues() {
  return (
    <section className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            className="text-sm font-bold text-primary tracking-widest uppercase"
          >
            Experience Summerhill
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            className="text-4xl md:text-5xl font-bold text-base mt-3 mb-6"
          >
            Venues & Activities
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            className="text-xl text-muted"
          >
            More than just wine. Immerse yourself in the full estate experience.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {venues.map((venue) => (
            <motion.div 
              key={venue.id} 
              variants={cardVariants}
              className={`group relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-lg cursor-pointer ${venue.colSpan}`}
            >
              <Link href={venue.link} className="block h-full w-full">
                {/* Background Image with Zoom Effect */}
                <div className="absolute inset-0">
                  <Image
                    src={venue.image}
                    alt={venue.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 p-8 w-full transform transition-transform duration-300 translate-y-4 group-hover:translate-y-0">
                  <h3 className="text-2xl font-bold text-white mb-2">{venue.title}</h3>
                  <p className="text-white/90 text-lg opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    {venue.description}
                  </p>
                  <div className="mt-4 inline-flex items-center text-sm font-semibold text-white uppercase tracking-wider opacity-0 transition-opacity duration-300 delay-100 group-hover:opacity-100">
                    Explore 
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}