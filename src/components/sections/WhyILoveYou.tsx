"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const reasons = [
    "Your beautiful smile that lights up my world ✨",
    "The way you care for everyone around you 🥺",
    "How you always know how to make me laugh 😂",
    "Your kindness and gentle heart ❤️",
    "The way you look at me like I'm the only one 👀",
    "Your amazing cooking (mostly) 🍝",
    "Because you are my best friend 👫",
    "Because loving you is the easiest thing I've ever done 💖",
];

export default function WhyILoveYou() {
    return (
        <section className="py-20 px-4 bg-white">
            <div className="max-w-4xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-serif text-deep-red text-center mb-16"
                >
                    Why I Love You
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-6">
                    {reasons.map((reason, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center space-x-4 p-4 rounded-lg hover:bg-pink-50 transition-colors"
                        >
                            <Heart className="w-6 h-6 text-love-red fill-current flex-shrink-0" />
                            <span className="text-lg text-gray-700 font-medium">{reason}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
