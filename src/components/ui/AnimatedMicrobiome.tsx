import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { Search } from 'lucide-react';

export function AnimatedMicrobiome({ className }: { className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    // Generate random bacteria details
    const bacteria = Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        x: Math.random() * 80 + 10, // 10% to 90%
        y: Math.random() * 80 + 10,
        size: Math.random() * 8 + 8, // 8px to 16px
        rotation: Math.random() * 360,
        isBad: Math.random() > 0.6, // ~40% are "bad" initially
        delay: Math.random() * 2
    }));

    return (
        <div ref={ref} className={cn("relative w-full max-w-md aspect-video mx-auto rounded-3xl overflow-hidden shadow-2xl bg-[#0a0a1a] border border-teal/20", className)}>

            {/* Outline of the gut/tube */}
            <div className="absolute inset-0 border-4 border-dashed border-teal/10 rounded-3xl m-4 pointer-events-none" />

            {/* Ambient inner glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-teal/10 blur-[50px] pointer-events-none" />

            {/* Bacteria Particles */}
            <div className="absolute inset-0 p-8">
                {bacteria.map((b) => (
                    <motion.div
                        key={b.id}
                        className={cn(
                            "absolute rounded-full",
                            b.isBad ? 'bg-red shadow-[0_0_10px_rgba(239,68,68,0.4)]' : 'bg-teal shadow-[0_0_10px_rgba(45,212,191,0.4)]'
                        )}
                        style={{
                            width: b.size * 2,
                            height: b.size,
                            left: `${b.x}%`,
                            top: `${b.y}%`,
                            rotate: b.rotation
                        }}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isInView ? {
                            opacity: 0.8,
                            scale: 1,
                            // Bad ones turn good after the scanner passes
                            backgroundColor: (b.isBad && isInView) ? ['#ef4444', '#ef4444', '#2dd4bf'] : b.isBad ? '#ef4444' : '#2dd4bf',
                            boxShadow: (b.isBad && isInView) ? ['0 0 10px rgba(239,68,68,0.4)', '0 0 10px rgba(239,68,68,0.4)', '0 0 10px rgba(45,212,191,0.4)'] : b.isBad ? '0 0 10px rgba(239,68,68,0.4)' : '0 0 10px rgba(45,212,191,0.4)',
                            x: [0, Math.random() * 20 - 10, 0],
                            y: [0, Math.random() * 20 - 10, 0],
                            rotate: [b.rotation, b.rotation + 30, b.rotation]
                        } : {}}
                        transition={{
                            opacity: { duration: 0.5, delay: b.delay },
                            scale: { duration: 0.5, delay: b.delay },
                            backgroundColor: { duration: 1, delay: 3, times: [0, 0.8, 1] },
                            boxShadow: { duration: 1, delay: 3, times: [0, 0.8, 1] },
                            x: { duration: 3 + Math.random() * 2, repeat: Infinity, repeatType: "mirror" },
                            y: { duration: 3 + Math.random() * 2, repeat: Infinity, repeatType: "mirror" },
                            rotate: { duration: 4 + Math.random() * 2, repeat: Infinity, repeatType: "mirror" }
                        }}
                    />
                ))}
            </div>

            {/* The Scanner */}
            {isInView && (
                <motion.div
                    className="absolute top-0 bottom-0 w-32 flex flex-col items-center justify-center -translate-x-1/2"
                    initial={{ left: '-20%' }}
                    animate={{ left: '120%' }}
                    transition={{ duration: 4, delay: 2, ease: "easeInOut" }}
                >
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-teal shadow-[0_0_30px_#fff] z-10">
                        <Search size={24} />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent blur-sm pointer-events-none" />
                    {/* Beam projection */}
                    <div className="w-[200px] h-[500px] bg-[conic-gradient(from_90deg_at_50%_50%,rgba(255,255,255,0)_0%,rgba(255,255,255,0.1)_50%,rgba(255,255,255,0)_100%)] transform -rotate-90 origin-left mt-[-250px] ml-[-100px] pointer-events-none" />
                </motion.div>
            )}

            {/* HUD Overlay */}
            <div className="absolute top-4 left-4 font-mono text-[10px] text-teal/80">
                <motion.div>ANALYSIS: MICROBIOME_FLORA</motion.div>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 3.5 }}
                >
                    TARGET: BIFIDOBACTERIUM_UPREGULATED
                </motion.div>
            </div>
        </div>
    );
}
