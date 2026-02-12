"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

export default function NightSky() {
    const [stars, setStars] = useState<{ id: number; top: number; left: number; size: number; duration: number }[]>([]);

    useEffect(() => {
        const newStars = Array.from({ length: 100 }, (_, i) => ({
            id: i,
            top: Math.random() * 100,
            left: Math.random() * 100,
            size: Math.random() * 3 + 1,
            duration: Math.random() * 3 + 2,
        }));
        setStars(newStars);
    }, []);

    return (
        <section className="relative min-h-[60vh] py-20 bg-[#050510] overflow-hidden flex flex-col items-center justify-center">
            {/* Starry Background */}
            <div className="absolute inset-0 pointer-events-none">
                {stars.map((star) => (
                    <motion.div
                        key={star.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{
                            duration: star.duration,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: Math.random() * 5,
                        }}
                        className="absolute bg-white rounded-full shadow-[0_0_5px_rgba(255,255,255,0.8)]"
                        style={{
                            top: `${star.top}%`,
                            left: `${star.left}%`,
                            width: `${star.size}px`,
                            height: `${star.size}px`,
                        }}
                    />
                ))}
            </div>

            {/* Shooting Star */}
            <motion.div
                initial={{ x: "-10vw", y: "10vh", opacity: 0 }}
                animate={{ x: "110vw", y: "80vh", opacity: [0, 1, 1, 0] }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    repeatDelay: 8,
                    ease: "linear",
                }}
                className="absolute w-40 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent rotate-[35deg] pointer-events-none"
            />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative z-10 text-center px-4"
            >
                <Sparkles className="w-12 h-12 text-yellow-200 mb-6 mx-auto animate-pulse" />
                <h2 className="text-3xl md:text-5xl font-serif text-white mb-6 tracking-wide">
                    The Sky on September 10, 2025
                </h2>
                <p className="text-xl md:text-2xl text-blue-100 font-handwriting max-w-2xl mx-auto leading-relaxed">
                    "The night I finally told you how I felt... The stars were watching, and the universe seemed to hold its breath. It was the most beautiful night of my life."
                </p>
                <div className="mt-10 flex items-center justify-center gap-4">
                    <div className="h-[1px] w-12 bg-blue-300" />
                    <span className="text-blue-200 uppercase tracking-widest text-sm font-medium">Under the same stars</span>
                    <div className="h-[1px] w-12 bg-blue-300" />
                </div>
            </motion.div>
        </section>
    );
}
