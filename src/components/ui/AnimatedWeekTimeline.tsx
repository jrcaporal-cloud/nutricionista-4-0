import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { AlertCircle, ArrowDown } from 'lucide-react';

export function AnimatedWeekTimeline({ className }: { className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const days = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB', 'DOM'];

    return (
        <div ref={ref} className={cn("relative w-full max-w-2xl mx-auto py-12", className)}>
            {/* Timeline base line */}
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-fg/10 -translate-y-1/2 rounded-full" />

            {/* Animated progress line */}
            <motion.div
                className="absolute top-1/2 left-0 h-[2px] bg-red -translate-y-1/2 rounded-full"
                initial={{ width: '0%' }}
                animate={isInView ? { width: '85%' } : {}}
                transition={{ duration: 3, ease: "easeInOut" }}
                style={{ filter: 'drop-shadow(0 0 8px rgba(239,68,68,0.5))' }}
            />

            <div className="relative flex justify-between items-center z-10">
                {days.map((day, i) => {
                    const isFriday = i === 4;
                    const isWeekend = i > 4;

                    return (
                        <div key={day} className="flex flex-col items-center">
                            {/* Node */}
                            <motion.div
                                className={cn(
                                    "w-4 h-4 rounded-full border-2 mb-4 relative flex items-center justify-center",
                                    isFriday ? "bg-bg border-red w-8 h-8" : "bg-bg border-fg/30"
                                )}
                                initial={{ borderColor: 'rgba(255,255,255,0.3)', scale: 0.8 }}
                                animate={isInView ? {
                                    borderColor: i <= 4 ? '#ef4444' : 'rgba(255,255,255,0.3)',
                                    scale: isFriday ? [1, 1.2, 1] : 1,
                                    backgroundColor: i < 4 ? '#ef4444' : '#0a0a0a'
                                } : {}}
                                transition={{ delay: i * 0.4, duration: 0.5, ...(isFriday ? { scale: { repeat: Infinity, duration: 2 } } : {}) }}
                            >
                                {isFriday && (
                                    <>
                                        <motion.div
                                            className="absolute inset-0 rounded-full bg-red/30 -z-10"
                                            animate={{ scale: [1, 2.5], opacity: [0.8, 0] }}
                                            transition={{ repeat: Infinity, duration: 1.5, delay: 2 }}
                                        />
                                        <AlertCircle size={14} className="text-red" />
                                    </>
                                )}
                            </motion.div>

                            {/* Label */}
                            <div className={cn(
                                "text-xs font-bold tracking-widest",
                                isFriday ? "text-red" : isWeekend ? "text-dimmer" : "text-dim"
                            )}>
                                {day}
                            </div>

                            {/* Intervention Action */}
                            {isFriday && (
                                <motion.div
                                    className="absolute -bottom-24 flex flex-col items-center"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 3, type: "spring" }}
                                >
                                    <ArrowDown className="text-accent mb-2" size={16} />
                                    <div className="bg-accent/10 border border-accent/30 text-accent text-[10px] uppercase tracking-widest px-3 py-1 rounded backdrop-blur whitespace-nowrap">
                                        Intervenção IA
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
