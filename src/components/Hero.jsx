import { motion } from "framer-motion";
import { Send } from 'lucide-react';

export default function Hero() {
    return (
        <>
            {/* HERO SECTION */}
            <section className="bg-[rgb(27_25_44)] text-white min-h-[calc(100vh-4rem)] flex items-start md:items-center px-6 pt-16 md:pt-0">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                            Reliable Accident Repair <br />
                            <span className="text-purple-400">You Can Trust</span>
                        </h2>

                        <p className="text-gray-300 mb-8 max-w-lg">
                            We specialize in accidental car repair, denting, painting, and regular
                            servicing to get you safely back on the road.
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


                        {/* Stats */}
                        <div className="flex flex-wrap gap-10 mt-12">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                            >
                                <h3 className="text-3xl font-bold">543+</h3>
                                <p className="text-gray-400 text-sm">Projects Completed</p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                            >
                                <h3 className="text-3xl font-bold">98%</h3>
                                <p className="text-gray-400 text-sm">Client Satisfaction</p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.6 }}
                            >
                                <h3 className="text-3xl font-bold">36+</h3>
                                <p className="text-gray-400 text-sm">Expert Technicians</p>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Right Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <img
                            src="https://plus.unsplash.com/premium_photo-1661411119301-8cae0adce9a7?w=500&auto=format&fit=crop&q=60"
                            alt="Car-Repair"
                            className="rounded-xl w-full max-h-[420px] object-cover"
                        />
                    </motion.div>
                </div>
            </section>

            {/* SUPPORTING SECTION */}
            <section className="bg-[rgb(27_25_44)] text-white px-6 pb-16">
                <motion.div
                    className="max-w-6xl mx-auto"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <hr className="border-gray-700 mb-8" />

                    <h2 className="text-xl md:text-2xl font-medium text-gray-300 max-w-4xl leading-relaxed">
                        Based on our <span className="text-white font-semibold">40+ years of experience</span>,
                        we guarantee top-notch service for every vehicle that comes through our doors.
                    </h2>
                </motion.div>

                <div className="max-w-6xl mx-auto mt-10 flex flex-wrap gap-8 justify-center bg-white"></div>
            </section>
        </>
    );
}
