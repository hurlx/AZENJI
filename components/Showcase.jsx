"use client";

const products = [
  {
    label: "Best Seller",
    labelColor: "bg-red-100 text-red-600",
    name: "Nike Air Force 1 Mid '07",
    type: "Men's Shoes",
    colors: "6 Colours",
    price: "$98.30",
    image: "/undefined - Imgur (7).jpg",
  },
  {
    label: "Extra 20% off",
    labelColor: "bg-green-100 text-green-600",
    name: "Nike Court Vision Low Next Nature",
    type: "Men's Shoes",
    colors: "4 Colours",
    price: "$98.30",
    image: "/undefined - Imgur (7).jpg",
  },
  {
    label: "Extra 10% off",
    labelColor: "bg-green-100 text-green-600",
    name: "Nike Dunk Low Retro",
    type: "Men's Shoes",
    colors: "6 Colours",
    price: "$98.30",
    image: "/undefined - Imgur (7).jpg",
  },
];

export default function Showcase() {
  return (
    <section className="w-full bg-white py-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <h2 className="text-3xl md:text-4xl font-semibold text-[#111] mb-12 text-center">
          Best of Air Max
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {products.map((p, i) => (
            <div
              key={i}
              className="product-card bg-[#f9f9f9] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Image Area */}
              <div className="relative flex justify-center items-center">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-contain p-4"
                />
                <span
                  className={`absolute top-4 left-4 ${p.labelColor} text-xs font-medium px-3 py-1 rounded-full`}
                >
                  {p.label}
                </span>
              </div>

              {/* Info Area */}
              <div className="bg-white px-6 py-5">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-[15px] font-medium text-[#111]">
                    {p.name}
                  </h3>
                  <p className="text-[15px] font-semibold text-[#111]">
                    {p.price}
                  </p>
                </div>
                <p className="text-[13px] text-[#666]">{p.type}</p>
                <p className="text-[13px] text-[#999] mt-1">{p.colors}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
