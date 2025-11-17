'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { InstagramIcon, FacebookIcon } from './Icons'; 

// --- Animation Variants ---
const footerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1, y: 0,
    transition: { type: 'spring', stiffness: 80, damping: 20, delay: 0.2, staggerChildren: 0.2 },
  },
};
const columnVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

// --- TS Helper Type ---
type FooterLinkProps = {
  href: string;
  children: React.ReactNode;
};

export default function Footer() {
  return (
    <motion.footer
      className="bg-primary text-light pt-20 pb-8"
      variants={footerVariants}
      initial="hidden"
      whileInView="visible" 
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <motion.div variants={columnVariants}>
            <h3 className="text-2xl font-bold text-white mb-4">Summerhill Wines</h3>
            <p className="text-light/80 leading-relaxed">
              A boutique wine farm in the heart of Stellenbosch, built on a 
              profound respect for the terroir.
            </p>
          </motion.div>

          <motion.div variants={columnVariants}>
            <h4 className="text-xl font-semibold text-white mb-4">Explore</h4>
            <ul className="space-y-3">
              <li><FooterLink href="/about">Our Story</FooterLink></li>
              <li><FooterLink href="/estate">The Estate</FooterLink></li>
              <li><FooterLink href="/wines">Our Wines</FooterLink></li>
              <li><FooterLink href="/restaurant">Restaurant</FooterLink></li>
            </ul>
          </motion.div>

          <motion.div variants={columnVariants}>
            <h4 className="text-xl font-semibold text-white mb-4">Visit Us</h4>
            <p className="text-light/80 leading-relaxed">Stellenbosch, South Africa</p> 
            <p className="text-light/80 mt-2">Mon – Sun: 11h00 — 18h00</p> 
            <p className="mt-4">
              <FooterLink href="tel:+27828074828">+27 (0) 82 807 4828</FooterLink>
            </p>
            <p>
              <FooterLink href="mailto:lammerssq3@gmail.com">lammerssq3@gmail.com</FooterLink>
            </p>
          </motion.div>

          <motion.div variants={columnVariants}>
            <h4 className="text-xl font-semibold text-white mb-4">Stay Connected</h4>
            <p className="text-light/80 mb-4"> 
              Join our newsletter for exclusive updates, new vintages, and events.
            </p>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full px-4 py-3 rounded-l-md text-base 
                             bg-secondary border-secondary focus:outline-none 
                             focus:ring-2 focus:ring-gray-300" 
                />
                <button
                  type="submit"
                  className="bg-secondary text-primary font-bold py-3 px-5 
                             rounded-r-md hover:bg-gray-200 
                             transition-colors"
                >
                  &rarr;
                </button>
              </div>
            </form>
          </motion.div>
        </div>

        <motion.div 
          className="border-t border-light/30 pt-8 flex flex-col md:flex-row 
                     justify-between items-center text-center" 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p className="text-light/60 text-sm mb-4 md:mb-0"> 
            &copy; {new Date().getFullYear()} Summerhill Wines. All Rights Reserved.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-light/60 hover:text-white transition-colors"> 
              <InstagramIcon className="w-6 h-6" />
            </a>
            <a href="#" className="text-light/60 hover:text-white transition-colors"> 
              <FacebookIcon className="w-6 h-6" />
            </a>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
}

function FooterLink({ href, children }: FooterLinkProps) {
  return (
    <Link href={href} 
      className="text-light/80 hover:text-white hover:underline
                 transition-colors duration-300"
    >
      {children}
    </Link>
  );
}