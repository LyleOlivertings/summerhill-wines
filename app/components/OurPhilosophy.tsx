'use client';
import { motion } from 'framer-motion';
import { LeafIcon } from './Icons';

// Animation variants for staggering text
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 20, stiffness: 100 } },
};

export default function OurPhilosophy() {
  return (
    // This dark section breaks up the page flow
    <section className="bg-primary text-light py-24 md:py-32">
      <motion.div 
        className="container mx-auto px-6 max-w-4xl text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div variants={itemVariants} className="flex justify-center mb-6">
          <LeafIcon className="w-12 h-12 text-light/80" />
        </motion.div>
        
        <motion.h2 
          className="text-4xl lg:text-5xl font-bold mb-6"
          variants={itemVariants}
        >
          A New Generation of Tradition
        </motion.h2>
        
        <motion.p 
          className="text-xl lg:text-2xl text-light/90 leading-relaxed"
          variants={itemVariants}
        >
          We honor the legacy of this farm by pouring our energy into 
          modern, sustainable techniques. We respect the terroir, 
          but we aren't afraid to experiment.
        </motion.p>
      </motion.div>
    </section>
  );
}