import Image from "next/image";

export default function ProductShowcase() {
  return (
    <section className="relative bg-[#111] text-white flex flex-col items-center justify-center text-center px-6 py-24 overflow-hidden">
      <div className="z-10">
        <span className="text-5xl md:text-7xl mb-4">
          Neo-Tee Pro
        </span>
        <p className="text-xl md:text-2xl text-gray-300 mb-8">
          Style through and through.
        </p>
        <div className="flex gap-4 justify-center">
          <button className="font-satoshi-black cursor-pointer px-6 py-3 bg-white text-black rounded-md hover:text-white hover:bg-black transition-all duration-300">
            More information
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 w-full flex justify-center mt-16">
        <Image
          src="/placeholder-product.png]" // replace when ready
          alt="Neo-Tee Pro"
          width={1000}
          height={600}
          className="object-contain translate-y-24 md:translate-y-40"
        />
      </div>
    </section>
  );
}
