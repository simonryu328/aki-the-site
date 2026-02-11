"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const TOP_ARTWORKS = [
  { src: "/artworks_for_inspiration/ufo.svg", alt: "UFO", width: 140, className: "top-24 left-[8%] w-16 sm:w-24 md:w-[140px]" },
  { src: "/artworks_for_inspiration/saturn.svg", alt: "Saturn", width: 128, className: "top-32 right-[12%] w-14 sm:w-20 md:w-[128px]" },
  { src: "/artworks_for_inspiration/meteor.svg", alt: "Meteor", width: 116, className: "top-20 right-[5%] w-12 sm:w-20 md:w-[116px]" },
];

const BOTTOM_ARTWORKS = [
  { src: "/artworks_for_inspiration/alient_friend.svg", alt: "Alien friend", width: 150, className: "bottom-32 left-[10%] w-16 sm:w-24 md:w-[150px]" },
  { src: "/artworks_for_inspiration/alby_the_cat.svg", alt: "Alby the cat", width: 138, className: "bottom-24 right-[8%] w-16 sm:w-24 md:w-[138px]" },
];

function FloatWrap({
  children,
  className,
  delay = 0,
  duration = 2,
  scrollY,
}: {
  children: React.ReactNode;
  className: string;
  delay?: number;
  duration?: number;
  scrollY: MotionValue<number>;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      style={{ y: scrollY }}
      className={className}
    >
      <motion.div
        animate={{ y: [0, -32, 0], rotate: [0, 14, 0] }}
        transition={{ duration, repeat: Infinity, ease: "easeInOut", delay: delay + 0.2 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function FloatWrapBottom({
  children,
  className,
  delay = 0,
  duration = 2.2,
  scrollY,
}: {
  children: React.ReactNode;
  className: string;
  delay?: number;
  duration?: number;
  scrollY: MotionValue<number>;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      style={{ y: scrollY }}
      className={className}
    >
      <motion.div
        animate={{ y: [0, 28, 0], rotate: [0, -12, 0] }}
        transition={{ duration, repeat: Infinity, ease: "easeInOut", delay: delay + 0.1 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function FloatingArtworkTop() {
  const { scrollYProgress } = useScroll();
  const scrollY = useTransform(scrollYProgress, [0, 0.5, 1], [0, 60, 120]);

  return (
    <div className="fixed inset-0 pointer-events-none z-20" aria-hidden>
      {TOP_ARTWORKS.map((item, i) => (
        <FloatWrap
          key={item.alt}
          className={`absolute ${item.className}`}
          delay={0.2 + i * 0.1}
          duration={2 + i * 0.2}
          scrollY={scrollY}
        >
          <Image
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.width}
            className="opacity-90 object-contain w-full h-auto"
          />
        </FloatWrap>
      ))}
    </div>
  );
}

export function FloatingArtworkBottom() {
  const { scrollYProgress } = useScroll();
  const scrollY = useTransform(scrollYProgress, [0, 0.5, 1], [0, -80, -160]);

  return (
    <div className="fixed inset-0 pointer-events-none z-20" aria-hidden>
      {BOTTOM_ARTWORKS.map((item, i) => (
        <FloatWrapBottom
          key={item.alt}
          className={`absolute ${item.className}`}
          delay={0.3 + i * 0.1}
          duration={2.2 + i * 0.3}
          scrollY={scrollY}
        >
          <Image
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.width}
            className="opacity-90 object-contain w-full h-auto"
          />
        </FloatWrapBottom>
      ))}
    </div>
  );
}
