"use client";
import Image from "next/image";
import Link from "next/link";

export default function ProductGrid({ title, products }) {
  return (
    <section className="w-full bg-[#f6f6f8] px-6 md:px-20 py-24">
      
      {/* Title */}
      <h1 className="text-[2.8rem] md:text-[4rem] font-semibold tracking-tight text-[#111] mb-14 md:mb-20">
        {title}
      </h1>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16 font-satoshi-medium">
        {products.map((item) => (
          <Link
            href={item.link}
            key={item.id}
            className="group block"
          >
            {/* IMAGE */}
            <div className="relative w-full h-[420px] rounded-sm overflow-hidden bg-[#e9e9ee] shadow-sm transition-all duration-500">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover transition-all duration-700 ease-out"
              />

              {/* NEW Badge */}
              {item.isNew && (
                <span className="absolute top-4 left-4 bg-black text-white text-xs font-semibold px-3 py-1 rounded-full">
                  NEW
                </span>
              )}
            </div>

            {/* TEXT */}
            <div className="mt-5 text-center">
              <h3 className="text-md font-medium text-[#111] tracking-tight">
                {item.name}
              </h3>
              <p className="text-gray-500 mt-1 text-lg">${item.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
