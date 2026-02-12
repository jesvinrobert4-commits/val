"use client";

import { useEffect, useState } from "react";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function Hero() {
    const [hearts, setHearts] = useState<{ id: number; left: number; fontSize: number; duration: number; delay: number; x: number }[]>([]);

    useEffect(() => {
        setHearts(Array.from({ length: 15 }, (_, i) => ({
            id: i,
            left: Math.random() * 100,
            fontSize: Math.random() * 20 + 10,
            duration: Math.random() * 5 + 5,
            delay: Math.random() * 5,
            x: Math.random() * 100 - 50
        })));
    }, []);

    const scrollToNext = () => {
        const nextSection = document.getElementById("our-beginning");
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-cream-bg via-pink-50 to-cream-bg text-center px-4">
            {/* Floating Hearts Background */}
            <div className="absolute inset-0 pointer-events-none">
                {hearts.map((heart) => (
                    <motion.div
                        key={heart.id}
                        initial={{ y: "100vh", opacity: 0 }}
                        animate={{
                            y: "-10vh",
                            opacity: [0, 1, 0],
                            x: heart.x
                        }}
                        transition={{
                            duration: heart.duration,
                            repeat: Infinity,
                            delay: heart.delay,
                            ease: "linear"
                        }}
                        className="absolute text-soft-pink"
                        style={{
                            left: `${heart.left}%`,
                            fontSize: `${heart.fontSize}px`
                        }}
                    >
                        ❤
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="z-10"
            >
                <span className="text-love-red text-xl md:text-2xl font-handwriting mb-4 block">
                    Happy Valentine's Day 2025
                </span>
                <h1 className="text-5xl md:text-7xl font-serif text-deep-red mb-6 drop-shadow-sm">
                    Jesvin & Sandra <span className="text-love-red">❤️</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-700 font-light mb-8 max-w-lg mx-auto">
                    A love story written in the stars, sealed with a promise, and celebrated forever.
                </p>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={scrollToNext}
                    className="px-8 py-3 bg-love-red text-white rounded-full text-lg font-medium shadow-lg hover:bg-deep-red transition-colors flex items-center gap-2 mx-auto"
                >
                    Start Our Journey <Heart className="w-5 h-5 fill-current" />
                </motion.button>
            </motion.div>

            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 text-love-red/50"
            >
                <span className="text-sm">Scroll Down</span>
            </motion.div>
        </section>
    );
}
