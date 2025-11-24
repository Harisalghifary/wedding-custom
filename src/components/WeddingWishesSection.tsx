import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { toast } from "sonner";
import { useInView } from "./hooks/useInView";
import { Heart } from "lucide-react";

interface Wish {
  id: number;
  name: string;
  message: string;
  attendance: string;
  timestamp: Date;
}

export function WeddingWishesSection() {
  const { ref, inView } = useInView();
  const [guestName, setGuestName] = useState("Guest");
  const [formData, setFormData] = useState({
    message: "",
    attendance: "",
  });
  const [wishes, setWishes] = useState<Wish[]>([
    {
      id: 1,
      name: "Sarah & John",
      message:
        "Wishing you a lifetime of love and happiness! May your marriage be filled with joy and laughter.",
      attendance: "attending",
      timestamp: new Date("2026-02-01"),
    },
    {
      id: 2,
      name: "The Anderson Family",
      message:
        "Congratulations on your special day! We are so happy for you both.",
      attendance: "attending",
      timestamp: new Date("2026-02-02"),
    },
  ]);

  // Get name from URL query parameter
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const name = params.get("to") || "Guest";
    setGuestName(name);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.message || !formData.attendance) {
      toast.error("Please fill in your message and attendance");
      return;
    }

    // Add new wish to the list
    const newWish: Wish = {
      id: Date.now(),
      name: guestName,
      message: formData.message,
      attendance: formData.attendance,
      timestamp: new Date(),
    };

    setWishes([newWish, ...wishes]);
    toast.success("Thank you for your wishes and RSVP!");

    // Reset form
    setFormData({
      message: "",
      attendance: "",
    });
  };

  return (
    <section className="min-h-screen bg-[#1A1A1A] py-20 px-6 flex items-center">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-md mx-auto w-full"
      >
        <h2
          className="text-center text-white mb-4"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Wedding Wishes
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6 mb-12">
          {/* Attendance */}
          <div className="space-y-2">
            <Select
              value={formData.attendance}
              onValueChange={(value) =>
                setFormData({ ...formData, attendance: value })
              }
            >
              <SelectTrigger className="bg-white border-[#2C2C2C]/20 text-[#2C2C2C] h-14">
                <SelectValue placeholder="Konfirmasi Kehadiran" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="attending">Hadir</SelectItem>
                <SelectItem value="not-attending">Tidak Hadir</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Textarea
              id="wish-message"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="bg-white border-[#2C2C2C]/20 text-[#2C2C2C] placeholder:text-[#2C2C2C]/50 min-h-32"
              placeholder="Write Your Wishes Here..."
              style={{ fontFamily: "Inter, sans-serif" }}
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-[#495644] hover:bg-[#495644]/90 text-white py-6"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Send Wishes
          </Button>
        </form>

        {/* Submitted Greetings */}
        <div className="mt-12">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="h-px bg-[#495644]/20 flex-1"></div>
            <p
              className="text-white/70"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "0.875rem" }}
            >
              Greetings from Guests
            </p>
            <div className="h-px bg-[#495644]/20 flex-1"></div>
          </div>

          <div className="space-y-4 max-h-[600px] overflow-y-auto">
            {wishes.map((wish, index) => (
              <motion.div
                key={wish.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-[#495644]/10"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-[#E59AB8]/20 flex items-center justify-center flex-shrink-0">
                    <Heart className="w-5 h-5 text-[#E59AB8]" />
                  </div>
                  <div className="flex-1">
                    <p
                      className="text-[#2C2C2C] mb-1"
                      style={{
                        fontFamily: "Playfair Display, serif",
                        fontSize: "1.125rem",
                      }}
                    >
                      {wish.name}
                    </p>
                    <p
                      className="text-[#2C2C2C]/50"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "0.75rem",
                      }}
                    >
                      {wish.attendance === "attending"
                        ? "✓ Hadir"
                        : "✗ Tidak Hadir"}
                    </p>
                  </div>
                </div>
                <p
                  className="text-[#2C2C2C]/80"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.875rem",
                    lineHeight: "1.6",
                  }}
                >
                  {wish.message}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
