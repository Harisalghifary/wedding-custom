import React from "react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useInView } from "./hooks/useInView";

export function BrideGroomSection() {
  return (
    <section className="min-h-screen bg-[#1A1A1A] py-20 px-4">
      <div className="px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center text-white mb-16"
          style={{ fontFamily: "Playfair Display, serif", fontSize: "1.5rem" }}
        >
          The Bride and Groom
        </motion.h2>

        <div className="max-w-4xl mx-auto space-y-20">
          {/* Groom */}
          <ProfileCard
            name="Seky Prasdhika Pebransha, S.H."
            title="The Groom"
            parents={
              <>
                The second son of
                <br />
                Mr. Suhenda
                <br />
                and
                <br />
                Mrs. Esih Sukaesih
              </>
            }
            imageSrc="/IMG_1408.JPG"
            side="left"
            accentColor="#495644"
          />

          {/* Bride */}
          <ProfileCard
            name="Suci Kayla Febita Ratu Anarbya, S.Tr.A.P."
            title="The Bride"
            parents={
              <>
                Eldest daughter of
                <br />
                Mr. Deden Mintaredja Tedja
                <br />
                and
                <br />
                Mrs. Nina Erytriana
              </>
            }
            imageSrc="/IMG_1409.JPG"
            side="right"
            accentColor="#E59AB8"
          />
        </div>
      </div>
    </section>
  );
}

interface ProfileCardProps {
  name: string;
  title: string;
  parents: React.ReactNode;
  imageSrc: string;
  side: "left" | "right";
  accentColor: string;
}

function ProfileCard({
  name,
  title,
  parents,
  imageSrc,
  side,
  accentColor,
}: ProfileCardProps) {
  const { ref, inView } = useInView();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: side === "left" ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8 }}
      className="relative"
    >
      <div className="flex flex-col items-center text-center">
        {/* Photo with line art illustration overlay */}
        <div className="relative mb-6 w-full max-w-4xl">
          {/* Line art illustration - positioned on the left */}
          <svg
            className="absolute left-0 top-0 w-32 h-64 z-10"
            viewBox="0 0 100 200"
            fill="none"
          >
            {/* Minimalist line art person sketch */}
            <path
              d="M 50,30 Q 45,35 50,40 Q 55,35 50,30 Z M 50,40 L 50,90 M 50,50 L 35,75 M 50,50 L 65,75 M 50,90 L 35,140 M 50,90 L 65,140"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>

          {/* Main photo with aspect ratio */}
          <div className="relative w-full h-[400px] rounded-lg overflow-hidden border border-white/10">
            <ImageWithFallback
              src={imageSrc}
              alt={name}
              className="w-full h-full object-cover"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        </div>

        {/* Name */}
        <h3
          className="text-white mb-2"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          {name}
        </h3>

        {/* Parents info */}
        <div
          className="text-white/70"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          <p className="text-sm">{parents}</p>
        </div>
      </div>
    </motion.div>
  );
}
