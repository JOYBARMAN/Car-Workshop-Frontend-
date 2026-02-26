import { motion } from "framer-motion";
import { Send } from 'lucide-react';

export default function About() {
    return (
        <div className="bg-gray-100">
            <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-12">

                {/* Left Text Content */}
                <motion.div
                    className="md:w-1/2"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className="text-4xl mb-6 font-bold text-gray-900 ">About Us</h2>
                    <p className="text-gray-700 mb-6 leading-relaxed text-sm md:text-base">
                        Choosing our auto service center means choosing a team of highly skilled and experienced technicians
                        dedicated to providing the best possible service for your vehicle. We pride ourselves on our
                        commitment to quality, using only the highest quality parts and cutting-edge diagnostic tools to
                        keep your car running at its best. With transparent pricing and exceptional customer service,
                        we strive to exceed your expectations every time you visit us.
                    </p>
                    <motion.button
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                        whileHover={{ scale: 1.08, boxShadow: "0 15px 30px rgba(139, 92, 246, 0.45)" }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-purple-500 px-8 py-3 rounded-full font-medium hover:bg-purple-600 text-white transition-shadow duration-300 shadow-lg flex items-center justify-center gap-2"
                    >
                        Request a Quote <Send size={18} />
                    </motion.button>
                </motion.div>

                {/* Right Image with Play Button */}
                <motion.div
                    className="md:w-1/2 relative cursor-pointer rounded-lg overflow-hidden shadow-lg"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    whileHover={{ scale: 1.03 }}
                >
                    <img
                        src="https://plus.unsplash.com/premium_photo-1661411119301-8cae0adce9a7?w=800&auto=format&fit=crop&q=80"
                        alt="Mechanic working on car"
                        className="w-full h-auto object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-blue-600 bg-opacity-80 rounded-full flex items-center justify-center hover:bg-blue-700 transition">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-8 h-8 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 12l-6.504 3.752V8.248L14.752 12z" />
                            </svg>
                        </div>
                    </div>
                </motion.div>
            </section>
        </div>
    );
}
