import React from "react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useInView } from "./hooks/useInView";

export function PhotoSectionAfter() {
  const { ref, inView } = useInView();

  const photo = {
    src: "/IMG_1422.GIF",
    alt: "Couple photo",
  };

  return (
    <section className="min-h-1 bg-[#1A1A1A] pt-20 pb-10 px-6 flex items-center">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto w-full"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-lg h-96 max-w-2xl mx-auto"
        >
          <ImageWithFallback
            src={photo.src}
            alt={photo.alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          {/* Decorative corner accents */}
          <div className="absolute top-3 left-3 w-8 h-8 border-t border-l border-white/40" />
          <div className="absolute bottom-3 right-3 w-8 h-8 border-b border-r border-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
