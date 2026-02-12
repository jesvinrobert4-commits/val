"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Mail, MailOpen, X } from "lucide-react";

interface Envelope {
    id: number;
    title: string;
    message: string;
    color: string;
}

const envelopes: Envelope[] = [
    {
        id: 1,
        title: "Open when you miss me",
        message: "I miss you too! Just remember that I'm always only a text away, and my heart is always with you. Close your eyes and feel my hug. ❤️",
        color: "bg-red-400",
    },
    {
        id: 2,
        title: "Open when you're sad",
        message: "Hey beautiful, please don't be sad. You have the most wonderful smile, and I'd do anything to see it right now. Remember our trip to Kannur? We were so happy! Think of that. 🌟",
        color: "bg-blue-400",
    },
    {
        id: 3,
        title: "Open when you need a laugh",
        message: "Remember that time we were studying together in school and got into trouble for whispering? Or how we share those silly reels every day? You're my favorite person to laugh with! 😂",
        color: "bg-yellow-400",
    },
    {
        id: 4,
        title: "Open when you're proud",
        message: "I am your biggest fan! Whatever you've achieved today, I knew you could do it. You're so talented and hardworking. I'm so lucky to be by your side. ✨",
        color: "bg-green-400",
    },
];

export default function OpenWhenEnvelopes() {
    const [selectedId, setSelectedId] = useState<number | null>(null);

    return (
        <section className="py-20 bg-pink-50/50 px-4 overflow-hidden">
            <div className="max-w-5xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-serif text-deep-red text-center mb-16"
                >
                    Open When...
                </motion.h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {envelopes.map((envelope) => (
                        <motion.div
                            key={envelope.id}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSelectedId(envelope.id)}
                            className="cursor-pointer"
                        >
                            <div className={`${envelope.color} p-8 rounded-2xl shadow-lg flex flex-col items-center justify-center text-white h-64 text-center transform hover:-rotate-2 transition-transform`}>
                                <Mail className="w-12 h-12 mb-4" />
                                <h3 className="text-xl font-handwriting font-bold leading-tight">
                                    {envelope.title}
                                </h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedId && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                        onClick={() => setSelectedId(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.8, y: 50, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.8, y: 50, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-lg w-full relative"
                        >
                            <button
                                onClick={() => setSelectedId(null)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <div className={`h-24 ${envelopes.find(e => e.id === selectedId)?.color} flex items-center justify-center text-white`}>
                                <MailOpen className="w-10 h-10" />
                            </div>

                            <div className="p-8 md:p-12 text-center">
                                <h3 className="text-2xl font-serif text-deep-red mb-6">
                                    {envelopes.find(e => e.id === selectedId)?.title}
                                </h3>
                                <p className="text-gray-700 leading-relaxed font-light text-lg italic">
                                    "{envelopes.find(e => e.id === selectedId)?.message}"
                                </p>
                                <div className="mt-8 pt-8 border-t border-pink-50 flex justify-center">
                                    <span className="text-love-red text-2xl">❤️❤️❤️</span>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
