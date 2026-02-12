"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Flower2, Trash2, Heart } from "lucide-react";

interface Flower {
    id: string;
    emoji: string;
    name: string;
    color: string;
}

const availableFlowers: Flower[] = [
    { id: "rose", emoji: "🌹", name: "Rose", color: "text-red-500" },
    { id: "tulip", emoji: "🌷", name: "Tulip", color: "text-pink-400" },
    { id: "sunflower", emoji: "🌻", name: "Sunflower", color: "text-yellow-500" },
    { id: "cherry", emoji: "🌸", name: "Cherry Blossom", color: "text-pink-300" },
    { id: "hibiscus", emoji: "🌺", name: "Hibiscus", color: "text-red-400" },
    { id: "daisy", emoji: "🌼", name: "Daisy", color: "text-yellow-300" },
];

export default function BouquetCreator() {
    const [selectedFlowers, setSelectedFlowers] = useState<{ id: number; flower: Flower; x: number; y: number; rotate: number }[]>([]);

    const addFlower = (flower: Flower) => {
        const newFlower = {
            id: Date.now(),
            flower,
            x: (Math.random() - 0.5) * 60, // Scatters within the bouquet area
            y: (Math.random() - 0.5) * 40,
            rotate: (Math.random() - 0.5) * 45,
        };
        setSelectedFlowers([...selectedFlowers, newFlower]);
    };

    const clearBouquet = () => setSelectedFlowers([]);

    return (
        <section className="py-20 bg-white px-4 overflow-hidden">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-serif text-deep-red mb-4">Pick Flowers for Me 💐</h2>
                    <p className="text-gray-600 font-light">Choose your favorite flowers to build a digital bouquet just for you.</p>
                </motion.div>

                <div className="grid md:grid-cols-[1fr,300px] gap-12 items-center">
                    {/* Bouquet Display Area */}
                    <div className="relative h-96 bg-pink-50/30 rounded-full border-4 border-dashed border-pink-100 flex items-center justify-center">
                        {/* Wrapper/Vase image if we had one, but let's use a stylized div */}
                        <div className="absolute bottom-10 w-32 h-40 bg-pink-200/40 rounded-b-2xl rounded-t-lg border-2 border-pink-300 z-0 flex items-end justify-center pb-4">
                            <Heart className="text-white w-8 h-8 opacity-50" />
                        </div>

                        <AnimatePresence>
                            {selectedFlowers.map((item) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ scale: 0, opacity: 0, y: 50 }}
                                    animate={{ scale: 1, opacity: 1, y: item.y - 40, x: item.x }}
                                    exit={{ scale: 0, opacity: 0 }}
                                    className="absolute text-6xl pointer-events-none drop-shadow-md"
                                    style={{ rotate: item.rotate }}
                                >
                                    {item.flower.emoji}
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {selectedFlowers.length === 0 && (
                            <p className="text-pink-300 font-handwriting text-2xl z-10">Select flowers below...</p>
                        )}
                    </div>

                    {/* Selection Menu */}
                    <div className="space-y-6">
                        <h3 className="text-xl font-serif text-gray-700 border-b pb-2">Available Flowers</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {availableFlowers.map((flower) => (
                                <motion.button
                                    key={flower.id}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => addFlower(flower)}
                                    className="flex flex-col items-center p-4 bg-cream-bg rounded-2xl border border-pink-50 hover:border-love-red/30 transition-shadow shadow-sm"
                                >
                                    <span className="text-4xl mb-2">{flower.emoji}</span>
                                    <span className="text-xs font-medium uppercase tracking-wider text-gray-500">{flower.name}</span>
                                </motion.button>
                            ))}
                        </div>

                        <div className="pt-4 flex gap-4">
                            <button
                                onClick={clearBouquet}
                                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 border-pink-100 text-gray-500 hover:bg-pink-50 transition-colors"
                                disabled={selectedFlowers.length === 0}
                            >
                                <Trash2 className="w-4 h-4" /> Reset
                            </button>
                        </div>
                    </div>
                </div>

                {selectedFlowers.length > 5 && (
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center mt-12 font-handwriting text-3xl text-love-red"
                    >
                        A beautiful bouquet for a beautiful person! ❤️
                    </motion.p>
                )}
            </div>
        </section>
    );
}
