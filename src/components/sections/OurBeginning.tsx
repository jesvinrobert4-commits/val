"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function OurBeginning() {
    return (
        <section id="our-beginning" className="min-h-screen py-20 px-4 flex flex-col items-center bg-white">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl w-full"
            >
                <h2 className="text-4xl md:text-5xl font-serif text-deep-red text-center mb-16">
                    Our Beginning
                </h2>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="space-y-6"
                    >
                        <div className="bg-cream-bg p-8 rounded-2xl shadow-sm border border-pink-100">
                            <span className="inline-block px-3 py-1 bg-soft-pink/20 text-deep-red rounded-full text-sm font-medium mb-4">
                                Childhood Friends (UKG - 4th Std)
                            </span>
                            <h3 className="text-2xl font-serif text-gray-800 mb-4">
                                Where it all began...
                            </h3>
                            <p className="text-gray-600 leading-relaxed font-light">
                                We studied together from UKG to 4th standard. We were just innocent friends back then, sharing classrooms and childhood memories before life took us on different paths for a long time.
                            </p>
                        </div>

                        <div className="bg-cream-bg p-8 rounded-2xl shadow-sm border border-pink-100">
                            <span className="inline-block px-3 py-1 bg-soft-pink/20 text-deep-red rounded-full text-sm font-medium mb-4">
                                The Reconnection (June 3, 2024)
                            </span>
                            <h3 className="text-2xl font-serif text-gray-800 mb-4">
                                A Birthday Text
                            </h3>
                            <p className="text-gray-600 leading-relaxed font-light">
                                After years of silence, everything changed on my 21st birthday. You texted me "Happy Birthday," and that single message sparked a year of sharing reels, late-night talks on Instagram, and becoming best friends again.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center"
                    >
                        {/* AI Generated Couple Portrait */}
                        <div className="relative h-96 md:h-[500px] w-full max-w-md rounded-2xl overflow-hidden shadow-2xl hover:scale-105 transition-transform duration-500">
                            <Image
                                src="/images/ai-couple.jpg"
                                alt="AI Generated Portrait of Us"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                                <p className="text-white text-center font-handwriting text-lg">
                                    Our AI Portrait 💕
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}
