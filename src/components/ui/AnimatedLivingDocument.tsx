import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { FileText, Network, Sparkles, RefreshCw } from 'lucide-react';
import { MorphCard } from './MorphCard';

export function AnimatedLivingDocument({ className }: { className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <div ref={ref} className={cn("relative w-full max-w-2xl mx-auto h-[400px] flex items-center justify-center", className)}>

            {/* The Before State: Static Paper */}
            <motion.div
                className="absolute flex items-center justify-center -z-10"
                initial={{ x: -100, opacity: 0, scale: 0.8 }}
                animate={isInView ? { x: -200, opacity: 0.3, scale: 0.9, rotateY: 20 } : {}}
                transition={{ duration: 1, delay: 0.5, type: 'spring' }}
                style={{ perspective: 1000 }}
            >
                <div className="w-48 h-64 bg-white text-black p-6 rounded shadow-xl flex flex-col opacity-50 sepia grayscale">
                    <FileText className="mb-4" />
                    <div className="w-3/4 h-2 bg-gray-300 mb-2 rounded"></div>
                    <div className="w-1/2 h-2 bg-gray-300 mb-6 rounded"></div>
                    <div className="w-full h-1 bg-gray-200 mb-1 rounded"></div>
                    <div className="w-full h-1 bg-gray-200 mb-1 rounded"></div>
                    <div className="w-5/6 h-1 bg-gray-200 mb-4 rounded"></div>
                    <div className="text-[10px] uppercase font-bold text-center mt-auto border-t pt-2 opacity-50">Estático</div>
                </div>
            </motion.div>

            {/* Transform Arrow */}
            <motion.div
                className="absolute z-0 text-violet"
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 0.5, scale: 1 } : {}}
                transition={{ delay: 1 }}
            >
                <RefreshCw size={40} className="animate-spin-slow" />
            </motion.div>

            {/* The After State: Living Algorithm */}
            <motion.div
                className="absolute z-10"
                initial={{ x: 100, opacity: 0 }}
                animate={isInView ? { x: 100, opacity: 1 } : {}}
                transition={{ duration: 1, delay: 1.5, type: 'spring' }}
            >
                <MorphCard color="#8b5cf6" className="w-[300px] h-[300px] flex flex-col items-center justify-center text-center p-8 bg-bgCard/90 border-violet/30">

                    {/* Living Network Animation Inside */}
                    <div className="relative w-full h-32 mb-4 flex items-center justify-center">
                        <motion.div
                            className="absolute inset-0 rounded-full border border-violet/20"
                            animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.2, 0, 0.2] }}
                            transition={{ duration: 3, repeat: Infinity }}
                        />
                        <motion.div
                            className="absolute inset-0 rounded-full border border-violet/40"
                            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                            transition={{ duration: 3, delay: 1, repeat: Infinity }}
                        />
                        <Network size={48} className="text-violet" />
                        <motion.div
                            className="absolute"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                        >
                            <Sparkles size={16} className="text-violet -translate-y-12" />
                        </motion.div>
                    </div>

                    <div className="text-lg font-bold text-fg mb-2">Algoritmo Vivo</div>
                    <div className="text-xs text-dimmer">
                        Ajusta macronutrientes automaticamente baseado no treino do dia e sono da noite anterior.
                    </div>
                </MorphCard>
            </motion.div>
        </div>
    );
}
