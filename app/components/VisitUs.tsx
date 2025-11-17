'use client'; 

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ClockIcon } from './Icons';
import Image from 'next/image';

// --- "Live Open" Logic ---
// We are in Cape Town, so we can use local time
const now = new Date();
const currentHour = now.getHours(); // 0-23
// Open 11:00 (11) to 18:00 (6 PM)
const isOpen = currentHour >= 11 && currentHour < 18;
// --- End Logic ---

export default function VisitUs() {
  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <motion.h2 
          className="text-4xl font-bold text-primary mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          Come Visit Us
        </motion.h2>
        
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          
          {/* === Left Column: Hours & Status === */}
          <motion.div 
            className="bg-white p-8 rounded-lg shadow-xl flex flex-col justify-between"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.1 }}
          >
            <div>
              <ClockIcon className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-3xl font-bold text-base mb-3">
                Opening Hours
              </h3>
              <p className="text-2xl text-muted">
                Mon – Sun: 11h00 — 18h00
              </p>
            </div>
            
            {/* The "Live" Badge */}
            <div className="mt-8">
              {isOpen ? (
                <div className="flex items-center">
                  <motion.div 
                    className="w-4 h-4 bg-green-500 rounded-full"
                    animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <span className="ml-3 text-lg font-semibold text-primary">
                    We're Open Now
                  </span>
                </div>
              ) : (
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-red-500 rounded-full" />
                  <span className="ml-3 text-lg font-semibold text-muted">
                    We're Currently Closed
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          {/* === Right Column: Map Card === */}
          <motion.div 
            className="relative w-full h-80 md:h-full min-h-[350px] rounded-lg shadow-xl overflow-hidden"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.2 }}
          >
            <Image
              src="/Summerhill-Wine-Estate-3-1-1024x576.jpg" // Using your dining image
              alt="Map placeholder for Summerhill Estate"
              fill
              style={{ objectFit: 'cover' }}
              className="brightness-50"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center p-6">
              <h3 className="text-2xl font-bold text-white mb-4">
                Find Us in Stellenbosch
              </h3>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link 
                  href="https://maps.google.com/?cid=12633197030496212347"
                  target="_blank" // Opens Google Maps in a new tab
                  rel="noopener noreferrer"
                  className="inline-block bg-light text-primary font-semibold py-3 px-8 rounded-full 
                             shadow-lg hover:bg-gray-200 transition-colors duration-300"
                >
                  Open in Google Maps
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}