import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { User, MessageSquare, Compass, Bot, CheckSquare } from 'lucide-react';

export function AnimatedPipeline({ className }: { className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const nodes = [
        { id: '1', title: 'Paciente', icon: <User size={24} />, color: '#f8fafc', delay: 0 },
        { id: '2', title: 'WhatsApp', icon: <MessageSquare size={24} />, color: '#10b981', delay: 0.5 },
        { id: '3', title: 'HealthCompass', icon: <Compass size={24} />, color: '#2dd4bf', delay: 1.0 },
        { id: '4', title: 'Motor de IA', icon: <Bot size={24} />, color: '#8b5cf6', delay: 1.5 },
        { id: '5', title: 'Nutricionista', icon: <CheckSquare size={32} />, color: '#c8ff00', outline: true, delay: 2.0 },
    ];

    return (
        <div ref={ref} className={cn("relative w-full max-w-5xl mx-auto py-12 flex flex-col md:flex-row items-center justify-between gap-6", className)}>

            {/* The SVG path connecting everyone */}
            <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 -z-10 hidden md:block px-12">
                <svg className="w-full h-[100px]" viewBox="0 0 1000 100" preserveAspectRatio="none">
                    <path d="M 0 50 L 1000 50" stroke="rgba(255,255,255,0.05)" strokeWidth={2} fill="none" />

                    {isInView && (
                        <>
                            {/* Rapid particle packets moving left to right */}
                            {Array.from({ length: 20 }).map((_, i) => (
                                <motion.circle
                                    key={i}
                                    r={1.5}
                                    fill="#2dd4bf"
                                    initial={{ cx: 0, cy: 50, opacity: 0 }}
                                    animate={{
                                        cx: [0, 1000],
                                        opacity: [0, 0.8, 0],
                                    }}
                                    transition={{
                                        duration: 2 + Math.random() * 2,
                                        repeat: Infinity,
                                        delay: Math.random() * 5,
                                        ease: "linear"
                                    }}
                                    style={{ filter: "drop-shadow(0 0 4px #2dd4bf)" }}
                                />
                            ))}
                        </>
                    )}
                </svg>
            </div>

            {nodes.map((node) => (
                <div key={node.id} className="flex flex-col items-center relative z-10 w-32">
                    <motion.div
                        className={cn(
                            "w-20 h-20 rounded-2xl border flex items-center justify-center backdrop-blur-md relative transform-gpu",
                            node.outline ? "bg-bg shadow-[0_0_40px_rgba(200,255,0,0.15)]" : "bg-bgCard/80 shadow-lg"
                        )}
                        style={{
                            borderColor: `${node.color}50`,
                            color: node.color,
                        }}
                        initial={{ opacity: 0, scale: 0.5, rotateY: 90 }}
                        animate={isInView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
                        transition={{
                            delay: node.delay,
                            type: 'spring',
                            stiffness: 100,
                            damping: 15
                        }}
                    >
                        {/* Glow burst when activated */}
                        {isInView && (
                            <motion.div
                                className="absolute inset-0 rounded-2xl bg-current opacity-0"
                                animate={{ opacity: [0, 0.5, 0], scale: [1, 1.5, 1] }}
                                transition={{ duration: 1, delay: node.delay + 0.2 }}
                            />
                        )}
                        {node.icon}
                    </motion.div>

                    <motion.div
                        className="mt-4 text-[0.65rem] uppercase tracking-widest font-bold text-center"
                        style={{ color: node.color }}
                        initial={{ opacity: 0, y: 10 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: node.delay + 0.4 }}
                    >
                        {node.title}
                    </motion.div>
                </div>
            ))}
        </div>
    );
}
