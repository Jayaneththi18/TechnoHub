export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1800"
            alt="Gaming setup"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/40" />
        </div>
        <div className="relative max-w-6xl mx-auto px-6 py-24 text-white">
          <h1 className="text-4xl md:text-6xl font-bold">About Techno Hub</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-200">
            Gamers and builders obsessed with the gear that powers great play. We curate the best
            keyboards, mice, headsets, monitors, chairs and components — all in one place.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <img
          src="https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=1200"
          alt="RGB keyboard"
          className="rounded-2xl shadow-lg w-full object-cover aspect-[4/3]"
        />
        <div>
          <h2 className="text-3xl font-bold">Our mission</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">
            Make pro-level performance accessible to every player — from first-time builders to
            seasoned esports competitors. We test what we sell, write honest descriptions, and back
            every purchase with friendly human support.
          </p>
          <p className="mt-3 text-slate-600 dark:text-slate-300">
            Our promise: authentic gear, fast shipping, fair prices, and a team that genuinely cares
            about your setup.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid sm:grid-cols-3 gap-5">
          <div className="card overflow-hidden">
            <img src="https://images.unsplash.com/photo-1551431009-a802eeec77b1?w=900" alt="Fast shipping" className="w-full h-44 object-cover" />
            <div className="p-6">
              <div className="text-2xl">🚀</div>
              <h3 className="mt-2 font-bold">Fast shipping</h3>
              <p className="mt-1 text-sm text-slate-500">Most orders ship within 24 hours worldwide.</p>
            </div>
          </div>
          <div className="card overflow-hidden">
            <img src="https://images.unsplash.com/photo-1606318801954-d46d46d3360a?w=900" alt="Authentic gear" className="w-full h-44 object-cover" />
            <div className="p-6">
              <div className="text-2xl">🛡️</div>
              <h3 className="mt-2 font-bold">Authentic gear</h3>
              <p className="mt-1 text-sm text-slate-500">Sourced direct from authorized distributors only.</p>
            </div>
          </div>
          <div className="card overflow-hidden">
            <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900" alt="Real support" className="w-full h-44 object-cover" />
            <div className="p-6">
              <div className="text-2xl">💬</div>
              <h3 className="mt-2 font-bold">Real support</h3>
              <p className="mt-1 text-sm text-slate-500">Talk to actual humans who use the gear daily.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-brand text-white">
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div><div className="text-4xl font-bold">50K+</div><div className="text-sm opacity-80">Happy gamers</div></div>
          <div><div className="text-4xl font-bold">200+</div><div className="text-sm opacity-80">Products</div></div>
          <div><div className="text-4xl font-bold">30+</div><div className="text-sm opacity-80">Top brands</div></div>
          <div><div className="text-4xl font-bold">4.9★</div><div className="text-sm opacity-80">Customer rating</div></div>
        </div>
      </section>
    </div>
  )
}
