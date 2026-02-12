"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function TimeTogether() {
    const [time, setTime] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    useEffect(() => {
        const startDate = new Date("2024-06-03T00:00:00");

        const interval = setInterval(() => {
            const now = new Date();
            const difference = now.getTime() - startDate.getTime();

            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((difference / 1000 / 60) % 60);
            const seconds = Math.floor((difference / 1000) % 60);

            setTime({ days, hours, minutes, seconds });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="py-20 bg-pink-50 flex flex-col items-center justify-center text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="text-3xl md:text-4xl font-serif text-deep-red mb-8">
                    Falling in love for...
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12">
                    <TimeUnit value={time.days} label="Days" />
                    <TimeUnit value={time.hours} label="Hours" />
                    <TimeUnit value={time.minutes} label="Minutes" />
                    <TimeUnit value={time.seconds} label="Seconds" />
                </div>

                <p className="mt-8 text-lg text-gray-600 font-handwriting">
                    ...and counting ❤️
                </p>
            </motion.div>
        </section>
    );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
    return (
        <div className="flex flex-col items-center">
            <div className="bg-white w-24 h-24 md:w-32 md:h-32 rounded-full shadow-md flex items-center justify-center mb-2 border-2 border-soft-pink">
                <span className="text-3xl md:text-4xl font-bold text-love-red tabular-nums">
                    {value}
                </span>
            </div>
            <span className="text-gray-500 font-medium uppercase tracking-wide text-sm">
                {label}
            </span>
        </div>
    );
}
