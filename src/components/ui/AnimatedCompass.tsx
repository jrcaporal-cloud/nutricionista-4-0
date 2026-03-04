import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Compass, Moon, Smile, CheckCircle, Activity } from 'lucide-react';

export function AnimatedCompass({ className, pointToNewVariable = false }: { className?: string, pointToNewVariable?: boolean }) {
    return (
        <div className={cn("relative flex items-center justify-center aspect-square w-full min-w-[300px]", className)}>

            {/* Outer Ring */}
            <motion.div
                className="absolute inset-0 rounded-full border-[1px] border-dashed border-teal/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            />

            {/* Inner Ring */}
            <motion.div
                className="absolute inset-[15%] rounded-full border border-teal/10 bg-teal/5 backdrop-blur-sm shadow-[inset_0_0_30px_rgba(45,212,191,0.1)]"
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            />

            {/* Compass Core */}
            <div className="relative z-10 w-24 h-24 rounded-full bg-bgCard border border-teal/50 shadow-[0_0_50px_rgba(45,212,191,0.2)] flex items-center justify-center">
                <Compass size={40} className="text-teal opacity-50" />

                {/* Animated Needle */}
                <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ rotate: -180 }}
                    animate={{ rotate: pointToNewVariable ? 180 : 45 }}
                    transition={{ type: "spring", stiffness: 30, damping: 10, delay: pointToNewVariable ? 1.5 : 0.5 }}
                >
                    <div className="w-[2px] h-[120%] bg-gradient-to-t from-transparent via-teal to-accent shadow-[0_0_10px_rgba(45,212,191,1)]">
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[12px] border-b-accent"></div>
                    </div>
                </motion.div>
            </div>

            {/* Orbital Nodes */}
            <div className="absolute inset-0">
                {/* Node 1: Sono */}
                <motion.div
                    className="absolute top-[5%] left-[20%] flex flex-col items-center"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1, type: "spring" }}
                >
                    <div className="w-10 h-10 rounded-full bg-bg border border-teal/30 flex items-center justify-center text-teal shadow-[0_0_15px_rgba(45,212,191,0.2)]">
                        <Moon size={18} />
                    </div>
                    <div className="text-[10px] uppercase tracking-widest text-teal mt-2 font-bold">Sono</div>
                </motion.div>

                {/* Node 2: Humor */}
                <motion.div
                    className="absolute top-[20%] right-[5%] flex flex-col items-center"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.2, type: "spring" }}
                >
                    <div className="w-10 h-10 rounded-full bg-bg border border-teal/30 flex items-center justify-center text-teal shadow-[0_0_15px_rgba(45,212,191,0.2)]">
                        <Smile size={18} />
                    </div>
                    <div className="text-[10px] uppercase tracking-widest text-teal mt-2 font-bold">Humor</div>
                </motion.div>

                {/* Node 3: Sintomas */}
                <motion.div
                    className="absolute bottom-[20%] right-[5%] flex flex-col items-center"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.4, type: "spring" }}
                >
                    <div className="w-10 h-10 rounded-full bg-bg border border-teal/30 flex items-center justify-center text-teal shadow-[0_0_15px_rgba(45,212,191,0.2)]">
                        <Activity size={18} />
                    </div>
                    <div className="text-[10px] uppercase tracking-widest text-teal mt-2 font-bold">Sintomas</div>
                </motion.div>

                {/* Node 4: Adesão */}
                <motion.div
                    className="absolute bottom-[5%] left-[20%] flex flex-col items-center"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.6, type: "spring" }}
                >
                    <div className="w-10 h-10 rounded-full bg-bg border border-teal/30 flex items-center justify-center text-teal shadow-[0_0_15px_rgba(45,212,191,0.2)]">
                        <CheckCircle size={18} />
                    </div>
                    <div className="text-[10px] uppercase tracking-widest text-teal mt-2 font-bold">Adesão</div>
                </motion.div>

                {/* Node 5 (NEW): Carga Alostática */}
                {pointToNewVariable && (
                    <motion.div
                        className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 2, type: "spring" }}
                    >
                        <div className="w-12 h-12 rounded-full bg-accent/20 border border-accent/60 flex items-center justify-center text-accent shadow-[0_0_20px_rgba(200,255,0,0.4)]">
                            <Activity size={24} />
                        </div>
                        <div className="absolute top-14 whitespace-nowrap text-[12px] uppercase tracking-widest text-accent mt-2 font-bold">
                            Carga Alostática
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Target Reticle */}
            <motion.div
                className={cn(
                    "absolute w-24 h-24 border border-accent/40 rounded-full flex items-center justify-center z-0",
                    pointToNewVariable ? "bottom-[-30px] left-1/2 -translate-x-1/2" : "top-0 right-0 origin-center"
                )}
                initial={{ opacity: 0, scale: 1.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: pointToNewVariable ? 2.5 : 2, duration: 1 }}
            >
                <div className="absolute text-accent text-[9px] uppercase tracking-[0.2em] font-bold bottom-full mb-2 whitespace-nowrap">
                    Optimal Vector
                </div>
                <div className="w-1 h-3 bg-accent absolute top-0"></div>
                <div className="w-1 h-3 bg-accent absolute bottom-0"></div>
                <div className="w-3 h-1 bg-accent absolute left-0"></div>
                <div className="w-3 h-1 bg-accent absolute right-0"></div>
            </motion.div>
        </div>
    );
}
