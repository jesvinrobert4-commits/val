"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const photos = [
    {
        id: 1,
        caption: "Our Bus Trip to Kannur 🚌",
        color: "bg-blue-100",
        rotation: -5,
    },
    {
        id: 2,
        caption: "Shopping Spree 🛍️",
        color: "bg-pink-100",
        rotation: 3,
    },
    {
        id: 3,
        caption: "First Meeting after 1 Year",
        color: "bg-green-100",
        rotation: -2,
    },
    {
        id: 4,
        caption: "Just Us ❤️",
        color: "bg-yellow-100",
        rotation: 6,
    },
    {
        id: 5,
        caption: "Travel Buddies 🌍",
        color: "bg-purple-100",
        rotation: -4,
    },
    {
        id: 6,
        caption: "Our Special Moment 💕",
        color: "bg-rose-100",
        rotation: 2,
    },
];

export default function PolaroidGallery() {
    const containerRef = useRef(null);

    return (
        <section className="py-20 bg-cream-bg overflow-hidden">
            <div className="max-w-6xl mx-auto px-4">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-serif text-deep-red text-center mb-16"
                >
                    Our Memories
                </motion.h2>

                <div
                    ref={containerRef}
                    className="relative h-[600px] w-full border-4 border-dashed border-pink-200 rounded-3xl bg-white/50 flex flex-wrap justify-center items-center content-center gap-8 p-8"
                >
                    <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                        <span className="text-6xl font-handwriting text-deep-red -rotate-12">Drag us around!</span>
                    </div>

                    {photos.map((photo, index) => (
                        <motion.div
                            key={photo.id}
                            drag
                            dragConstraints={containerRef}
                            whileHover={{ scale: 1.1, zIndex: 50, rotate: 0 }}
                            whileTap={{ cursor: "grabbing" }}
                            initial={{ opacity: 0, y: 50, rotate: photo.rotation }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative bg-white p-3 pb-12 shadow-xl w-60 md:w-64 cursor-grab transform rotate-[${photo.rotation}deg] hover:shadow-2xl transition-shadow`}
                            style={{ rotate: photo.rotation }}
                        >
                            {/* Photo */}
                            <div className={`h-48 w-full ${photo.color} relative overflow-hidden flex items-center justify-center`}>
                                <Image
                                    src={`/images/polaroid-${photo.id}.jpg`}
                                    alt={photo.caption}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Caption */}
                            <div className="absolute bottom-3 left-0 right-0 text-center font-handwriting text-xl text-gray-700 px-2">
                                {photo.caption}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
