import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
    {
        id: 1,
        name: "Shan Williams",
        location: "Newport Beach, CA",
        img: "https://randomuser.me/api/portraits/men/32.jpg",
        review:
            "The team was friendly and knowledgeable, and they were able to diagnose and fix the issue quickly and affordably. I appreciated the pricing and the clear communication throughout the process. I would definitely recommend to anyone.",
    },
    {
        id: 2,
        name: "Shan Williams",
        location: "Newport Beach, CA",
        img: "https://randomuser.me/api/portraits/men/65.jpg",
        review:
            "The team was friendly and knowledgeable, and they were able to diagnose and fix the issue quickly and affordably. I appreciated the pricing and the clear communication throughout the process. I would definitely recommend to anyone.",
    },
    {
        id: 3,
        name: "Shan Williams",
        location: "Newport Beach, CA",
        img: "https://randomuser.me/api/portraits/men/12.jpg",
        review:
            "The team was friendly and knowledgeable, and they were able to diagnose and fix the issue quickly and affordably. I appreciated the pricing and the clear communication throughout the process. I would definitely recommend to anyone.",
    },
];

export default function Testimonials() {
    return (
        <section className="max-w-7xl mx-auto px-6 py-16 text-center">
            <h2 className="text-2xl md:text-3xl font-semibold mb-10 text-gray-900">
                What Our Happy Client Says <br /> About Our Services
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonials.map(({ id, name, location, img, review }) => (
                    <motion.div
                        key={id}
                        className="bg-gray-100 rounded-lg p-6 shadow-lg flex flex-col items-center"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: id * 0.2 }}
                    >
                        <img
                            src={img}
                            alt={name}
                            className="w-20 h-20 rounded-full mb-4 object-cover"
                        />
                        <h3 className="font-semibold text-gray-900">{name}</h3>
                        <p className="text-gray-600 text-sm mb-2">{location}</p>
                        <div className="flex space-x-1 mb-4">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={10} className="text-blue-600" />
                            ))}
                        </div>
                        <p className="text-gray-700 text-sm">{review}</p>
                    </motion.div>
                ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center gap-6 mt-12">
                <button
                    aria-label="Previous testimonials"
                    className="text-gray-500 hover:text-blue-600 transition"
                >
                    <ChevronLeft size={24} />
                </button>
                <button
                    aria-label="Next testimonials"
                    className="text-blue-600 hover:text-blue-800 transition"
                >
                    <ChevronRight size={24} />
                </button>
            </div>
        </section>
    );
}
