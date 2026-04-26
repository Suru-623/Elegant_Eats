export default function About() {
  return (
    <section className="relative overflow-hidden bg-[#09050f] py-24">
      <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <p className="text-sm uppercase tracking-[0.28em] text-amber-300/80">Our Legacy</p>
          <h1 className="mt-5 text-4xl font-black text-white md:text-5xl">The story behind the most luxurious dining destination in the city.</h1>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-8">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-10 shadow-2xl shadow-black/20 backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.24em] text-amber-300/80">Award-winning cuisine</p>
              <p className="mt-4 text-2xl font-semibold text-white">Dedicated to craftsmanship, elegance, and unforgettable experiences.</p>
            </div>
            <div className="space-y-4 text-gray-300">
              <p className="text-lg leading-8">
                Since 2010, Elegant Eats has created a rare fusion of royal ambiance, immersive flavors, and discreet luxury. Every detail is tailored for guests with exceptional taste.
              </p>
              <p className="text-lg leading-8">
                The dining experience here is designed to inspire awe, from curated seasonal menus to dramatic table settings and personalized service.
              </p>
            </div>
          </div>
          <div className="grid gap-6">
            <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/5 shadow-2xl shadow-black/20">
              <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80" alt="Chef plating" className="h-96 w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-amber-300/80">Master Chefs</p>
                <p className="mt-2 text-xl font-semibold text-white">Exquisite plating, every course elevated.</p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/5 shadow-2xl shadow-black/20">
              <img src="https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=900&q=80" alt="Opulent dining" className="h-96 w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-amber-300/80">Private Rooms</p>
                <p className="mt-2 text-xl font-semibold text-white">Tailored suites for VIP gatherings.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { value: "12 Years", label: "Michelin trust" },
            { value: "500+", label: "Private events" },
            { value: "24/7", label: "Concierge service" },
            { value: "100%", label: "Premium sourcing" },
          ].map((item) => (
            <div key={item.label} className="rounded-[32px] border border-white/10 bg-white/5 p-8 text-center shadow-2xl shadow-black/20 backdrop-blur-xl transition hover:-translate-y-1">
              <p className="text-3xl font-black text-white">{item.value}</p>
              <p className="mt-3 text-sm uppercase tracking-[0.2em] text-amber-300/80">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}