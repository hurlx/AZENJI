"use client";
import Image from "next/image";

export default function TrendingNow() {

  const imageData = [
    {
      src: "/undefined - Imgur (7).jpg",
      title: "REACT PRESTO",
      desc: "With React foam for the most comfortable Presto ever.",
      button: "Shop Now",
      big: true,
    },
    {
      src: "/undefined - Imgur (7).jpg",
      title: "Summer Must-Haves: Air Max Dia",
      desc: "",
      big: false,
    },
    {
      src: "/undefined - Imgur (7).jpg",
      title: "Air Jordan 11 Retro Low LE",
      desc: "",
      big: false,
    },
  ];

  return (
    <section className="relative py-24 overflow-hidden bg-[#f0f0fd]">
      <h2 className="text-2xl mb-12 text-center text-black/80 tracking-wider uppercase">
        Trending Now
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">

        {/* Featured */}
        <div className="relative h-[400px] lg:col-span-2 overflow-hidden rounded-sm">
          <Image
            src={imageData[0].src}
            alt={imageData[0].title}
            fill
            className="object-cover"
          />

          <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
            <h3 className="text-4xl font-bold mb-2">{imageData[0].title}</h3>
            <p className="text-sm font-satoshi-black mb-4">{imageData[0].desc}</p>
          </div>
        </div>

        {/* Bottom Two */}
        {imageData.slice(1).map((item, i) => (
          <div key={i} className="relative h-[300px] overflow-hidden rounded-sm">
            <Image
              src={item.src}
              alt={item.title}
              fill
              className="object-cover"
            />

            <div className="absolute bottom-6 left-6 text-white">
              <p className="font-medium font-satoshi-black text-lg">{item.title}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
