import { motion } from 'framer-motion';
import { Utensils } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AnimatedXRayPlate({ className }: { className?: string }) {
    return (
        <div className={cn("relative w-full max-w-md aspect-square mx-auto", className)}>
            {/* Base Plate - What the patient sees */}
            <div className="absolute inset-0 bg-bgCard rounded-full border border-violet/20 shadow-[0_0_30px_rgba(139,92,246,0.1)] flex items-center justify-center overflow-hidden">
                <Utensils size={100} className="text-violet/30" />
                <div className="absolute bottom-10 text-violet/40 text-sm font-medium tracking-widest uppercase">
                    Salada Caesar
                </div>
            </div>

            {/* X-Ray Layer - What the AI sees */}
            {/* We'll use a mask image to reveal this layer via the sweeping scanner */}
            <motion.div
                className="absolute inset-0 bg-violet/10 rounded-full border-2 border-violet shadow-[inset_0_0_50px_rgba(139,92,246,0.2)] flex flex-col items-center justify-center p-8 text-center"
                initial={{ clipPath: 'inset(100% 0 0 0)' }}
                animate={{ clipPath: ['inset(100% 0 0 0)', 'inset(0% 0 0 0)', 'inset(0% 0 100% 0)'] }}
                transition={{ duration: 4, repeat: Infinity, repeatType: "loop", ease: "linear" }}
            >
                <div className="grid grid-cols-2 w-full gap-y-4 gap-x-2 text-xs text-violet font-mono text-left">
                    <div>CAL: <span className="font-bold text-fg">850 kcal</span></div>
                    <div>GC: <span className="font-bold text-red">ALTO</span></div>
                    <div>PRO: <span className="font-bold text-fg">25g</span></div>
                    <div>FAT: <span className="font-bold text-red">65g</span></div>
                    <div>SOD: <span className="font-bold text-red">1200mg</span></div>
                    <div>FIB: <span className="font-bold text-fg">4g</span></div>
                </div>
                <div className="mt-8 text-[10px] tracking-widest uppercase text-violet/80 border border-violet/30 px-3 py-1 bg-violet/5 rounded">
                    Molho Oculto Detectado
                </div>
            </motion.div>

            {/* Scanner Beam */}
            <motion.div
                className="absolute left-[-10%] right-[-10%] h-[2px] bg-white shadow-[0_0_15px_#8b5cf6,0_0_5px_#fff]"
                initial={{ top: '100%' }}
                animate={{ top: ['100%', '0%', '100%'] }}
                transition={{ duration: 4, repeat: Infinity, repeatType: "loop", ease: "linear" }}
            >
                {/* Scanner reflection */}
                <div className="absolute top-0 left-0 w-full h-[40px] bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
            </motion.div>
        </div>
    );
}
