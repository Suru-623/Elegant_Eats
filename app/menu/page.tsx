export default function Menu() {
  const menuSections = [
    {
      title: "Appetizers",
      items: [
        { name: "Foie Gras Terrine", description: "Fig compote, aged brioche, truffle honey.", price: "$36", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80" },
        { name: "Oysters on the Half Shell", description: "Fresh oysters with champagne mignonette.", price: "$32", image: "https://images.unsplash.com/photo-1499028344343-cd173ffc68a9?auto=format&fit=crop&w=900&q=80" },
      ],
    },
    {
      title: "Main Courses",
      items: [
        { name: "Wagyu Royal Cut", description: "Premium wagyu with black garlic jus.", price: "$140", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80" },
        { name: "Lobster Thermidor", description: "Butter-poached lobster with champagne beurre blanc.", price: "$98", image: "https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?auto=format&fit=crop&w=900&q=80" },
        { name: "Beef Wellington", description: "Filet mignon wrapped in golden puff pastry.", price: "$145", image: "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=900&q=80" },
        { name: "Pan-Seared Salmon", description: "Citrus glaze, asparagus, and saffron risotto.", price: "$58", image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80" },
      ],
    },
    {
      title: "Desserts & Beverages",
      items: [
        { name: "Champagne Dessert Symphony", description: "Raspberry mousse, gold leaf, and caviar pearls.", price: "$32", image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80" },
        { name: "Signature Cocktail", description: "Rare cognac, saffron syrup, and citrus zest.", price: "$28", image: "https://images.unsplash.com/photo-1521302080374-0a0c2e3f7ac5?auto=format&fit=crop&w=900&q=80" },
      ],
    },
  ];

  return (
    <main className="px-6 py-24">
      <section className="mx-auto max-w-7xl rounded-[40px] border border-white/10 bg-white/5 p-10 shadow-2xl shadow-black/20 backdrop-blur-xl">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.28em] text-amber-300/80">Royal menu</p>
            <h1 className="text-4xl font-black text-white md:text-5xl">Fine dining courses designed for unforgettable celebrations.</h1>
            <p className="max-w-xl text-lg leading-8 text-gray-300">
              From opulent appetizers to decadent desserts, every dish is presented with dramatic artistry and impeccable flavor.
            </p>
          </div>
          <div className="overflow-hidden rounded-[32px] border border-white/10 bg-black/20">
            <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80" alt="Fine dining menu" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="mt-16 grid gap-10">
        {menuSections.map((section) => (
          <div key={section.title} className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/20 backdrop-blur-xl">
            <div className="mb-8 flex items-center justify-between gap-6 border-b border-white/10 pb-4">
              <div>
                <h2 className="text-3xl font-black text-white">{section.title}</h2>
                <p className="mt-2 text-gray-400">A curated selection of the finest royal offerings.</p>
              </div>
              <span className="rounded-full bg-amber-300/15 px-4 py-2 text-sm uppercase tracking-[0.18em] text-amber-200">Premium</span>
            </div>
            <div className="grid gap-8 lg:grid-cols-2">
              {section.items.map((item) => (
                <article key={item.name} className="group overflow-hidden rounded-[32px] border border-white/10 bg-black/40 transition hover:-translate-y-1 hover:border-amber-300/40">
                  <div className="relative h-56 overflow-hidden">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="space-y-4 p-6 text-gray-200">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-2xl font-semibold text-white">{item.name}</h3>
                      <span className="text-amber-300 font-semibold">{item.price}</span>
                    </div>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}