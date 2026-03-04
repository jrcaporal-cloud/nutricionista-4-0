import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { Activity, Watch, Smartphone, Filter, Zap } from 'lucide-react';
import { PulseOrb } from './PulseOrb';

export function AnimatedDataFunnel({ className }: { className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const inputs = [
        { icon: <Activity size={16} />, color: '#ef4444', label: 'HRV', delay: 0, xOffset: -60 },
        { icon: <Watch size={16} />, color: '#3b82f6', label: 'Oura', delay: 0.2, xOffset: -20 },
        { icon: <Smartphone size={16} />, color: '#10b981', label: 'MyFitnessPal', delay: 0.4, xOffset: 20 },
        { icon: <span className="font-mono text-xs">101</span>, color: '#8b5cf6', label: 'Raw', delay: 0.6, xOffset: 60 },
    ];

    return (
        <div ref={ref} className={cn("relative w-full max-w-sm mx-auto h-[400px] flex flex-col items-center justify-between py-4", className)}>

            {/* The Funnel SVG Shape */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center -z-10">
                <svg width="200" height="300" viewBox="0 0 200 300" className="opacity-20 text-red ml-[-10px]">
                    <path d="M 0 0 L 200 0 L 130 150 L 130 250 L 70 250 L 70 150 Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeDasharray="4 4" />
                </svg>
            </div>

            <div className="absolute inset-0 pointer-events-none flex items-center justify-center -z-10">
                <motion.div
                    className="w-[130px] h-[100px] bg-gradient-to-b from-red/20 to-transparent blur-xl mt-[-50px]"
                    animate={{ opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>

            {/* Falling Data Elements */}
            <div className="relative w-full h-[150px]">
                {inputs.map((item, i) => (
                    <motion.div
                        key={i}
                        className="absolute top-0 left-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-bg border backdrop-blur shadow-lg z-10"
                        style={{
                            borderColor: `${item.color}50`,
                            color: item.color,
                            x: `calc(-50% + ${item.xOffset}px)`
                        }}
                        initial={{ y: -50, opacity: 0, scale: 0.5 }}
                        animate={isInView ? {
                            y: [-50, 100],
                            x: [`calc(-50% + ${item.xOffset}px)`, '-50%'],
                            opacity: [0, 1, 0],
                            scale: [0.5, 1, 0.5]
                        } : {}}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: item.delay,
                            ease: "easeInOut"
                        }}
                    >
                        {item.icon}
                    </motion.div>
                ))}
            </div>

            {/* Filter Node */}
            <motion.div
                className="relative z-20 w-14 h-14 rounded-xl border border-red/40 bg-bgCard flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.2)] mt-[-20px]"
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ type: 'spring', delay: 1 }}
            >
                <Filter className="text-red" size={24} />
            </motion.div>

            {/* Output Shaft */}
            <div className="w-1 h-12 bg-gradient-to-b from-red/50 to-accent/50 relative overflow-hidden my-2">
                {isInView && (
                    <motion.div
                        className="w-full h-4 bg-white"
                        animate={{ y: [-20, 60] }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        style={{ filter: 'drop-shadow(0 0 5px #fff)' }}
                    />
                )}
            </div>

            {/* Final Insight Orb */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 2, type: 'spring' }}
            >
                <PulseOrb color="#c8ff00" size={80} label="INSIGHT">
                    <Zap size={28} />
                </PulseOrb>
            </motion.div>

            <motion.div
                className="mt-4 text-xs tracking-widest text-accent font-bold text-center"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 2.5 }}
            >
                CONTRADIÇÃO DETECTADA
            </motion.div>
        </div>
    );
}
