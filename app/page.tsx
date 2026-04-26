export default function Home() {
  return (
    <main className="overflow-hidden">
      <section className="relative min-h-[92vh] overflow-hidden bg-black text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center opacity-90"></div>
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-center px-6 py-24 text-center md:items-start md:text-left">
          <div className="mx-auto w-full max-w-3xl animate-fade-up">
            <div className="inline-flex items-center gap-3 rounded-full border border-amber-300/30 bg-white/10 px-5 py-2 text-sm uppercase tracking-[0.24em] text-amber-200 shadow-2xl shadow-black/40 backdrop-blur-xl">
              Five-Star Royal Dining</div>
            <h1 className="mt-8 text-5xl font-black tracking-tight text-white md:text-7xl">
              A Regal Culinary Experience Crafted for the Elite
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-200/90 md:text-xl">
              Explore an opulent menu, immersive atmosphere, and private dining service tailored for a billionaire's celebration.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-start">
              <a href="/contact" className="rounded-full bg-gradient-to-r from-amber-300 to-rose-500 px-8 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-black shadow-xl shadow-amber-500/30 transition hover:scale-[1.02]">
                Reserve Your Table
              </a>
              <a href="/menu" className="rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-white transition hover:border-amber-300 hover:text-amber-300">
                Discover the Menu
              </a>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {[
                { label: "Private Dining", value: "24/7 concierge" },
                { label: "Curation", value: "Seasonal Michelin menus" },
                { label: "Ambience", value: "Live jazz & champagne" },
              ].map((item) => (
                <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-6 text-left shadow-2xl shadow-black/20 backdrop-blur-xl transition hover:-translate-y-1 hover:border-amber-300/40">
                  <p className="text-sm uppercase tracking-[0.24em] text-amber-200/80">{item.label}</p>
                  <p className="mt-3 text-2xl font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#07040f] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.28em] text-amber-300/80">What makes us royal</p>
              <h2 className="text-4xl font-black text-white md:text-5xl">Intricate cuisine, luxurious service, and unforgettable moments.</h2>
              <p className="max-w-xl text-lg leading-8 text-gray-300/90">
                Our restaurant blends refined design, artful plating, and bespoke experiences to create a unique destination for high-profile guests.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { title: "Golden Signature Menu", detail: "Seasonal rare ingredients" },
                  { title: "Expert Sommeliers", detail: "Vintage wine collections" },
                ].map((item) => (
                  <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-6 text-left backdrop-blur-xl">
                    <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-gray-300">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 shadow-2xl shadow-black/20">
              <img src="https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1200&q=80" alt="Luxury dining" className="h-96 w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-8">
                <p className="text-sm uppercase tracking-[0.24em] text-amber-300/80">Royal Dining Hall</p>
                <p className="mt-2 text-2xl font-semibold text-white">Private suites with bespoke service</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.28em] text-amber-300/80">Featured Dishes</p>
            <h2 className="mt-4 text-4xl font-black text-white md:text-5xl">Culinary masterpieces served with royal flair.</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                name: "Truffle Lobster Risotto",
                description: "Creamy saffron rice crowned with black truffle and lobster medallions.",
                price: "$55",
                image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
              },
              {
                name: "Wagyu Royal Cut",
                description: "Melt-in-your-mouth Wagyu with roasted shallots and gold leaf.",
                price: "$135",
                image: "https://images.unsplash.com/photo-1499028344343-cd173ffc68a9?auto=format&fit=crop&w=800&q=80",
              },
              {
                name: "Champagne Dessert Symphony",
                description: "A decadent plated experience with berries, mousse, and caviar pearls.",
                price: "$34",
                image: "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=800&q=80",
              },
            ].map((dish) => (
              <div key={dish.name} className="card-glow overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-2xl shadow-black/30 transition hover:-translate-y-1 hover:border-amber-300/40">
                <div className="relative h-72 overflow-hidden">
                  <img src={dish.image} alt={dish.name} className="h-full w-full object-cover transition duration-700 hover:scale-105" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                    <p className="text-sm uppercase tracking-[0.24em] text-amber-300/90">Signature Dish</p>
                    <h3 className="mt-3 text-2xl font-semibold">{dish.name}</h3>
                  </div>
                </div>
                <div className="space-y-4 p-6 text-gray-300">
                  <p>{dish.description}</p>
                  <p className="text-lg font-semibold text-amber-300">{dish.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#08050f] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              { label: "Michelin Star Chefs", value: "12 Years" },
              { label: "Private Events", value: "500+ curated experiences" },
              { label: "Global Ingredients", value: "Sourced worldwide" },
            ].map((metric) => (
              <div key={metric.label} className="rounded-[32px] border border-white/10 bg-white/5 p-10 text-center shadow-2xl shadow-black/20 backdrop-blur-xl">
                <p className="text-3xl font-black text-white">{metric.value}</p>
                <p className="mt-4 text-sm uppercase tracking-[0.2em] text-amber-300/90">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black py-12">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-400">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-300/70">Elegant Eats</p>
          <p className="mt-4 text-base leading-7">A one-of-a-kind dining destination built for VIP celebrations, luxury hospitality, and unforgettable gourmet moments.</p>
        </div>
      </section>
    </main>
  );
}
