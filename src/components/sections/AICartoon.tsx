"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AICartoon() {
    return (
        <section className="min-h-screen py-20 px-4 bg-gradient-to-b from-soft-pink/20 to-white flex items-center">
            <div className="max-w-6xl mx-auto w-full">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-serif text-deep-red text-center mb-6"
                >
                    AI Cartoon Us
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center text-gray-600 mb-16 max-w-2xl mx-auto"
                >
                    Bringing our love story to life through AI-generated art 🎨💕
                </motion.p>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* First AI Cartoon */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="relative group"
                    >
                        <div className="relative h-96 md:h-[500px] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-pink-100 to-purple-100 p-4">
                            <div className="relative h-full w-full rounded-2xl overflow-hidden ring-4 ring-white/50">
                                <Image
                                    src="/images/ai-cartoon-1.jpg"
                                    alt="AI Cartoon of Us - Style 1"
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        </div>
                        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white px-6 py-2 rounded-full shadow-lg">
                            <p className="font-handwriting text-deep-red text-lg">Our Love Story 💕</p>
                        </div>
                    </motion.div>

                    {/* Second AI Cartoon */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="relative group"
                    >
                        <div className="relative h-96 md:h-[500px] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-orange-100 to-pink-100 p-4">
                            <div className="relative h-full w-full rounded-2xl overflow-hidden ring-4 ring-white/50">
                                <Image
                                    src="/images/ai-cartoon-2.jpg"
                                    alt="AI Cartoon of Us - Style 2"
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        </div>
                        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white px-6 py-2 rounded-full shadow-lg">
                            <p className="font-handwriting text-deep-red text-lg">Forever Together 💑</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
