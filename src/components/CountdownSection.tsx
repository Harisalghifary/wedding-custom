import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Calendar } from "lucide-react";
import { useInView } from "./hooks/useInView";

export function CountdownSection() {
  const { ref, inView } = useInView();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date("2026-02-14T15:30:00").getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          ),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  const addToCalendar = () => {
    const event = {
      title: "Suci & Seki Wedding",
      description: "Wedding ceremony and reception",
      location:
        "Ballroom Grand Tjokro Premiere Bandung, Jl. Cihampelas No.211-217, Bandung",
      start: "2026-02-14T15:30:00",
      end: "2026-02-14T21:30:00",
    };

    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      event.title
    )}&dates=${event.start.replace(/[-:]/g, "")}/${event.end.replace(
      /[-:]/g,
      ""
    )}&details=${encodeURIComponent(
      event.description
    )}&location=${encodeURIComponent(event.location)}`;

    window.open(googleCalendarUrl, "_blank");
  };

  return (
    <section className="min-h-1 bg-[#F7F6F5] py-6 px-6 flex items-center">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto text-center w-full"
      >
        {/* Save the Date Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-8"
        ></motion.div>
        <motion.div
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : {}}
          transition={{ delay: 0.4, duration: 1.2, ease: "easeInOut" }}
          className="h-80 w-[2px] bg-[#495644] mx-auto mb-8 origin-top"
        />

        <p
          className="text-[#2C2C2C]/60 mb-4"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "1rem",
            color: "gray",
          }}
        >
          counting down the days...
        </p>
        <div className="flex px-2 justify-center">
          <div className="grid grid-cols-4 mb-8 justify-items-center">
            {[
              { label: "Days", value: timeLeft.days },
              { label: "Hours", value: timeLeft.hours },
              { label: "Minutes", value: timeLeft.minutes },
              { label: "Seconds", value: timeLeft.seconds },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                className=" p-1"
              >
                <div
                  className="text-[#2C2C2C] mb-2 text-bold"
                  style={{
                    fontFamily: "Playfair Display, serif",
                    fontSize: "1rem",
                  }}
                >
                  {String(item.value).padStart(2, "0")}
                </div>
                <div
                  className="text-[#2C2C2C]/70"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "0.75rem",
                  }}
                >
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <Button
            onClick={addToCalendar}
            className="bg-[#495644] hover:bg-[#495644]/90 text-white px-6 py-6 rounded-full"
            style={{ fontFamily: "Inter, sans-serif", color: "gray-800" }}
          >
            <Calendar className="w-5 h-5 mr-2" />
            Save The Date!
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
