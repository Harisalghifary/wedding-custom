import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useInView } from "./hooks/useInView";

export function PhotoSection() {
  const { ref, inView } = useInView();

  const photos = [
    {
      src: "/IMG_1418.JPG",
      alt: "Couple photo 1",
    },
    {
      src: "/IMG_1419.JPG",
      alt: "Couple photo 2",
    },
    {
      src: "/IMG_1420.JPG",
      alt: "Couple photo 3",
    },
  ];

  return (
    <section className="min-h-screen bg-[#1A1A1A] py-20 px-6">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto"
      >
        <h2
          className="text-center text-white mb-16"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Our Moments
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className={`relative overflow-hidden rounded-lg ${
                index === 0 ? "md:col-span-2 h-96" : "h-64"
              }`}
            >
              <ImageWithFallback
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
