import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function AnimatedMatrix() {
    const [columns, setColumns] = useState<string[][]>([]);

    useEffect(() => {
        // Generate random binary strings for 40 columns and 30 rows
        const cols = Array.from({ length: 40 }).map(() =>
            Array.from({ length: 30 }).map(() => Math.random() > 0.5 ? '1' : '0')
        );
        setColumns(cols);

        // Periodically update some characters to make it feel "alive"
        const interval = setInterval(() => {
            setColumns(prev => prev.map(col =>
                col.map(char => Math.random() > 0.95 ? (char === '1' ? '0' : '1') : char)
            ));
        }, 150);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none flex justify-between" style={{ zIndex: 0 }}>
            {/* Gradient mask to fade out the top and bottom */}
            <div className="absolute inset-0 bg-gradient-to-b from-bg via-transparent to-bg z-10"></div>

            {columns.map((col, i) => (
                <motion.div
                    key={i}
                    className="flex flex-col text-red font-mono text-[0.65rem] opacity-30 whitespace-pre"
                    initial={{ y: -500 }}
                    animate={{ y: 500 }}
                    transition={{
                        duration: 15 + Math.random() * 20,
                        repeat: Infinity,
                        ease: "linear",
                        delay: -Math.random() * 20 // Negative delay so they start at different positions
                    }}
                >
                    {col.map((char, j) => (
                        <span key={j} className={Math.random() > 0.9 ? 'text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]' : ''}>
                            {char}
                        </span>
                    ))}
                </motion.div>
            ))}
        </div>
    );
}
