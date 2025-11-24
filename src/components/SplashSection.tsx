import { motion } from "motion/react";
import { Heart } from "lucide-react";

export function SplashSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#F7F6F5] px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="w-full max-w-4xl flex flex-col items-center p-2"
      >
        {/* Two Column Layout with Center Divider */}
        <div className="w-full flex items-center justify-center mb-16 px-2">
          {/* Left Column - Right Aligned */}
          <div className="px-2 align-right">
            <div className="flex-1 flex flex-col justify-center items-end">
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="font-serif text-[#2C2C2C] text-4xl md:text-5xl text-right"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Seki
              </motion.h1>
              <p className="text-2xl md:text-3xl font-serif text-[#2C2C2C] text-right mt-1">
                Prashdika
              </p>
            </div>
          </div>
          <div className="px-2">
            {/* Center Divider Line */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 0.2, duration: 1.5, ease: "easeInOut" }}
              className="h-64 md:h-80 w-[2px] bg-[#495644] origin-top flex-shrink-0 mx-6 md:mx-8 px-1 mr-4"
            />
          </div>

          {/* Right Column - Left Aligned */}
          <div className="px-2">
            <div className="flex-1 flex flex-col justify-center items-start pl-8 md:pl-16">
              <motion.h1
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="font-serif text-[#2C2C2C] text-4xl md:text-5xl text-left"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Suci
              </motion.h1>
              <p className="text-2xl md:text-3xl font-serif text-[#2C2C2C] text-left mt-1">
                Kayla
              </p>
            </div>
          </div>
        </div>

        {/* Couple Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mb-8"
        >
          <img
            src="/Wedding-couple-line-art-icon-Graphics-73095301-1.png"
            alt="Wedding couple illustration"
            className="mx-auto w-64 h-auto"
          />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-center"
        >
          <Heart className="w-6 h-6 mx-auto mb-3 text-[#E59AB8] fill-[#E59AB8]" />
          <p
            className="text-[#2C2C2C] text-lg"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            We're getting married!
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
