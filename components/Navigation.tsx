"use client";

import { motion } from "framer-motion";

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 border-b border-cream/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-display text-2xl font-bold tracking-tight text-cream"
          >
            Aki
          </motion.div>
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-6 font-sans text-sm"
          >
            <a href="#features" className="text-cream-muted hover:text-cream transition-colors">
              Features
            </a>
            <a href="#story" className="text-cream-muted hover:text-cream transition-colors">
              Story
            </a>
            <a href="#waitlist" className="px-4 py-2 border border-cream/50 text-cream rounded-lg hover:bg-cream hover:text-black hover:border-cream transition-all duration-300 ease-in-out">
              Join Waitlist
            </a>
          </motion.nav>
        </div>
      </div>
    </nav>
  );
}
