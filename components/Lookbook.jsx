"use client";
import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const looks = [
  { image: "/4.webp", text: "Built for cold mornings." },
  { image: "/undefined - Imgur (7).jpg", text: "Silence. Focus. Discipline." },
  { image: "/undefined - Imgur (7).jpg", text: "Heavyweight. Structured. Intentional." },
  { image: "/undefined - Imgur (7).jpg", text: "Layered for pressure." },
];

export default function StickyLookbook() {
  const containerRef = useRef(null);

  useEffect(() => {
    const sections = gsap.utils.toArray(".look-section");

    sections.forEach((section) => {
      const image = section.querySelector("img");
      const text = section.querySelector("p");

      // Pin the image while scrolling this section
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom top",
        pin: image,
        pinSpacing: false,
        scrub: true,
      });

      // Text animation over the pinned image
      gsap.fromTo(
        text,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: "power1.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "top 50%",
            scrub: false,
          },
        }
      );
    });
  }, []);

  return (
    <section ref={containerRef} className="bg-black">
      {looks.map((look, i) => (
        <div
          key={i}
          className="look-section h-screen relative flex items-center justify-center overflow-hidden"
        >
          <img
            src={look.image}
            className="absolute inset-0 w-full h-full object-cover"
            alt=""
          />
          <motion.p
            className="relative z-10 text-white text-3xl md:text-5xl max-w-xl text-center"
          >
            {look.text}
          </motion.p>
        </div>
      ))}
    </section>
  );
}
