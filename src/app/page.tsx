
"use client";
import Image from "next/image";
import Link from "next/link";

export default function TechBuzz() {
  return (
    <main className="bg-gradient-to-b from-gray-50 to-white text-gray-900">
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-5">
          <h1 className="text-2xl font-extrabold text-indigo-700 italic">⚡ TechBuzz</h1>
          <ul className="flex gap-8 text-lg italic">
            <li><Link href="#home" className="hover:text-indigo-600">Home</Link></li>
            <li><Link href="#about" className="hover:text-indigo-600">About</Link></li>
            <li><Link href="#blogs" className="hover:text-indigo-600">Blogs</Link></li>
            <li><Link href="#contact" className="hover:text-indigo-600">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Hero Banner */}
      <section
        id="home"
        className="relative h-[70vh] flex items-center justify-center text-center text-white"
      >
        <Image
          src="/tech-banner.jpg"
          alt="Tech Banner"
          layout="fill"
          objectFit="cover"
          className="z-[-1] brightness-75"
        />
        <div className="bg-black/40 p-10 rounded-2xl max-w-3xl">
          <h2 className="text-5xl md:text-6xl font-extrabold italic mb-6">
            Stay Ahead in Technology ⚡
          </h2>
          <p className="text-xl italic">
            Get the latest updates, reviews, and insights in tech & gadgets
          </p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-indigo-700 mb-8">About Us</h2>
        <p className="text-lg italic text-gray-700 max-w-3xl mx-auto">
          TechBuzz brings you all the latest news, guides, and reviews in the
          world of technology. From smartphones to AI, we cover it all to keep
          you informed and updated.
        </p>
      </section>

      {/* 1 Picture Section */}
      <section className="container mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold italic text-indigo-700 mb-10">Featured Gadget</h2>
        <Image
          src="/ff.jpg"
          alt="Smartphone"
          width={600}
          height={400}
          className="rounded-2xl shadow-lg mx-auto"
        />
      </section>

      {/* Blogs Section */}
      <section id="blogs" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-indigo-700 mb-12">Latest Blogs</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold italic">📱 Smartphone Trends 2025</h3>
            <p className="italic text-gray-700">
              Discover the upcoming innovations in mobile phones and gadgets.
            </p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold italic">💻 Best Laptops</h3>
            <p className="italic text-gray-700">
              Explore the top laptops for work, gaming, and study in 2025.
            </p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold italic">🤖 AI Innovations</h3>
            <p className="italic text-gray-700">
              How artificial intelligence is transforming everyday life.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-indigo-700 mb-8">Contact Us</h2>
        <p className="text-lg italic text-gray-700 max-w-2xl mx-auto mb-12">
          Want to collaborate or ask something? Reach out to us ⚡
        </p>
        <div className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-lg space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-3 rounded-md"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border p-3 rounded-md"
          />
          <textarea
            placeholder="Your Message"
            className="w-full border p-3 rounded-md"
          ></textarea>
          <button className="bg-indigo-600 text-white w-full py-3 rounded-full hover:bg-indigo-700 transition">
            Send Message
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-indigo-700 py-6 text-center text-white">
        <p className="italic">© 2025 TechBuzz. Powered by Innovation ⚡</p>
      </footer>
    </main>
  );
}
