import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useInView } from "./hooks/useInView";

export function PhotoSectionBefore() {
  const { ref, inView } = useInView();

  return (
    <section className="bg-[#F7F6F5] flex items-center">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto w-full"
      >
        {/* Single large hero photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="relative overflow-hidden shadow-2xl"
        >
          <div className="relative w-full h-[500px]">
            <ImageWithFallback
              src="/IMG_1411.JPG"
              alt="Couple photo"
              className="w-full h-full object-cover"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

            {/* Decorative frame corners */}
            <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-white/50" />
            <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-white/50" />
            <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-white/50" />
            <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-white/50" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
