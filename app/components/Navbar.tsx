'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { MenuIcon, CloseIcon } from './Icons';

const navLinks = [
  { href: "/about", label: "Our Story" },
  { href: "/estate", label: "The Estate" },
  { href: "/wines", label: "Wines" },
  { href: "/restaurant", label: "Dining" },
  { href: "/experiences", label: "Experiences" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  
  // --- Scroll Animation Logic ---
  const { scrollY } = useScroll();
  
  // Transform values based on scroll position (0px to 100px)
  // Width goes from 100% to 80% (or fixed px on large screens)
  const width = useTransform(scrollY, [0, 50], ["100%", "90%"]);
  // Top goes from 0px to 20px (floating effect)
  const top = useTransform(scrollY, [0, 50], ["0px", "20px"]);
  // Border radius goes from 0px to 50px (pill shape)
  const borderRadius = useTransform(scrollY, [0, 50], ["0px", "50px"]);
  // Background opacity increases
  const backgroundColor = useTransform(
    scrollY, 
    [0, 50], 
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.9)"]
  );
  // Box shadow appears
  const boxShadow = useTransform(
    scrollY,
    [0, 50],
    ["0px 0px 0px rgba(0,0,0,0)", "0px 10px 30px -10px rgba(0,0,0,0.1)"]
  );
  // Text color changes from white (on hero) to primary (on pill)
  const textColor = useTransform(
    scrollY,
    [0, 50],
    ["#FFFFFF", "#3D482F"] // White to Primary Green
  );
  // Padding for the "pill" feel
  const paddingX = useTransform(scrollY, [0, 50], ["1rem", "2rem"]);

  // We also need a state to switch the logo/button colors explicitly for mobile menu handling
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setIsScrolled(latest > 20);
    });
  }, [scrollY]);

  return (
    <>
      <div className="fixed top-0 w-full z-50 flex justify-center pointer-events-none">
        {/* The Animated Container */}
        <motion.nav
          style={{
            width,
            top,
            borderRadius,
            backgroundColor,
            boxShadow,
            paddingLeft: paddingX,
            paddingRight: paddingX,
            backdropFilter: "blur(12px)",
          }}
          className="pointer-events-auto h-16 md:h-20 flex items-center justify-between max-w-7xl transition-all ease-out duration-500"
        >
          {/* === Logo === */}
          <Link href="/" onClick={() => setIsOpen(false)} className="z-50">
            <motion.span 
              style={{ color: isOpen ? "#3D482F" : textColor }}
              className="text-xl md:text-2xl font-bold tracking-tight"
            >
              Summerhill
            </motion.span>
          </Link>

          {/* === Desktop Links (The "Magic Pill") === */}
          <div className="hidden md:flex items-center gap-1 bg-transparent"
               onMouseLeave={() => setHoveredLink(null)}>
            
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="relative px-4 py-2">
                <motion.span
                  style={{ color: textColor }}
                  className="relative z-10 text-sm font-medium transition-colors duration-200"
                  onMouseEnter={() => setHoveredLink(link.label)}
                >
                  {link.label}
                </motion.span>

                {/* The Hover Background */}
                {hoveredLink === link.label && (
                  <motion.div
                    layoutId="navbar-hover"
                    className="absolute inset-0 bg-black/5 rounded-full z-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* === CTA & Mobile Toggle === */}
          <div className="flex items-center gap-4">
            {/* CTA Button (Desktop) */}
            <motion.div 
              className="hidden md:block"
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                href="/contact"
                className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-semibold shadow-lg hover:bg-primary-dark transition-colors"
              >
                Book Tasting
              </Link>
            </motion.div>

            {/* Mobile Toggle */}
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 z-50 focus:outline-none"
              style={{ color: isOpen ? "#3D482F" : textColor }}
              whileTap={{ scale: 0.9 }}
            >
              {isOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </motion.button>
          </div>
        </motion.nav>
      </div>

      {/* === Mobile Menu Overlay === */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ 
              opacity: 1, 
              y: 0,
              transition: { type: "spring", stiffness: 200, damping: 30 }
            }}
            exit={{ 
              opacity: 0, 
              y: "-100%",
              transition: { duration: 0.3 }
            }}
            className="fixed inset-0 z-40 bg-[#F3E9DC] flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0, 
                    transition: { delay: 0.1 + (i * 0.1) } // Stagger effect
                  }}
                  exit={{ opacity: 0, y: 10 }}
                >
                  <Link 
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-3xl font-serif text-primary hover:text-primary-dark transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1, transition: { delay: 0.4 } }}
                className="mt-8"
              >
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="bg-primary text-white px-8 py-3 rounded-full text-lg font-semibold shadow-xl"
                >
                  Book a Tasting
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}