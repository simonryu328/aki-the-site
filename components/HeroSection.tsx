"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import TypingTitle from "./TypingTitle";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden paper-texture grain-texture bg-transparent">
      <div className="max-w-screen-2xl mx-auto px-6 sm:px-8 lg:px-12 pt-40 sm:pt-32 pb-4 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-4">
              <TypingTitle />
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-lg md:text-xl text-cream-muted max-w-xl leading-relaxed font-sans"
              >
                Aki is a place to land when you need someone to talk to. Not a therapist, not an assistant—just present.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a href="#waitlist" className="px-8 py-4 border-2 border-cream text-cream rounded-lg font-sans text-sm hover:bg-cream hover:text-black transition-all duration-300 ease-in-out text-center">
                Join Waitlist
              </a>
              <a href="#features" className="px-8 py-4 border border-cream/50 text-cream-muted rounded-lg font-sans text-sm hover:border-cream hover:text-cream transition-all duration-300 ease-in-out text-center">
                Learn More
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="lg:col-span-7 relative -mt-16 lg:-mt-24 -ml-8 lg:-ml-16"
          >
            <div className="relative w-full aspect-[3/4]">
              <Image
                src="/artworks_for_inspiration/spacewarp_extend.svg"
                alt="Spaceship in warp travel - Aki's journey through space"
                fill
                className="object-contain"
                priority
                sizes="(max-width: 1024px) 100vw, 60rem"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
