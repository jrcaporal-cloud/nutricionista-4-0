import { motion } from 'framer-motion';
import { BrainCircuit, Activity, Moon, Droplet, Dna, FileText, Smile } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface Orb {
    icon: ReactNode;
    color: string;
    label: string;
    radius: number;
    duration: number;
    delay: number;
    size?: number;
}

export function AnimatedOrbitalData({ className }: { className?: string }) {
    const orbs: Orb[] = [
        { icon: <Activity size={14} />, color: '#ef4444', label: 'HRV', radius: 80, duration: 15, delay: 0 },
        { icon: <Moon size={14} />, color: '#3b82f6', label: 'Sono', radius: 110, duration: 25, delay: -5 },
        { icon: <Droplet size={14} />, color: '#c8ff00', label: 'Glicemia', radius: 140, duration: 20, delay: -12 },
        { icon: <Dna size={14} />, color: '#8b5cf6', label: 'Genética', radius: 170, duration: 35, delay: -20 },
        { icon: <FileText size={14} />, color: '#f59e0b', label: 'Diário', radius: 200, duration: 30, delay: -8 },
        { icon: <Smile size={14} />, color: '#ec4899', label: 'Humor', radius: 230, duration: 40, delay: -25 },
    ];

    return (
        <div className={cn("relative w-full max-w-lg aspect-square mx-auto flex items-center justify-center", className)}>

            {/* Base rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                {orbs.map((orb, i) => (
                    <div
                        key={`ring-${i}`}
                        className="absolute rounded-full border border-dashed border-fg"
                        style={{ width: orb.radius * 2, height: orb.radius * 2 }}
                    />
                ))}
            </div>

            {/* Orbiting Elements */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {orbs.map((orb, i) => (
                    <motion.div
                        key={`orbit-${i}`}
                        className="absolute flex items-center justify-center"
                        style={{ width: orb.radius * 2, height: orb.radius * 2 }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: orb.duration, repeat: Infinity, ease: "linear", delay: orb.delay }}
                    >
                        {/* The actual orb sitting on the edge */}
                        <div
                            className="absolute -top-4 rounded-full flex flex-col items-center justify-center border bg-bgCard/90 backdrop-blur-md"
                            style={{
                                width: orb.size || 32,
                                height: orb.size || 32,
                                borderColor: orb.color,
                                color: orb.color,
                                boxShadow: `0 0 15px ${orb.color}40, inset 0 0 10px ${orb.color}20`
                            }}
                        >
                            {/* Counter-rotate icon to keep it upright */}
                            <motion.div
                                animate={{ rotate: -360 }}
                                transition={{ duration: orb.duration, repeat: Infinity, ease: "linear", delay: orb.delay }}
                                className="flex flex-col items-center gap-1"
                            >
                                {orb.icon}
                            </motion.div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Central Node */}
            <motion.div
                className="relative z-10 w-24 h-24 rounded-full bg-blue/10 border-2 border-blue flex items-center justify-center backdrop-blur-xl shadow-[0_0_40px_rgba(59,130,246,0.3)]"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', delay: 0.5 }}
            >
                <motion.div
                    className="absolute inset-0 rounded-full border border-blue bg-blue/5"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
                <BrainCircuit size={40} className="text-blue relative z-10" />
            </motion.div>

            {/* Status Text */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-mono text-blue tracking-[0.2em] border border-blue/30 px-3 py-1.5 bg-blue/5 rounded backdrop-blur whitespace-nowrap">
                PATTERN_RECOGNITION_ACTIVE
            </div>
        </div>
    );
}
