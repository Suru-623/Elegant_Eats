import type { Metadata } from "next";
import "./globals.css";
import NavBar from "./components/NavBar";

export const metadata: Metadata = {
  title: "Elegant Eats - Fine Dining Restaurant",
  description: "Experience the finest dining at Elegant Eats, a five-star restaurant offering exquisite cuisine and impeccable service.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full bg-[#050305] text-white">
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,204,82,0.18),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.06),_transparent_20%),linear-gradient(180deg,_#07050b_0%,_#050305_100%)]">
          <NavBar />
          {children}
        </div>
      </body>
    </html>
  );
}
