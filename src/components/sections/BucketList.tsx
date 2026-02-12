"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const bucketList = [
    { id: 1, task: "Travel the whole world together 🌍", completed: false },
    { id: 2, task: "Watch a sunrise on a quiet beach 🌅", completed: false },
    { id: 3, task: "Build our dream home filled with love 🏠", completed: false },
    { id: 4, task: "Learn a new language together 🗣️", completed: false },
    { id: 5, task: "Go on a spontaneous midnight drive 🛣️", completed: false },
    { id: 6, task: "Adopt a pet and name it together 🐾", completed: false },
];

export default function BucketList() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-3xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-cream-bg rounded-3xl p-8 md:p-12 shadow-inner border-t-8 border-love-red relative overflow-hidden"
                >
                    {/* Decorative heart in corner */}
                    <div className="absolute -top-4 -right-4 text-soft-pink/20 text-9xl pointer-events-none transform rotate-12">
                        ❤️
                    </div>

                    <h2 className="text-4xl font-serif text-deep-red text-center mb-10">
                        Our Bucket List
                    </h2>

                    <div className="space-y-4">
                        {bucketList.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center gap-4 bg-white/80 p-4 rounded-xl border border-pink-100 hover:border-love-red/30 transition-colors group"
                            >
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${item.completed ? 'bg-love-red border-love-red text-white' : 'border-gray-200 group-hover:border-soft-pink'}`}>
                                    {item.completed && <CheckCircle2 className="w-5 h-5" />}
                                </div>
                                <span className={`text-lg font-light ${item.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                                    {item.task}
                                </span>
                            </motion.div>
                        ))}
                    </div>

                    <p className="mt-12 text-center text-gray-500 italic font-handwriting text-xl">
                        "Every dream is better because it's with you."
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
