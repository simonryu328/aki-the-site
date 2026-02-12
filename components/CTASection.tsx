"use client";

import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section id="waitlist" className="relative py-32 px-6 sm:px-8 lg:px-12 paper-texture grain-texture bg-transparent">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream">
            Ready to meet Aki?
          </h2>
          
          <p className="text-lg text-cream-muted max-w-2xl mx-auto font-sans">
            We&apos;re currently in private beta. Join the waitlist to be among the first 
            to experience Aki when it launches.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <a
              href="https://tally.so/r/9qDMWV"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full px-8 py-4 border-2 border-cream text-cream rounded-lg font-sans text-sm hover:bg-cream hover:text-black transition-all duration-300 ease-in-out text-center"
            >
              Join Waitlist
            </a>
          </div>

          <p className="text-sm text-cream-muted/80 font-sans">
            No spam. Just updates on Aki&apos;s journey.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
