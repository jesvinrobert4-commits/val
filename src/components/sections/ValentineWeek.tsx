"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X } from 'lucide-react';

const days = [
    {
        day: 'Rose Day',
        date: 'Feb 7, 2026',
        description: 'Beginning of love with a beautiful rose.',
        image: '/images/valentine-rose-day.jpg',
        color: 'bg-red-100',
        textColor: 'text-red-600',
    },
    {
        day: 'Propose Day',
        date: 'Feb 8, 2026',
        description: 'Confessing my feelings to you.',
        image: '/images/valentine-propose-day.jpg',
        color: 'bg-pink-100',
        textColor: 'text-pink-600',
    },
    {
        day: 'Chocolate Day',
        date: 'Feb 9, 2026',
        description: 'Sweet moments like chocolate.',
        image: '/images/valentine-chocolate-day.jpg',
        color: 'bg-amber-100',
        textColor: 'text-amber-700',
    },
    {
        day: 'Teddy Day',
        date: 'Feb 10, 2026',
        description: 'Cuddles and warmth.',
        image: '/images/valentine-teddy-day.jpg',
        color: 'bg-orange-100',
        textColor: 'text-orange-600',
    },
    {
        day: 'Promise Day',
        date: 'Feb 11, 2026',
        description: 'A promise to be together forever.',
        image: '/images/valentine-promise-day.jpg',
        color: 'bg-blue-100',
        textColor: 'text-blue-600',
    },
    {
        day: 'Hug Day',
        date: 'Feb 12, 2026',
        description: 'A tight hug to heal everything.',
        image: '/images/valentine-hug-day.jpg',
        color: 'bg-purple-100',
        textColor: 'text-purple-600',
    },
    {
        day: 'Kiss Day',
        date: 'Feb 13, 2026',
        description: 'Sealing our love with a kiss.',
        image: '/images/valentine-kiss-day.jpg',
        color: 'bg-rose-100',
        textColor: 'text-rose-600',
    },
    {
        day: 'Valentine\'s Day',
        date: 'Feb 14, 2026',
        description: 'The day of love, for you.',
        image: '/images/valentine-day-final.jpg',
        color: 'bg-red-200',
        textColor: 'text-red-700',
    },
];

export default function ValentineWeek() {
    const [selectedDay, setSelectedDay] = useState<typeof days[0] | null>(null);

    return (
        <section className="py-20 bg-white overflow-hidden relative">
            {/* Background decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-10 left-10 text-4xl opacity-20 animate-bounce">🌹</div>
                <div className="absolute bottom-10 right-10 text-4xl opacity-20 animate-pulse">🍫</div>
                <div className="absolute top-1/2 left-1/4 text-3xl opacity-10 animate-spin-slow">🧸</div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-serif text-love-red mb-4">
                        Valentine's Week
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        7 days of love, leading up to our special day.
                        <br />
                        <span className="text-sm text-gray-500">(Click on a card to see the surprise!)</span>
                    </p>
                </motion.div>

                <div className="flex flex-wrap justify-center gap-8">
                    {days.map((day, index) => (
                        <motion.button
                            key={day.day}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            onClick={() => setSelectedDay(day)}
                            className={`w-full sm:w-64 ${day.color} rounded-2xl p-6 shadow-lg flex flex-col items-center text-center transform transition-all duration-300 hover:shadow-2xl border-2 border-white/50 cursor-pointer`}
                        >
                            <div className="bg-white/80 backdrop-blur-sm rounded-lg px-3 py-1 mb-2">
                                <span className={`font-bold ${day.textColor}`}>{day.date}</span>
                            </div>

                            <h3 className={`text-xl font-bold ${day.textColor} mb-2 font-serif`}>
                                {day.day}
                            </h3>
                            <p className="text-gray-700 text-sm italic">
                                {day.description}
                            </p>
                            <div className="mt-4 text-xs text-gray-500 uppercase tracking-wider font-semibold">
                                Click to View
                            </div>
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* Modal for viewing image */}
            <AnimatePresence>
                {selectedDay && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                        onClick={() => setSelectedDay(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            className="bg-white rounded-2xl p-4 max-w-2xl w-full relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setSelectedDay(null)}
                                className="absolute -top-4 -right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors z-50"
                            >
                                <X className="w-6 h-6 text-gray-600" />
                            </button>

                            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden shadow-lg mb-4">
                                <Image
                                    src={selectedDay.image}
                                    alt={selectedDay.day}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            <div className="text-center">
                                <h3 className={`text-2xl font-serif font-bold ${selectedDay.textColor} mb-2`}>
                                    {selectedDay.day}
                                </h3>
                                <p className="text-gray-600 italic">
                                    "{selectedDay.description}"
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
