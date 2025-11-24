import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";

export function StorySection() {
  const { ref, inView } = useInView();

  return (
    <section className="bg-[#1A1A1A] flex items-center">
      <div className="p-8">
        <div className="p-2 border">
          <h2
            className="text-center text-white mb-4"
            style={{
              fontFamily: "Playfair Display, serif",
              fontSize: "1.5rem",
            }}
          >
            Our Story
          </h2>
        </div>

        <div className=" p-4 my-4" style={{ border: "1px solid white" }}>
          <div
            className="p-1 space-y-6 text-white/90"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "0.8rem" }}
          >
            <p>
              We met at Universitas Indonesia while studying Architecture. What
              started as casual conversations over blueprints and late-night
              studio sessions slowly turned into something deeper. Between
              discussing floor plans and debating design concepts, we started
              building something special — a connection that felt natural and
              steady, like a strong foundation.
            </p>

            <p>
              Through every project deadline, coffee break, and shared dream
              about creating beautiful spaces, we realized we weren't just
              designing buildings — we were building a future together.
            </p>

            <p>
              Now, we're ready to take the next step — to start a new chapter
              we've been designing together. A chapter built on love, trust, and
              the shared vision of a life beautifully crafted, one day at a
              time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
