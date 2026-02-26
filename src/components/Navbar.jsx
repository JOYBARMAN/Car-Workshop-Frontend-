import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import logo from "../assets/logo.png";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* Navbar */}
            <motion.nav
                initial={false}
                animate={{ y: 0 }}
                className="w-full h-16 bg-[rgb(27_25_44)] flex items-center sticky top-0 z-50"
            >
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between">

                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2">
                            <img
                                src={logo}
                                alt="Auto Service Logo"
                                className="w-9 h-9 rounded-full object-contain"
                            />
                            <h1 className="text-lg font-bold text-white leading-none">
                                <span className="text-purple-400">Auto</span> Service
                            </h1>
                        </Link>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center gap-6 text-sm font-semibold">
                            <Link to="/" className="text-white hover:text-purple-400">Home</Link>
                            <Link to="/about" className="text-white hover:text-purple-400">About</Link>
                            <Link to="/services" className="text-white hover:text-purple-400">Services</Link>
                            <Link to="/accessories" className="text-white hover:text-purple-400">Accessories</Link>
                        </div>

                        {/* Auth */}
                        <div className="hidden md:flex items-center gap-4">
                            <Link to="/login" className="text-white hover:text-purple-400">Sign in</Link>
                            <Link
                                to="/register"
                                className="border border-purple-400 px-4 py-1 rounded-md text-white hover:bg-purple-400 transition"
                            >
                                Sign up
                            </Link>
                        </div>

                        {/* Mobile Toggle */}
                        <motion.button
                            whileTap={{ scale: 0.9 }}
                            className="md:hidden text-white"
                            onClick={() => setOpen(!open)}
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </motion.button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="md:hidden bg-[rgb(27_25_44)] overflow-hidden"
                    >
                        <div className="px-4 py-4 space-y-3">
                            <Link to="/" className="block text-white hover:text-purple-400">Home</Link>
                            <Link to="/about" className="block text-white hover:text-purple-400">About</Link>
                            <Link to="/services" className="block text-white hover:text-purple-400">Services</Link>
                            <Link to="/accessories" className="block text-white hover:text-purple-400">Accessories</Link>

                            <hr className="border-gray-600 my-2" />

                            <Link
                                to="/login"
                                className="block text-center border border-white/30 py-2 rounded-md text-white hover:bg-white/10 transition"
                            >
                                Sign in
                            </Link>

                            <Link
                                to="/register"
                                className="block text-center bg-purple-500 py-2 rounded-md text-white hover:bg-purple-600 transition"
                            >
                                Sign up
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <hr className="border-gray-700" />
        </>
    );
}
