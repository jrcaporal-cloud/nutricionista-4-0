import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { GraduationCap, Combine, Rocket } from 'lucide-react';

export function AnimatedPodium({ className }: { className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const steps = [
        {
            id: 1,
            title: "APRENDIZ",
            description: "Uso pontual de ChatGPT/Claude. Testar e validar prompts básicos.",
            icon: <GraduationCap size={24} />,
            color: "#525252", // dimmer
            height: "120px",
            delay: 0.2
        },
        {
            id: 2,
            title: "INTEGRADOR",
            description: "Conecta dados do Apple Health e Oura. Analisa wearables na consulta.",
            icon: <Combine size={24} />,
            color: "#a3a3a3", // dim
            height: "180px",
            delay: 0.5
        },
        {
            id: 3,
            title: "MESTRE",
            description: "Plataforma completa (HealthCompass). IA autônoma e biometria 24/7.",
            icon: <Rocket size={24} />,
            color: "#c8ff00", // accent
            height: "260px",
            delay: 0.8
        }
    ];

    return (
        <div ref={ref} className={cn("relative w-full max-w-4xl mx-auto py-12 flex items-end justify-center gap-4 md:gap-8 h-[400px]", className)}>
            {steps.map((step) => (
                <div key={step.id} className="flex flex-col items-center justify-end w-full max-w-[250px] relative h-full">

                    {/* Content floating above the pillar */}
                    <motion.div
                        className="mb-8 flex flex-col items-center text-center opacity-0"
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ delay: step.delay + 0.4, duration: 0.5 }}
                    >
                        <div
                            className="w-12 h-12 rounded-full flex items-center justify-center mb-4 bg-bgCard border"
                            style={{ borderColor: step.color, color: step.color, boxShadow: `0 0 20px ${step.color}30` }}
                        >
                            {step.icon}
                        </div>
                        <h4 className="font-bold tracking-[0.2em] text-sm mb-2" style={{ color: step.color }}>{step.title}</h4>
                        <p className="text-xs text-dimmer leading-relaxed px-2">{step.description}</p>
                    </motion.div>

                    {/* Pillar */}
                    <motion.div
                        className="w-full relative rounded-t-xl border-t border-x overflow-hidden shadow-2xl origin-bottom"
                        style={{
                            height: step.height,
                            borderColor: `${step.color}50`,
                            background: `linear-gradient(to bottom, ${step.color}20, transparent)`
                        }}
                        initial={{ scaleY: 0 }}
                        animate={isInView ? { scaleY: 1 } : {}}
                        transition={{
                            type: "spring",
                            stiffness: 100,
                            damping: 15,
                            delay: step.delay
                        }}
                    >
                        {/* Glow effect at top of pillar */}
                        <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: step.color }}></div>
                        <div className="absolute top-1 left-0 w-full h-8" style={{ background: `linear-gradient(to bottom, ${step.color}50, transparent)` }}></div>

                        {/* Number watermark inside pillar */}
                        <div className="absolute bottom-4 right-4 text-7xl font-bold opacity-10" style={{ color: step.color }}>0{step.id}</div>
                    </motion.div>

                    {/* Ground Reflection */}
                    <motion.div
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-2 blur-md"
                        style={{ backgroundColor: step.color }}
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 0.3 } : {}}
                        transition={{ delay: step.delay + 0.5 }}
                    />
                </div>
            ))}

            {/* Ground Line */}
            <div className="absolute bottom-12 left-0 w-full h-px bg-gradient-to-r from-transparent via-fg/20 to-transparent"></div>
        </div>
    );
}
