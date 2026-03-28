export default function UsagePage() {
  return (
    <>
      <h2 className="mb-6 text-2xl font-black uppercase tracking-tighter text-black">
        2. How We Use Data
      </h2>

      <section className="mb-10">
        <h3 className="mb-3 text-sm font-black uppercase tracking-widest text-black">
          i. Platform Functionality
        </h3>
        <p className="mb-4 text-black/70 leading-relaxed">
          We utilize collected data to improve the functionality of our
          platform, process merchandise orders, and ensure the security of our
          services. This includes personalizing your experience, maintaining
          your account, and providing customer support when needed.
        </p>
      </section>

      <section className="mb-10 border-t border-black/10 pt-8">
        <h3 className="mb-3 text-sm font-black uppercase tracking-widest text-black">
          ii. Communication
        </h3>
        <p className="mb-4 text-black/70 leading-relaxed">
          We may use your information to contact you regarding updates to our
          platform, changes to our terms or policies, and important
          announcements related to your digital assets.
        </p>
      </section>

      <section className="mb-10 border-t border-black/10 pt-8">
        <h3 className="mb-3 text-sm font-black uppercase tracking-widest text-black">
          iii. Third-Party Sharing
        </h3>
        <p className="text-black/70 leading-relaxed">
          We do not share any personally identifying information publicly or
          with third-parties, except when required to by law. We may share
          anonymized, aggregated data for analytical purposes, but this data
          cannot be used to identify individual users.
        </p>
      </section>
    </>
  )
}
