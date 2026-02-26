import { motion } from "framer-motion";

// Animation variants
const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.2,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" },
    },
};

export default function InfoCards() {
    return (
        <section className="bg-gray-100 px-6 py-6">
            <motion.div
                className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                {/* Card 1 */}
                <motion.div
                    variants={cardVariants}
                    whileHover={{ y: -6 }}
                    className="flex flex-col items-center text-center px-1 rounded-xl p-8 cursor-pointer"
                >
                    <motion.div
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                        className="bg-purple-500 rounded-full p-4 mb-6"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-12 h-12 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3" />
                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={2} />
                        </svg>
                    </motion.div>

                    <h3 className="text-xl font-semibold mb-3 text-gray-900">
                        Expert Diagnostics
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        With over 24 years of experience, our seasoned technicians have encountered and solved countless auto issues.
                    </p>
                </motion.div>

                {/* Card 2 */}
                <motion.div
                    variants={cardVariants}
                    whileHover={{ y: -6 }}
                    className="flex flex-col items-center text-center px-1 rounded-xl p-8 cursor-pointer"
                >
                    <motion.div
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                        className="bg-purple-500 rounded-full p-4 mb-6"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-12 h-12 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-3-3v6" />
                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={2} />
                        </svg>
                    </motion.div>

                    <h3 className="text-xl font-semibold mb-3 text-gray-900">
                        Variety of Services
                    </h3>
                    <p className="text-gray-700 text-sm leading-relaxed">
                        From routine oil changes to complex engine overhauls, our comprehensive range of services covers it all.
                    </p>
                </motion.div>

                {/* Card 3 */}
                <motion.div
                    variants={cardVariants}
                    whileHover={{ y: -6 }}
                    className="flex flex-col items-center text-center px-1 rounded-xl p-8 cursor-pointer"
                >
                    <motion.div
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                        className="bg-purple-500 rounded-full p-4 mb-6"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-12 h-12 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3M4 6h16M4 18h16" />
                        </svg>
                    </motion.div>

                    <h3 className="text-xl font-semibold mb-3 text-gray-900">
                        Cutting-Edge Equipment
                    </h3>
                    <p className="text-gray-700 text-sm leading-relaxed">
                        We use advanced tools and modern technology to ensure your vehicle receives the highest quality care.
                    </p>
                </motion.div>
            </motion.div>
        </section>
    );
}
