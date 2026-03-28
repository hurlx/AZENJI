"use client";
import Image from "next/image";

const products = [
  { id: 1, name: "White Harmony Tee", image: "/5.jpg" },
  { id: 2, name: "Urban Balance Tee", image: "/6.jpg" },
  { id: 3, name: "Shadows Tee", image: "/7.jpg" },
];

export default function SceneSection() {
  return (
    <section className="relative w-full min-h-screen flex flex-col justify-between bg-[#f0f0fd] px-6 md:px-20 py-24">

      {/* Top Text */}
      <div className="max-w-4xl text-left mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6 text-black">
          In Stillness, Motion is Born
        </h2>
        <p className="font-satoshi-black text-lg md:text-xl text-gray-700 max-w-2xl leading-relaxed">
          The balance between silence and energy — your style in perfect rhythm.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
        {products.map((product) => (
          <div key={product.id} className="relative w-full aspect-square rounded-sm overflow-hidden transition-all duration-500 group">
  <Image
    src={product.image}
    alt={product.name}
    fill
    className="object-cover group-hover:scale-105 transition-transform duration-500"
  />
  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-end h-full">
    <h3 className="text-white text-xl md:text-2xl font-semibold drop-shadow-md">
      {product.name}
    </h3>
    <button className="font-satoshi-black cursor-pointer px-6 py-3 bg-white text-black rounded-md hover:text-white hover:bg-black transition-all duration-300">
      Shop Now
    </button>
  </div>
</div>

        ))}
      </div>
    </section>
  );
}
