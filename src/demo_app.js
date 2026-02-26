// FRONTEND ONLY — React + Tailwind CSS
// ✅ FULLY RESPONSIVE + ANIMATED VERSION
// Single-file React app (mobile → desktop)
// Backend-ready (Django REST can be connected later)

import React from "react";
import { motion } from "framer-motion";

// ================================
// Header (Responsive)
// ================================
function Header() {
  return (
    <header className="bg-slate-900 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
        <h1 className="text-lg sm:text-xl font-bold">Doha Auto Workshop</h1>
        <nav className="hidden md:flex space-x-6 text-sm">
          <a href="#services" className="hover:text-gray-300">Services</a>
          <a href="#booking" className="hover:text-gray-300">Booking</a>
          <a href="#gallery" className="hover:text-gray-300">Gallery</a>
        </nav>
      </div>
    </header>
  );
}

// ================================
// Hero (Animated + Responsive)
// ================================
function Hero() {
  return (
    <section className="bg-gray-100 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
            Denting & Painting Experts in Doha
          </h2>
          <p className="text-gray-600 mb-6 text-sm sm:text-base">
            Touch-up paint, paintless dent removal, full repaint, color change,
            rubbing & polish, and custom car modifications.
          </p>
          <a
            href="#booking"
            className="inline-block bg-slate-900 text-white px-6 py-3 rounded-lg hover:scale-105 transition"
          >
            Book Service
          </a>
        </motion.div>

        <motion.img
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c"
          alt="Car Workshop"
          className="rounded-lg shadow w-full h-[220px] sm:h-[300px] object-cover"
        />
      </div>
    </section>
  );
}

// ================================
// Services (Hover + Scroll Animation)
// ================================
const services = [
  { title: "Paint Touch-Up", desc: "Minor scratches & spot painting" },
  { title: "Paintless Dent Removal", desc: "Remove dents without repaint" },
  { title: "Full Car Painting", desc: "Complete repaint same or new color" },
  { title: "Color Change / Wrap", desc: "Vinyl wrap & color transformation" },
  { title: "Rubbing & Polish", desc: "Restore shine & remove swirl marks" },
  { title: "Model Change & Customization", desc: "Body kits & modifications" },
];

function Services() {
  return (
    <section id="services" className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-10">Our Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="border rounded-xl p-6 hover:shadow-xl hover:-translate-y-1 transition"
            >
              <h3 className="text-lg sm:text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-gray-600 text-sm">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ================================
// Booking Form (Mobile Friendly)
// ================================
function BookingForm() {
  return (
    <section id="booking" className="bg-gray-50 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto px-4 sm:px-6"
      >
        <h2 className="text-2xl sm:text-3xl font-bold mb-6">Book a Service</h2>
        <form className="space-y-4">
          <input className="w-full border p-3 rounded text-sm" placeholder="Full Name" />
          <input className="w-full border p-3 rounded text-sm" placeholder="Phone / WhatsApp" />
          <input type="date" className="w-full border p-3 rounded text-sm" />
          <textarea
            className="w-full border p-3 rounded text-sm"
            placeholder="Car model, color, issue details"
          />
          <button
            type="submit"
            className="w-full sm:w-auto bg-slate-900 text-white px-8 py-3 rounded-lg hover:scale-105 transition"
          >
            Submit Booking
          </button>
        </form>
      </motion.div>
    </section>
  );
}

// ================================
// Gallery (Responsive Grid + Animation)
// ================================
function Gallery() {
  return (
    <section id="gallery" className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8">Before & After</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <motion.img
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              src={`https://images.unsplash.com/photo-1502877338535-766e1452684a?sig=${i}`}
              alt="work"
              className="rounded-lg shadow object-cover h-56 w-full"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ================================
// Footer
// ================================
function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <p className="font-semibold">Doha Auto Workshop</p>
        <p className="text-sm text-gray-400 mt-1">
          Denting • Painting • Wrap • Polish • Customization
        </p>
        <p className="text-sm text-gray-400 mt-2">
          Call / WhatsApp: +974 XXXXXXXX
        </p>
      </div>
    </footer>
  );
}

// ================================
// App
// ================================
export default function App() {
  return (
    <div className="min-h-screen flex flex-col text-slate-800">
      <Header />
      <Hero />
      <Services />
      <BookingForm />
      <Gallery />
      <Footer />
    </div>
  );
}
