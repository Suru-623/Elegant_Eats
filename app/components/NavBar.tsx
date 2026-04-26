import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl text-white shadow-2xl shadow-black/30">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-black tracking-[0.24em] text-amber-300 hover:text-white transition">
          ELEGANT EATS
        </Link>
        <ul className="hidden gap-8 md:flex text-sm uppercase tracking-[0.18em] text-white/80">
          <li><Link href="/" className="transition hover:text-amber-300">Home</Link></li>
          <li><Link href="/menu" className="transition hover:text-amber-300">Menu</Link></li>
          <li><Link href="/about" className="transition hover:text-amber-300">About</Link></li>
          <li><Link href="/contact" className="transition hover:text-amber-300">Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}