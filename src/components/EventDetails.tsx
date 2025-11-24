import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import { Button } from "./ui/button";
import { useInView } from "./hooks/useInView";

export function EventDetails() {
  const { ref, inView } = useInView();

  const openLocation = () => {
    window.open(
      "https://maps.google.com/?q=Ballroom+Grand+Tjokro+Premiere+Bandung",
      "_blank"
    );
  };

  return (
    <section className="min-h-screen bg-[#F7F6F5] py-20 px-6 flex items-center">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-md mx-auto w-full"
      >
        {/* Date Card with minimalist design */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#1A1A1A]/10">
          {/* Day of Week */}
          <p
            className="text-center text-[#2C2C2C] mb-2"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Friday
          </p>

          {/* Date Number */}
          <p
            className="text-center text-[#2C2C2C] mb-2"
            style={{
              fontFamily: "Playfair Display, serif",
              fontSize: "5rem",
              lineHeight: "1",
              fontWeight: "700",
            }}
          >
            14
          </p>

          {/* Month and Year */}
          <p
            className="text-center text-[#2C2C2C] mb-8"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "1.125rem" }}
          >
            February 2026
          </p>

          {/* Divider */}
          <div className="w-full h-px bg-[#495644]/20 mb-8"></div>

          {/* Akad and Resepsi - Side by Side */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            {/* Akad */}
            <div className="text-center">
              <p
                className="text-[#2C2C2C] mb-4"
                style={{
                  fontFamily: "Playfair Display, serif",
                  fontSize: "1.5rem",
                }}
              >
                Akad
              </p>
              <p
                className="text-[#2C2C2C]/70"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                15.30
              </p>
              <p
                className="text-[#2C2C2C]/70"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                -
              </p>
              <p
                className="text-[#2C2C2C]/70"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                17.30
              </p>
            </div>

            {/* Vertical Divider */}
            <div className="relative">
              <div className="absolute left-0 top-0 bottom-0 w-px bg-[#495644]/20"></div>

              {/* Resepsi */}
              <div className="text-center">
                <p
                  className="text-[#2C2C2C] mb-4"
                  style={{
                    fontFamily: "Playfair Display, serif",
                    fontSize: "1.5rem",
                  }}
                >
                  Resepsi
                </p>
                <p
                  className="text-[#2C2C2C]/70"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  19.00
                </p>
                <p
                  className="text-[#2C2C2C]/70"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  -
                </p>
                <p
                  className="text-[#2C2C2C]/70"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  21.30
                </p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-[#495644]/20 mb-8"></div>

          {/* Description */}
          <p
            className="text-center mb-8"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.7rem",
              lineHeight: "1.6",
              fontColor: "grey",
            }}
          >
            Let's celebrate love, laughter, and the start of our new chapter
            together. Join us for a joyful evening filled with stories, smiles,
            and shared memories.
          </p>

          {/* Location Icon */}
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 rounded-full bg-[#495644]/10 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-[#495644]" />
            </div>
          </div>

          {/* Venue Name */}
          <p
            className="text-center text-[#2C2C2C] mb-3"
            style={{
              fontFamily: "Playfair Display, serif",
              fontSize: "1.25rem",
              fontWeight: "600",
            }}
          >
            Ballroom Grand Tjokro Premiere Bandung
          </p>

          {/* Venue Address */}
          <p
            className="text-center text-[#2C2C2C]/70 mb-6"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "0.875rem" }}
          >
            Jl. Cihampelas No.211-217, Kec. Coblong, Bandung
          </p>

          {/* See Location Button */}
          <Button
            onClick={openLocation}
            className="center bg-[#495644] hover:bg-[#495644]/90 text-white"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            See Location
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
