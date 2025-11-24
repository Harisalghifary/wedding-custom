import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Mail } from "lucide-react";

interface InvitationCoverProps {
  onOpen: () => void;
}

export function InvitationCover({ onOpen }: InvitationCoverProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [guestName, setGuestName] = useState("");

  // Get name from URL query parameter
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const name = params.get("to") || "";
    setGuestName(name);
  }, []);

  const handleOpen = () => {
    setIsOpen(true);
    setTimeout(() => {
      onOpen();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {!isOpen ? (
        <motion.section
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="min-h-screen relative flex items-center justify-center overflow-hidden"
        >
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <ImageWithFallback
              src="/IMG_1410.JPG"
              alt="Couple walking"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="relative z-10 text-center px-6 max-w-md"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-white/90 mb-4 italic"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              You're invited to witness the moment where our shared blueprint
              begins to take shape.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-[#E59AB8] mb-8"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              From Sketch to Structure — It's Time to Say 'I Do'
            </motion.p>

            {/* Animated Line */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={isOpen ? { scaleY: 1 } : { scaleY: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="w-[2px] h-48 bg-white/50 mx-auto mb-8 origin-top"
            />

            {/* Names with animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={
                isOpen
                  ? { opacity: 1, scale: 1, y: -20 }
                  : { opacity: 1, scale: 1 }
              }
              transition={{ delay: isOpen ? 0.3 : 1, duration: 0.8 }}
              className="mb-12"
            >
              <motion.h1
                className="text-white"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Suci & Seki
              </motion.h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="space-y-3 mb-12"
            >
              <p
                className="text-white"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Akad & Resepsi
              </p>
              <p
                className="text-white/90"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                14 February 2026 | 15:30 – 21:30
              </p>
            </motion.div>

            {/* Guest name display */}
            {guestName && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3 }}
                className="text-white/90 mb-4"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Dear {guestName}
              </motion.p>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
              className="flex justify-center"
            >
              <Button
                onClick={handleOpen}
                className="bg-[#495644] hover:bg-[#495644]/90 text-white px-8 py-6 rounded-full flex items-center gap-2"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                <Mail className="w-5 h-5" />
                Buka Undangan
              </Button>
            </motion.div>
          </motion.div>
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}
