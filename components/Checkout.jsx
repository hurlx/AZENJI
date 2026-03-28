"use client";
import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const looks = [
  { image: "/1.webp", text: "Built for cold mornings." },
  { image: "/3.webp", text: "Silence. Focus. Discipline." },
  { image: "/4.webp", text: "Heavyweight. Structured. Intentional." },
  { image: "/1.webp", text: "Layered for pressure." },
];

export default function Lookbook1() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray(".look-section");

      gsap.to(sections, {
        xPercent: -100 * (sections.length - 1), // ✅ full width per section
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true, // ✅ important with Lenis
          end: () =>
            "+=" +
            (containerRef.current.scrollWidth -
              containerRef.current.offsetWidth +
              400), // ✅ extra buffer for final image
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      <div className="flex h-full">
        {looks.map((look, i) => (
          <div
            key={i}
            className="look-section flex-none w-screen h-full relative flex items-center justify-center"
          >
            {/* Image */}
            <img
              src={look.image}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Text overlay */}
            <motion.p
              className="relative z-10 text-white text-3xl md:text-5xl max-w-xl text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {look.text}
            </motion.p>
          </div>
        ))}
      </div>
    </section>
  );
}
