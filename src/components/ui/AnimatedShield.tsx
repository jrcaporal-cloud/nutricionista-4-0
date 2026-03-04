import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { Lock, FileWarning, Fingerprint, EyeOff } from 'lucide-react';

export function AnimatedShield({ className }: { className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    // The shield consists of 3 pieces joining together
    const shieldPieces = [
        { path: "M 100 20 L 100 130 C 100 190 50 250 50 250 C 50 250 20 200 20 130 L 20 50 Z", color: "#ef4444", delay: 0 },
        { path: "M 100 20 L 100 130 C 100 190 150 250 150 250 C 150 250 180 200 180 130 L 180 50 Z", color: "#f87171", delay: 0.2 },
        { path: "M 50 20 L 150 20 L 100 80 Z", color: "#fca5a5", delay: 0.4 } // top cover/crest
    ];

    return (
        <div ref={ref} className={cn("relative w-full max-w-sm mx-auto h-[350px] flex items-center justify-center py-8", className)}>

            {/* The assembled shield SVG */}
            <div className="absolute inset-0 flex items-center justify-center z-10 scale-125">
                <svg width="200" height="300" viewBox="0 0 200 300">
                    <defs>
                        <filter id="glow">
                            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                            <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>

                    <g filter="url(#glow)">
                        {shieldPieces.map((piece, i) => (
                            <motion.path
                                key={i}
                                d={piece.path}
                                fill={piece.color}
                                fillOpacity={0.1}
                                stroke={piece.color}
                                strokeWidth="2"
                                initial={{ opacity: 0, scale: 0.8, x: i === 0 ? -50 : i === 1 ? 50 : 0, y: i === 2 ? -50 : 0 }}
                                animate={isInView ? { opacity: 1, scale: 1, x: 0, y: 0 } : {}}
                                transition={{ duration: 0.8, delay: piece.delay, type: 'spring', bounce: 0.4 }}
                            />
                        ))}
                    </g>

                    {/* Inner core lock icon representation */}
                    {isInView && (
                        <motion.circle
                            cx="100" cy="110" r="25"
                            fill="#ef4444" fillOpacity="0.2"
                            stroke="#ef4444" strokeWidth="2"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 1, type: "spring" }}
                        />
                    )}
                </svg>
            </div>

            <motion.div
                className="absolute z-20 top-[120px] left-1/2 -translate-x-1/2 -translate-y-1/2 text-red"
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 1.2, type: 'spring' }}
            >
                <Lock size={28} />
            </motion.div>

            {/* Orbiting threat nodes that bounce off the shield */}
            {isInView && (
                <>
                    <ThreatNode icon={<FileWarning size={14} />} startX={-150} startY={-50} delay={1.5} />
                    <ThreatNode icon={<Fingerprint size={14} />} startX={150} startY={-20} delay={2.5} />
                    <ThreatNode icon={<EyeOff size={14} />} startX={0} startY={-150} delay={3.5} />
                </>
            )}

            {/* Impact ripples */}
            <motion.div
                className="absolute top-1/2 left-1/2 w-48 h-48 border border-red/30 rounded-full -translate-x-1/2 -translate-y-[40px] z-0"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={isInView ? { scale: [0.8, 1.5], opacity: [0, 0.5, 0] } : {}}
                transition={{ duration: 2, delay: 1.8, repeat: Infinity, repeatDelay: 1 }}
            />
        </div>
    );
}

function ThreatNode({ icon, startX, startY, delay }: { icon: React.ReactNode, startX: number, startY: number, delay: number }) {
    return (
        <motion.div
            className="absolute top-1/2 left-1/2 w-8 h-8 bg-black border border-dim rounded-full flex items-center justify-center text-dim shadow-lg z-20"
            initial={{ x: startX, y: startY, opacity: 0 }}
            animate={{
                x: [startX, startX * 0.4, startX], // Bounces back
                y: [startY, startY * 0.4, startY],
                opacity: [0, 1, 0]
            }}
            transition={{ duration: 3, delay, repeat: Infinity, ease: "easeInOut" }}
        >
            {icon}
        </motion.div>
    );
}
