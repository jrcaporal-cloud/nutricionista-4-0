import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Calculator, HeartPulse } from 'lucide-react';

export function AnimatedSplitScreen({ className }: { className?: string }) {
    return (
        <div className={cn("relative w-full h-[300px] rounded-2xl overflow-hidden shadow-2xl flex border border-fg/20 bg-bgCard", className)}>

            {/* Left Side: Machine Precision - visible only when slider is right */}
            <div className="absolute inset-0 w-full h-full bg-[#050510] text-bg flex flex-col justify-center pl-10 pr-[50%]">
                <div className="text-blue/80 mb-2">
                    <Calculator size={32} />
                </div>
                <div className="font-mono text-sm text-blue mb-4 tracking-widest uppercase">Análise Numérica</div>

                <div className="font-mono text-xs text-blue/60 space-y-2 opacity-80">
                    <div>{">"} TMB_CALC: 1450 kcal</div>
                    <div>{">"} NEAT_EST: +320 kcal</div>
                    <div>{">"} DEFICIT_TARGET: -400 kcal</div>
                    <div>{">"} MACROS: P(2.2g) | F(1.0g) | C(REST)</div>
                    <div className="text-blue mt-4">{">"} SINTESE_PROT: OTIMIZADA</div>
                    <div className="text-blue/40 mt-1">{">"} STATUS: MATEMATICAMENTE PERFEITO</div>
                </div>

                <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: 'linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                }}></div>
            </div>

            {/* Right Side: Human Context - revealed by a clip-path moving back and forth */}
            <motion.div
                className="absolute inset-0 w-full h-full bg-[#2a1a15] flex flex-col justify-center pr-10 pl-[50%] text-right items-end shadow-[-20px_0_40px_rgba(0,0,0,0.5)] z-10 border-l border-accent/20"
                style={{ clipPath: 'inset(0 0 0 50%)' }}
                animate={{
                    clipPath: [
                        'inset(0 0 0 60%)',
                        'inset(0 0 0 40%)',
                        'inset(0 0 0 60%)'
                    ]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            >
                <div className="text-accent/80 mb-2">
                    <HeartPulse size={32} />
                </div>
                <div className="font-sans text-sm text-accent mb-4 tracking-widest uppercase font-bold">Contexto Humano</div>

                <div className="font-sans text-xs text-accent/60 space-y-2 opacity-90 text-right max-w-xs">
                    <div className="italic">"Mãe de 3 filhos pequenos"</div>
                    <div className="italic">"Acorda às 5h da manhã exausta"</div>
                    <div className="italic">"Odeia cozinhar, precisa de praticidade"</div>
                    <div className="italic">"Janta é o único momento em família"</div>

                    <div className="text-accent font-bold px-3 py-1 bg-accent/10 border border-accent/30 rounded mt-4 inline-block">
                        ADAPTAÇÃO CLÍNICA
                    </div>
                </div>

                <div className="absolute inset-0 opacity-5" style={{
                    backgroundImage: 'radial-gradient(circle at center, #c8ff00 2px, transparent 2px)',
                    backgroundSize: '30px 30px'
                }}></div>

                {/* The Slider Handle */}
                <div className="absolute top-0 left-0 w-[2px] h-full bg-accent/50 shadow-[0_0_15px_#c8ff00]">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-12 bg-bgCard border border-accent/50 rounded flex items-center justify-center gap-1 shadow-lg">
                        <div className="w-[1px] h-4 bg-accent/40"></div>
                        <div className="w-[1px] h-4 bg-accent/40"></div>
                    </div>
                </div>
            </motion.div>

        </div>
    );
}
