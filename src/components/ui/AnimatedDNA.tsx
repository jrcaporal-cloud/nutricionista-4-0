import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { Dna, LockKeyhole } from 'lucide-react';

export function AnimatedDNA({ className }: { className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    // Generate DNA nodes
    const pairs = Array.from({ length: 8 }).map((_, i) => {
        // The "target" gene to be silenced will be the 4th pair
        const isTarget = i === 3;
        return {
            id: i,
            isTarget
        };
    });

    return (
        <div ref={ref} className={cn("relative w-full max-w-sm mx-auto h-[300px] flex items-center justify-center py-8", className)}>
            <div className="absolute inset-0 flex flex-col justify-between items-center z-0">
                {pairs.map((pair, i) => (
                    <div key={pair.id} className="relative w-48 h-8 flex justify-between items-center my-1">

                        {/* Connecting run */}
                        <div className="absolute top-1/2 left-4 right-4 h-px bg-blue/20 -translate-y-1/2" />

                        {/* Target connecting run glow */}
                        {pair.isTarget && (
                            <motion.div
                                className="absolute top-1/2 left-4 right-4 h-0.5 bg-red/50 -translate-y-1/2"
                                initial={{ opacity: 1 }}
                                animate={isInView ? { opacity: 0 } : {}}
                                transition={{ delay: 2.5, duration: 1 }}
                            />
                        )}

                        {/* Left Strand */}
                        <motion.div
                            className={cn(
                                "w-4 h-4 rounded-full relative z-10",
                                pair.isTarget ? "bg-red" : "bg-blue/60"
                            )}
                            animate={{
                                x: [0, 160, 0],
                                scale: [1, 0.7, 1],
                                zIndex: [10, 0, 10],
                                backgroundColor: (pair.isTarget && isInView) ? ['#ef4444', '#ef4444', '#525252'] : pair.isTarget ? '#ef4444' : '#3b82f699'
                            }}
                            transition={{
                                x: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 },
                                scale: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 },
                                zIndex: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 },
                                backgroundColor: { duration: 1, delay: 2.5, ease: "easeInOut" }
                            }}
                        />

                        {/* Right Strand */}
                        <motion.div
                            className={cn(
                                "w-4 h-4 rounded-full relative z-0",
                                pair.isTarget ? "bg-red" : "bg-blue/40"
                            )}
                            animate={{
                                x: [0, -160, 0],
                                scale: [0.7, 1, 0.7],
                                zIndex: [0, 10, 0],
                                backgroundColor: (pair.isTarget && isInView) ? ['#ef4444', '#ef4444', '#525252'] : pair.isTarget ? '#ef4444' : '#3b82f666'
                            }}
                            transition={{
                                x: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 },
                                scale: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 },
                                zIndex: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 },
                                backgroundColor: { duration: 1, delay: 2.5, ease: "easeInOut" }
                            }}
                        />

                        {/* Silencing Lock Icon on Target */}
                        {pair.isTarget && (
                            <motion.div
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 text-accent bg-bg/90 rounded-full p-1 border border-accent shadow-[0_0_15px_rgba(200,255,0,0.5)] flex items-center justify-center"
                                initial={{ opacity: 0, scale: 0 }}
                                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ type: 'spring', delay: 2.5 }}
                            >
                                <LockKeyhole size={14} />
                            </motion.div>
                        )}
                    </div>
                ))}
            </div>

            {/* Central Analysis Beam */}
            <motion.div className="absolute top-0 bottom-0 left-1/2 w-32 bg-gradient-to-b from-blue/0 via-blue/10 to-blue/0 -translate-x-1/2 pointer-events-none" />

            {/* Targeted Gene Info HUD */}
            <motion.div
                className="absolute top-1/2 right-[-60px] transform -translate-y-1/2 p-3 bg-bgCard border border-blue/20 rounded-lg shadow-xl text-left hidden md:block"
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 1 }}
            >
                <div className="text-[10px] text-blue font-mono mb-1">TARGET_Locus</div>
                <div className="text-sm font-bold text-fg">APOE-ε4</div>
                <div className="flex items-center gap-2 mt-2">
                    <motion.div
                        className="text-xs font-bold px-2 py-0.5 rounded bg-red/20 text-red"
                        animate={isInView ? {
                            backgroundColor: ['rgba(239,68,68,0.2)', 'rgba(82,82,82,0.2)'],
                            color: ['#ef4444', '#a3a3a3'],
                            textDecoration: ['none', 'line-through']
                        } : {}}
                        transition={{ duration: 0.1, delay: 2.6 }}
                    >
                        ATIVO
                    </motion.div>
                    <motion.div
                        className="text-xs font-bold px-2 py-0.5 rounded bg-accent/20 text-accent opacity-0"
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ duration: 0.1, delay: 2.6 }}
                    >
                        SILENCIADO
                    </motion.div>
                </div>
            </motion.div>

            {/* Background SVG DNA watermark */}
            <div className="absolute inset-0 flex items-center justify-center -z-20 opacity-5">
                <Dna size={300} />
            </div>
        </div>
    );
}
