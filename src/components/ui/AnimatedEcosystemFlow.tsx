import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { Radio, Brain, HeartPulse, Target, RefreshCw } from 'lucide-react';

export function AnimatedEcosystemFlow({ className }: { className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const nodes = [
        { id: 1, label: "Captação", color: "#8b5cf6", icon: <Radio size={32} /> },
        { id: 2, label: "Processamento", color: "#3b82f6", icon: <Brain size={32} /> },
        { id: 3, label: "Julgamento", color: "#c8ff00", icon: <HeartPulse size={32} /> },
        { id: 4, label: "Ação", color: "#14b8a6", icon: <Target size={32} /> }
    ];

    // Radius for the circle layout
    const r = 120;

    return (
        <div ref={ref} className={cn("relative w-full max-w-2xl mx-auto h-[400px] flex items-center justify-center", className)}>

            {/* Center Core */}
            <motion.div
                className="absolute z-10 w-24 h-24 rounded-full bg-[#0a0a1a] border border-fg/20 flex flex-col items-center justify-center shadow-[0_0_50px_rgba(200,255,0,0.1)]"
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 1, type: "spring" }}
            >
                <RefreshCw size={24} className="text-fg opacity-50 mb-1" />
                <span className="text-[10px] uppercase tracking-widest font-bold text-fg/60">Loop 4.0</span>

                {/* Slow spin background */}
                <motion.div
                    className="absolute inset-0 rounded-full border border-dashed border-fg/10"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
            </motion.div>

            {/* SVG Connecting Paths (The Loop) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none origin-center transform -rotate-45" viewBox="0 0 400 400">
                {/* Circular track */}
                <circle cx="200" cy="200" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />

                {/* Animated Particles flowing in the circle */}
                {isInView && Array.from({ length: 4 }).map((_, i) => (
                    <motion.circle
                        key={i}
                        cx="200"
                        cy="200"
                        r={r}
                        fill="none"
                        stroke="rgba(200,255,0,0.8)"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={`0 ${2 * Math.PI * r}`}
                        initial={{ strokeDashoffset: 0 }}
                        animate={{ strokeDasharray: [`0 ${2 * Math.PI * r}`, `40 ${2 * Math.PI * r}`, `0 ${2 * Math.PI * r}`], strokeDashoffset: [0, -2 * Math.PI * r] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear", delay: i * 1 }}
                        style={{ filter: "drop-shadow(0 0 5px rgba(200,255,0,0.5))" }}
                    />
                ))}
            </svg>

            {/* Nodes on the circle */}
            {nodes.map((node, index) => {
                const angle = (index * (360 / nodes.length)) - 90; // Start top
                const radian = angle * (Math.PI / 180);
                const x = Math.cos(radian) * r;
                const y = Math.sin(radian) * r;

                return (
                    <motion.div
                        key={node.id}
                        className="absolute flex flex-col items-center justify-center z-20"
                        style={{
                            x,
                            y,
                            color: node.color
                        }}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: index * 0.4 + 0.5, type: 'spring' }}
                    >
                        <div
                            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-2 backdrop-blur-md bg-bgCard border shadow-xl"
                            style={{ borderColor: `${node.color}50` }}
                        >
                            {node.icon}
                        </div>
                        <div
                            className="bg-[#050510] px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase border"
                            style={{ borderColor: `${node.color}40`, boxShadow: `0 0 15px ${node.color}20` }}
                        >
                            {node.label}
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}
