import LegalLayout from "@/components/LegalLayout";

export default function AboutPage() {
  return (
    <LegalLayout title="About Azenji">
      
      {/* Introduction */}
      <section id="vision" className="mb-16">
        <h2 className="text-2xl mb-4">The Vision</h2>
        <p className="text-lg leading-relaxed font-bold text-black mb-6">
          Azenji is a brand for the fashion. By the community, for the community.
        </p>
        <p className="mb-4">
            AZENJI is a fashion-forward e-commerce concept exploring the intersection of streetwear, digital identity, and modern online retail. The project focuses on creating a strong brand presence and a premium buying experience rather than just selling products.
        </p>
        <div className="p-6 bg-white border border-gray-200 my-8">
          <p className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">Manifesto</p>
          <p className="italic text-xl font-serif">
            "Here, we are building a decentralized brand of the future."
          </p>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="mb-16">
        <h2 className="text-2xl mb-4">Community First</h2>
        <p className="mb-4">
          Everything starts and ends with the community. The Garden is a corner of the internet where artists, builders, and web3 enthusiasts meet to create a decentralized future.
        </p>
        <ul className="list-disc pl-5 space-y-2 marker:text-red-600">
          <li>Ownership of unique clothes</li>
          <li>Access to "The Garden"</li>
          <li>Exclusive streetwear drops</li>
          <li>Live events (Azenji Garden Party)</li>
        </ul>
      </section>

      {/* Metaverse Section */}
      <section id="future" className="mb-16">
        <h2 className="text-2xl mb-4">The Metaverse</h2>
        <p>
          We are building the bridge between the physical and digital worlds. From high-quality streetwear to immersive digital experiences, Azenji is pushing the boundaries of what a web3 brand can be.
        </p>
      </section>

    </LegalLayout>
  );
}