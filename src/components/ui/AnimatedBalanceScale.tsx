import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { Scale, BrainCircuit, HeartHandshake } from 'lucide-react';
import { RadialGauge } from './RadialGauge';

export function AnimatedBalanceScale({ className }: { className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <div ref={ref} className={cn("relative w-full max-w-lg mx-auto py-12 flex flex-col items-center", className)}>

            {/* The Pivot */}
            <motion.div
                className="w-12 h-12 rounded-full border-2 border-red/40 bg-bgCard/90 flex items-center justify-center backdrop-blur z-20 shadow-[0_0_30px_rgba(239,68,68,0.2)]"
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ type: "spring", delay: 0.2 }}
            >
                <Scale className="text-red" size={20} />
            </motion.div>

            {/* The Beam */}
            <motion.div
                className="w-[80%] h-2 bg-gradient-to-r from-blue/50 via-red/50 to-accent/50 rounded-full mt-4 relative z-10"
                initial={{ width: 0 }}
                animate={isInView ? { width: '80%' } : {}}
                transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
            >
                {/* Left Side (AI Analysis) */}
                <motion.div
                    className="absolute left-0 -top-8 -translate-x-1/2 flex flex-col items-center"
                    initial={{ opacity: 0, y: -20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 1.5, type: 'spring' }}
                >
                    <div className="p-3 rounded-full bg-blue/10 border border-blue/30 text-blue mb-4">
                        <BrainCircuit size={24} />
                    </div>
                    {/* Data Gauge */}
                    <div className="scale-75 origin-top mb-12">
                        <RadialGauge value={95} color="#3b82f6" label="Processamento" delay={2} />
                    </div>
                    <div className="bg-bgCard border border-blue/20 rounded-xl p-4 w-48 text-center mt-[-40px] shadow-lg">
                        <div className="text-xs font-bold text-blue tracking-widest uppercase mb-1">Análise Fria</div>
                        <div className="text-[10px] text-dim font-light">Cruza biomarcadores, genômica e hábitos instantaneamente.</div>
                    </div>
                </motion.div>

                {/* Right Side (Human Empathy) */}
                <motion.div
                    className="absolute right-0 -top-8 translate-x-1/2 flex flex-col items-center"
                    initial={{ opacity: 0, y: -20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 2.5, type: 'spring' }}
                >
                    <div className="p-3 rounded-full bg-accent/10 border border-accent/30 text-accent mb-4">
                        <HeartHandshake size={24} />
                    </div>
                    {/* Empathy Gauge */}
                    <div className="scale-75 origin-top mb-12">
                        <RadialGauge value={100} color="#c8ff00" label="Empatia" delay={3} />
                    </div>
                    <div className="bg-bgCard border border-accent/20 rounded-xl p-4 w-48 text-center mt-[-40px] shadow-lg">
                        <div className="text-xs font-bold text-accent tracking-widest uppercase mb-1">Cuidado Quente</div>
                        <div className="text-[10px] text-dim font-light">Escuta ativa, acolhimento e julgamento clínico sensível.</div>
                    </div>
                </motion.div>

                {/* Balancing Animation Setup */}
                <motion.style>
                    {`
                        /* Optional dynamic tilt if needed */
                    `}
                </motion.style>
            </motion.div>

            {/* Base Pillar */}
            <motion.div
                className="w-4 h-32 bg-gradient-to-b from-red/20 to-transparent rounded-t-full -mt-4 relative z-0"
                initial={{ height: 0 }}
                animate={isInView ? { height: 128 } : {}}
                transition={{ duration: 0.8, delay: 0.8 }}
            />

            <motion.div
                className="w-32 h-1 bg-red/30 rounded-full mt-2"
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.2 }}
            />
        </div>
    );
}
