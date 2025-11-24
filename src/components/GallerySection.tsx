import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useInView } from "./hooks/useInView";

export function GallerySection() {
  const { ref, inView } = useInView();

  const galleryImages = [
    {
      src: "/IMG_1412.JPG",
      alt: "Gallery image 1",
    },
    {
      src: "/IMG_1413.JPG",
      alt: "Gallery image 2",
    },
    {
      src: "/IMG_1414.JPG",
      alt: "Gallery image 3",
    },
    {
      src: "/IMG_1415.JPG",
      alt: "Gallery image 4",
    },
    {
      src: "/IMG_1416.JPG",
      alt: "Gallery image 5",
    },
    {
      src: "/IMG_1417.JPG",
      alt: "Gallery image 6",
    },
  ];

  return (
    <section className=" bg-[#1A1A1A] py-20 px-6">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto"
      >
        <h2
          className="text-center text-white mb-4"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Gallery
        </h2>

        <p
          className="text-center text-white/70 mb-16"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Capturing our beautiful moments together
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative overflow-hidden rounded-lg aspect-square group cursor-pointer"
            >
              <ImageWithFallback
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
