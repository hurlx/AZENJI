export default function DataPage() {
  return (
    <>
      <h2 className="mb-6 text-2xl font-black uppercase tracking-tighter text-black">
        1. Data Collection
      </h2>

      <section className="mb-10">
        <h3 className="mb-3 text-sm font-black uppercase tracking-widest text-black">
          i. Information We Collect
        </h3>
        <p className="mb-4 text-black/70 leading-relaxed">
          We only ask for personal information when we truly need it to provide
          a service to you. We collect it by fair and lawful means, with your
          knowledge and consent. We also let you know why we&apos;re collecting
          it and how it will be used.
        </p>
      </section>

      <section className="mb-10 border-t border-black/10 pt-8">
        <h3 className="mb-3 text-sm font-black uppercase tracking-widest text-black">
          ii. Wallet Information
        </h3>
        <p className="mb-4 text-black/70 leading-relaxed">
          When you connect your cryptocurrency wallet to our platform, we may
          collect your public wallet address. We do not store your wallet
          private keys. Your wallet address is used solely to facilitate
          transactions and verify ownership of digital assets.
        </p>
        <div className="rounded-sm border border-black/10 bg-black/[0.02] p-4 text-xs font-mono text-black/60">
          NOTE: We do not store your wallet private keys.
        </div>
      </section>

      <section className="mb-10 border-t border-black/10 pt-8">
        <h3 className="mb-3 text-sm font-black uppercase tracking-widest text-black">
          iii. Automatically Collected Data
        </h3>
        <p className="text-black/70 leading-relaxed">
          When you visit our website, our servers may automatically log
          standard data provided by your web browser. This may include your
          device&apos;s IP address, browser type and version, the pages you
          visit, the time and date of your visit, the time spent on each page,
          and other technical details about your visit.
        </p>
      </section>
    </>
  )
}
