"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function Proposal() {
    const [accepted, setAccepted] = useState(false);

    const handleAccept = () => {
        setAccepted(true);
        const duration = 15 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval: any = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({
                ...defaults, particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
            });
            confetti({
                ...defaults, particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
            });
        }, 250);
    };

    return (
        <section className="min-h-screen py-20 px-4 flex flex-col items-center justify-center bg-gradient-to-t from-pink-200 to-cream-bg text-center">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                className="space-y-8"
            >
                <h2 className="text-5xl md:text-7xl font-handwriting text-deep-red mb-8">
                    {accepted ? "Yay! I Love You Sandra! 💖" : "Sandra, will you be my Valentine? 💍❤️"}
                </h2>

                {!accepted ? (
                    <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleAccept}
                            className="px-10 py-4 bg-love-red text-white rounded-full text-xl font-bold shadow-lg hover:bg-deep-red transition-all"
                        >
                            YES 😍
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleAccept}
                            className="px-10 py-4 bg-white text-love-red border-2 border-love-red rounded-full text-xl font-bold shadow-lg hover:bg-pink-50 transition-all"
                        >
                            OF COURSE YES 💖
                        </motion.button>
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-2xl text-gray-700 font-serif"
                    >
                        Best decision ever! See you soon! 😘
                    </motion.div>
                )}
            </motion.div>
        </section>
    );
}
