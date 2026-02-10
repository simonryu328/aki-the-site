"use client";

import { motion } from "framer-motion";
import IconPlaceholder from "./IconPlaceholder";

const features = [
  {
    title: "Always Listening",
    description: "Aki quietly observes your day, catching the moments that matter without interrupting your flow.",
    icon: "👂",
  },
  {
    title: "Context-Aware Memory",
    description: "Remembers not just what you said, but when, why, and how it connects to your bigger picture.",
    icon: "🧠",
  },
  {
    title: "Gentle Nudges",
    description: "Helps you reflect and act at the right moments, like a thoughtful friend who knows when to speak up.",
    icon: "✨",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-32 px-6 sm:px-8 lg:px-12 paper-texture grain-texture bg-transparent">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-4xl md:text-5xl font-normal text-cream mb-4">
            What makes Aki different
          </h2>
          <p className="text-lg text-cream-muted max-w-2xl mx-auto font-sans">
            Built for humans who want technology that feels like a companion, not a tool.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative p-8 bg-black border border-cream/20 rounded hover:border-cream/40 transition-colors group"
            >
              <div className="mb-6 flex items-center gap-4">
                <IconPlaceholder size="medium" />
                <div className="text-3xl">{feature.icon}</div>
              </div>
              
              <h3 className="font-display text-xl font-normal text-cream mb-3">
                {feature.title}
              </h3>
              <p className="text-cream-muted leading-relaxed font-sans">
                {feature.description}
              </p>
              
              {/* Decorative corner icon */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <IconPlaceholder size="small" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
