import { PhoneCall } from "lucide-react";
import { motion } from "framer-motion";

const services = [
    { title: "Paint Touch-Up", desc: "Minor scratches & spot painting to restore your vehicle's exterior and maintain its appearance.", img: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=500&auto=format&fit=crop&q=60" },
    { title: "Paintless Dent Removal", desc: "Remove dents without the need for repainting, preserving your car's original finish.", img: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=500&auto=format&fit=crop&q=60" },
    { title: "Full Car Painting", desc: "Complete repainting service in the same or new color to refresh or customize your vehicle.", img: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=500&auto=format&fit=crop&q=60" },
    { title: "Color Change / Wrap", desc: "Vinyl wraps and color transformations for a brand-new look with protection.", img: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=500&auto=format&fit=crop&q=60" },
    { title: "Rubbing & Polish", desc: "Restore shine and eliminate swirl marks for a flawless, glossy finish.", img: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=500&auto=format&fit=crop&q=60" },
    { title: "Model Change & Customization", desc: "Add body kits and make modifications for a personalized vehicle style.", img: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=500&auto=format&fit=crop&q=60" },
];

// Animation variants
const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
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

export default function Services() {
    return (
        <section className="max-w-7xl mx-auto px-6 py-12">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex flex-col md:flex-row justify-between mb-10"
            >
                <div className="max-w-xl">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Our Auto Repair <br /> Services
                    </h2>
                    <p className="text-gray-700 text-sm">
                        At our auto repair center, we provide a wide range of specialized services to keep your vehicle
                        looking its best and running smoothly. From paint touch-ups to complete customizations, our expert
                        technicians ensure high-quality workmanship and customer satisfaction.
                    </p>
                </div>

                <div className="mt-4">
                    <motion.button
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                        whileHover={{
                            scale: 1.08,
                            boxShadow: "0 15px 30px rgba(139, 92, 246, 0.45)", // purple glow like quote btn
                        }}
                        whileTap={{ scale: 0.95 }}
                        className="
            flex items-center gap-3
            bg-purple-500 hover:bg-purple-600
            text-white font-semibold
            px-12 py-4
            rounded-full
            shadow-lg
            transition-shadow duration-300
        "
                    >
                        <PhoneCall size={20} />
                        Call Us Now
                    </motion.button>
                </div>



            </motion.div>

            {/* Services Grid */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-4 gap-8"
            >
                {services.map(({ title, desc, img }) => (
                    <motion.div
                        key={title}
                        variants={cardVariants}
                        whileHover={{ y: -8 }}
                        className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow overflow-hidden cursor-pointer"
                    >
                        {/* Image */}
                        <div className="overflow-hidden">
                            <motion.img
                                src={img}
                                alt={title}
                                className="w-full h-44 object-cover"
                                whileHover={{ scale: 1.08 }}
                                transition={{ duration: 0.4 }}
                            />
                        </div>

                        {/* Content */}
                        <div className="p-3">
                            <h3 className="text-sm font-semibold text-gray-900 mb-2">
                                {title}
                            </h3>
                            <p className="text-gray-700 text-sm line-clamp-2">{desc}</p>
                            <button className="mt-3 text-purple-500 hover:text-blue-800 text-sm font-semibold">
                                More Details &gt;
                            </button>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
