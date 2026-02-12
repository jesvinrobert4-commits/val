"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const memories = [
    {
        id: 1,
        title: "Reunited",
        date: "July 5, 2025",
        description: "Met for the first time after a long year gap. The moment we saw each other again.",
        image: "/images/memory-1.jpg",
        color: "bg-pink-100",
    },
    {
        id: 2,
        title: "Kannur Trip",
        date: "July 6, 2025",
        description: "Our first travel together to Kannur by bus. A journey I'll never forget.",
        image: "/images/memory-2.jpg",
        color: "bg-red-100",
    },
    {
        id: 3,
        title: "The Confession",
        date: "September 10, 2025",
        description: "I finally gathered the courage to confess my feelings for you.",
        image: "/images/memory-3.jpg",
        color: "bg-orange-100",
    },
    {
        id: 4,
        title: "She Said Yes!",
        date: "September 18, 2025",
        description: "The day you confirmed your feelings and we officially started our journey.",
        image: "/images/memory-4.jpg",
        color: "bg-purple-100",
    },
];

export default function GrowingTogether() {
    const containerRef = useRef(null);

    return (
        <section className="min-h-screen py-20 px-4 bg-cream-bg">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-serif text-deep-red text-center mb-16"
                >
                    Growing Together
                </motion.h2>

                <div
                    ref={containerRef}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {memories.map((memory, index) => (
                        <motion.div
                            key={memory.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className={`relative rounded-xl overflow-hidden shadow-lg h-80 cursor-pointer group ${memory.color}`}
                        >
                            {/* Background Image or Gradient */}
                            {memory.image ? (
                                <Image
                                    src={memory.image}
                                    alt={memory.title}
                                    fill
                                    className="object-cover"
                                />
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center text-deep-red/30 font-bold text-4xl opacity-20 group-hover:opacity-10 transition-opacity">
                                    {memory.id}
                                </div>
                            )}

                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                            <div className="absolute bottom-0 left-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform">
                                <span className="text-xs font-medium uppercase tracking-wider bg-white/20 px-2 py-1 rounded backdrop-blur-sm">
                                    {memory.date}
                                </span>
                                <h3 className="text-xl font-bold mt-2 mb-1">{memory.title}</h3>
                                <p className="text-sm text-gray-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    {memory.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
