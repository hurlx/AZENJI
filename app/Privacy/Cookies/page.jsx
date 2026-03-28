export default function CookiesPage() {
  return (
    <>
      <h2 className="mb-6 text-2xl font-black uppercase tracking-tighter text-black">
        3. Cookies
      </h2>

      <section className="mb-10">
        <h3 className="mb-3 text-sm font-black uppercase tracking-widest text-black">
          i. What Are Cookies
        </h3>
        <p className="mb-4 text-black/70 leading-relaxed">
          Cookies are small pieces of data stored on your device by your web
          browser. They are widely used to make websites work more efficiently
          and to provide information to the website operators. We use cookies
          to enhance your browsing experience and understand how our platform
          is used.
        </p>
      </section>

      <section className="mb-10 border-t border-black/10 pt-8">
        <h3 className="mb-3 text-sm font-black uppercase tracking-widest text-black">
          ii. How We Use Cookies
        </h3>
        <p className="mb-4 text-black/70 leading-relaxed">
          We use cookies to remember your preferences, keep you signed in,
          understand how you interact with our platform, and improve your
          overall experience. Some cookies are essential for the operation of
          our website, while others help us analyze traffic patterns and
          optimize performance.
        </p>
        <div className="rounded-sm border border-black/10 bg-black/[0.02] p-4 text-xs font-mono text-black/60">
          Essential cookies cannot be disabled as they are required for basic
          site functionality.
        </div>
      </section>

      <section className="mb-10 border-t border-black/10 pt-8">
        <h3 className="mb-3 text-sm font-black uppercase tracking-widest text-black">
          iii. Managing Cookies
        </h3>
        <p className="text-black/70 leading-relaxed">
          You can control and manage cookies through your browser settings.
          Please note that removing or blocking cookies may impact your user
          experience and some features of our platform may no longer be fully
          accessible. By continuing to use our website, you consent to our use
          of cookies in accordance with this policy.
        </p>
      </section>
    </>
  )
}
