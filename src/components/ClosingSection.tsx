import { motion } from "motion/react";
import { Heart } from "lucide-react";
import { useInView } from "./hooks/useInView";

export function ClosingSection() {
  const { ref, inView } = useInView();

  return (
    <section className="min-h-1 bg-[#F7F6F5] px-6 mt-20">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="w-full mx-auto text-center"
      >
        {/* Decorative Hearts */}
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          className="mb-8"
        ></motion.div>

        {/* Thank You Message */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-[#2C2C2C] mb-6"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Thank You
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          className="text-[#2C2C2C]/80 mb-12 max-w-lg mx-auto"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Let's celebrate love, laughter, and the start of our new chapter
          together.
        </motion.p>

        {/* Decorative Line Art */}
        <motion.svg
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : {}}
          transition={{ delay: 0.9, duration: 1.5 }}
          width="200"
          height="100"
          viewBox="0 0 200 100"
          fill="none"
          className="mx-auto mb-12"
        >
          <motion.path
            d="M 20 50 Q 60 20 100 50 T 180 50"
            stroke="#495644"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="20" cy="50" r="4" fill="#E59AB8" />
          <circle cx="100" cy="50" r="4" fill="#495644" />
          <circle cx="180" cy="50" r="4" fill="#E59AB8" />
        </motion.svg>

        {/* Couple Names */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.1 }}
          className="mb-16"
        >
          <p
            className="text-[#2C2C2C]"
            style={{
              fontFamily: "Playfair Display, serif",
              fontSize: "1.5rem",
            }}
          >
            Suci & Seki
          </p>
        </motion.div>
      </motion.div>
      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 1.3 }}
        className="py-4 border-t border-[#2C2C2C]/10"
      >
        <p
          className="text-[#2C2C2C]/60 text-center"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "0.875rem" }}
        >
          Made with{" "}
          <Heart className="w-2 h-2 inline text-[#E59AB8] fill-[#E59AB8]" /> by
          Harikita Studio
        </p>
      </motion.div>
    </section>
  );
}
