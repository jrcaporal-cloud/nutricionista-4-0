import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { AlertTriangle, Bot, MessageCircleHeart } from 'lucide-react';
import { GlowLine } from './GlowLine';

export function AnimatedNotificationTimeline({ className }: { className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <div ref={ref} className={cn("relative w-full max-w-lg mx-auto py-8", className)}>

            {/* Background vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-fg/10 z-0" />

            {/* Event 1: The Trigger */}
            <motion.div
                className="relative z-10 flex gap-6 items-start mb-12"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                <div className="w-16 h-16 shrink-0 rounded-full bg-red/10 border border-red/30 flex flex-col items-center justify-center relative shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                    <motion.div
                        className="absolute inset-0 rounded-full border border-red object-cover z-0"
                        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                    <AlertTriangle className="text-red relative z-10" size={20} />
                    <span className="text-[10px] text-red font-mono mt-1 relative z-10">16:30</span>
                </div>

                <div className="bg-bgCard p-5 border border-red/20 rounded-xl shadow-lg w-full relative">
                    <div className="absolute -left-2 top-6 w-4 h-4 bg-bgCard border-l border-b border-red/20 transform rotate-45" />
                    <div className="text-xs font-bold text-red tracking-widest uppercase mb-1">Previsão de Gatilho</div>
                    <div className="text-sm text-fg leading-relaxed">
                        Nível de estresse elevado detectado (HRV caiu) + Pico de cortisol do ciclo circadiano associado à compulsão alimentar.
                    </div>
                </div>
            </motion.div>

            {/* Connection Flow connecting Trigger to AI */}
            <div className="relative h-16 ml-8 border-l border-dashed border-accent/30 -mt-8 mb-4">
                {isInView && (
                    <GlowLine
                        path="M 0 0 L 0 64 L 32 64"
                        color="#c8ff00"
                        duration={1}
                        delay={1}
                        width={100}
                        height={64}
                        className="absolute top-0 left-0"
                    />
                )}
            </div>

            {/* Event 2: AI Processing */}
            <motion.div
                className="relative z-10 flex gap-6 items-start mb-8 ml-8"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 1.5 }}
            >
                <div className="w-12 h-12 shrink-0 rounded-xl bg-accent/20 border border-accent flex items-center justify-center shadow-[0_0_15px_rgba(200,255,0,0.3)]">
                    <Bot className="text-bg" size={24} fill="#c8ff00" />
                </div>
                <div className="flex flex-col justify-center h-12">
                    <div className="text-xs font-mono text-accent">Processando intervenção...</div>
                    <motion.div className="flex gap-1 mt-1">
                        <motion.div className="w-1.5 h-1.5 bg-accent rounded-full" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, repeat: Infinity, delay: 0 }} />
                        <motion.div className="w-1.5 h-1.5 bg-accent rounded-full" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, repeat: Infinity, delay: 0.2 }} />
                        <motion.div className="w-1.5 h-1.5 bg-accent rounded-full" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, repeat: Infinity, delay: 0.4 }} />
                    </motion.div>
                </div>
            </motion.div>

            {/* Event 3: The Nudge (Notification) */}
            <motion.div
                className="relative z-10 flex gap-6 items-start"
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 2.5, type: 'spring', bounce: 0.5 }}
            >
                <div className="w-16 h-16 shrink-0 rounded-full bg-violet/10 border border-violet/30 flex flex-col items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.2)]">
                    <MessageCircleHeart className="text-violet" size={20} />
                    <span className="text-[10px] text-violet font-mono mt-1">16:31</span>
                </div>

                <div className="bg-violet/10 p-5 border border-violet/30 rounded-xl shadow-[0_10px_30px_rgba(139,92,246,0.15)] w-full relative backdrop-blur-md">
                    <div className="absolute -left-2 top-6 w-4 h-4 bg-[#1a1428] border-l border-b border-violet/30 transform rotate-45" />
                    <div className="pl-2">
                        <div className="text-xs font-bold text-violet tracking-widest uppercase mb-2 flex items-center justify-between">
                            <span>Nudge Preventivo</span>
                            <span className="bg-violet/20 px-2 py-0.5 rounded-full text-[9px]">Enviado via WhatsApp</span>
                        </div>
                        <div className="text-sm text-fg italic leading-relaxed border-l-2 border-violet/40 pl-3">
                            "A Dra. recomendou: Faça sua pausa de 5 min agora e tome aquele chá de Camomila antes da próxima reunião. Você consegue! 🍵"
                        </div>
                    </div>
                </div>
            </motion.div>

        </div>
    );
}
