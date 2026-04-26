import ContactForm from "../components/ContactForm";

export default function Contact() {
  return (
    <main className="px-6 py-24">
      <section className="mx-auto max-w-7xl rounded-[40px] border border-white/10 bg-white/5 p-10 shadow-2xl shadow-black/20 backdrop-blur-xl">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.28em] text-amber-300/80">Connect with us</p>
            <h1 className="text-4xl font-black text-white md:text-5xl">Reserve your private dining experience.</h1>
            <p className="max-w-xl text-lg leading-8 text-gray-300">
              Submit your reservation request and our concierge team will create a bespoke experience curated to your preferences.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { title: "Private Dining", value: "Luxury suites" },
                { title: "Concierge", value: "24/7 support" },
              ].map((item) => (
                <div key={item.title} className="rounded-3xl bg-black/30 p-6 text-left border border-white/10">
                  <p className="text-sm uppercase tracking-[0.24em] text-amber-300/80">{item.title}</p>
                  <p className="mt-3 text-2xl font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-[36px] border border-white/10 bg-black/20">
            <img src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1000&q=80" alt="ROYAL DINING" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="mt-16 mx-auto max-w-7xl">
        <div className="grid gap-10 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[36px] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/20 backdrop-blur-xl">
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-black text-white">Contact Details</h2>
                <p className="mt-3 text-gray-300">Reach our team to plan private events, VIP dinners, or an exclusive culinary showcase.</p>
              </div>
              <div className="grid gap-6 text-gray-200 sm:grid-cols-2">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-amber-300/80">Address</p>
                  <p className="mt-3 text-lg">123 Gourmet Avenue<br />Fine Dining District<br />New York, NY 10001</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-amber-300/80">Reservations</p>
                  <p className="mt-3 text-lg">(555) 123-4567<br />reservations@eleganteats.com</p>
                </div>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-3xl bg-black/40 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-amber-300/80">Hours</p>
                  <p className="mt-3 text-lg text-gray-100">Mon - Thu: 5PM - 10PM<br />Fri - Sat: 5PM - 11PM<br />Sun: 4PM - 9PM</p>
                </div>
                <div className="rounded-3xl bg-black/40 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-amber-300/80">Service</p>
                  <p className="mt-3 text-lg text-gray-100">Bespoke menus • Wine pairing • Event curation</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[36px] border border-white/10 bg-black/30 p-8 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}