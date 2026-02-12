"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const letterContent = `
My Dearest Sandra,

From the moment you walked back into my life on June 3rd, 2024, everything changed for the better. 
Your smile brightens my darkest days, and your laugh is my favorite melody.

Our journey from childhood friends to soulmates has been the greatest adventure of my life.
From that bus trip to Kannur to the day you said yes, every moment with you has been magical.

I want to thank you for being my rock, my best friend, and my greatest love.
Every day with you is a gift I cherish deeply.

I promise to love you, support you, make you laugh, and be by your side through every adventure life brings us.

Forever yours,
Jesvin 💕
`;

export default function LoveLetter() {
    const [displayedText, setDisplayedText] = useState("");
    const [startTyping, setStartTyping] = useState(false);

    useEffect(() => {
        if (startTyping && displayedText.length < letterContent.length) {
            const timeout = setTimeout(() => {
                setDisplayedText(letterContent.slice(0, displayedText.length + 1));
            }, 50); // Typing speed
            return () => clearTimeout(timeout);
        }
    }, [displayedText, startTyping]);

    return (
        <section className="py-20 px-4 bg-cream-bg flex justify-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                onViewportEnter={() => setStartTyping(true)}
                className="max-w-2xl w-full bg-white p-8 md:p-12 rounded-sm shadow-2xl relative"
                style={{
                    backgroundImage: "linear-gradient(#e1e1e1 1px, transparent 1px)",
                    backgroundSize: "100% 2em",
                    lineHeight: "2em",
                }}
            >
                <div className="font-handwriting text-xl md:text-2xl text-gray-800 whitespace-pre-line min-h-[400px]">
                    {displayedText}
                    <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8 }}
                        className="inline-block w-0.5 h-6 bg-deep-red ml-1 align-middle"
                    />
                </div>

                {/* Decorative Tape */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-pink-200/50 rotate-2 backdrop-blur-sm" />
            </motion.div>
        </section>
    );
}
