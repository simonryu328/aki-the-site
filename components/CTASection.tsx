"use client";

import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="relative py-32 px-6 sm:px-8 lg:px-12 paper-texture grain-texture bg-transparent">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <h2 className="font-display text-4xl md:text-5xl font-normal text-cream">
            Ready to meet Aki?
          </h2>
          
          <p className="text-lg text-cream-muted max-w-2xl mx-auto font-sans">
            We&apos;re currently in private beta. Join the waitlist to be among the first 
            to experience Aki when it launches.
          </p>

          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-6 py-4 bg-black border border-cream/30 rounded text-cream placeholder-cream-muted focus:outline-none focus:border-cream font-sans"
            />
            <button
              type="submit"
              className="px-8 py-4 border-2 border-cream text-cream rounded font-sans text-sm hover:bg-cream hover:text-black transition-colors"
            >
              Join Waitlist
            </button>
          </form>

          <p className="text-sm text-cream-muted/80 font-sans">
            No spam. Just updates on Aki&apos;s journey.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
