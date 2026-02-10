"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function StorySection() {
  return (
    <section id="story" className="relative py-32 px-6 sm:px-8 lg:px-12 paper-texture grain-texture bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <Image
                src="/artworks_for_inspiration/alby_initial_design.png"
                alt="Alby - The inspiration behind Aki"
                fill
                className="object-contain"
                quality={90}
              />
              
              {/* Decorative frame */}
              <div className="absolute inset-0 border-2 border-cream/20 rounded" />
            </div>
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="font-display text-4xl md:text-5xl font-normal text-cream">
              The story behind Aki
            </h2>
            
            <div className="space-y-4 text-lg text-cream-muted leading-relaxed font-sans">
              <p>
                Aki was born from a simple idea: what if technology felt less like a dashboard 
                and more like a friend? Inspired by the story of Alby—an astronaut boy traveling 
                through space—we wanted to create something that feels both cosmic and deeply human.
              </p>
              
              <p>
                Like Alby exploring the universe, Aki helps you navigate the vast landscape of 
                your thoughts, memories, and daily life. It&apos;s not about productivity metrics 
                or efficiency charts. It&apos;s about having a companion who listens, remembers, 
                and helps you reflect.
              </p>
              
              <p className="text-cream font-medium">
                Built for people who want technology that feels like art, not analytics.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
