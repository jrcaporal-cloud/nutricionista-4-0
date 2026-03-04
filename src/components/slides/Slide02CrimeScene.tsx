import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { motion } from 'framer-motion';

export function Slide02CrimeScene() {
    usePresentation(); // 4 steps

    return (
        <Slide id={1}>
            <Step step={0}>
                <Tag color="red">O Ponto Cego Clínico</Tag>
                <SlideTitle>A CENA DO <span className="text-red">CRIME</span></SlideTitle>
                <AccentBar color="red" />
            </Step>

            {/* Background Evidence Markers */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <motion.div className="absolute top-1/4 left-1/4 w-3 h-3 bg-red rounded-full"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3], boxShadow: ['0 0 0px #ef4444', '0 0 20px #ef4444', '0 0 0px #ef4444'] }}
                    transition={{ duration: 2, repeat: Infinity }} />
                <motion.div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-red rounded-full"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3], boxShadow: ['0 0 0px #ef4444', '0 0 20px #ef4444', '0 0 0px #ef4444'] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }} />
                <motion.div className="absolute top-2/3 left-1/2 w-4 h-4 bg-red rounded-full"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3], boxShadow: ['0 0 0px #ef4444', '0 0 20px #ef4444', '0 0 0px #ef4444'] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 1 }} />

                {/* Animated Crime Tape SVG */}
                <motion.div
                    className="absolute top-1/2 left-0 w-full h-[60px] flex items-center overflow-hidden bg-red/10 border-y border-red/30 -rotate-3"
                    initial={{ width: '0%', opacity: 0 }}
                    animate={{ width: '110%', opacity: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    style={{ transformOrigin: 'left center' }}
                >
                    <div className="text-red/40 font-mono font-bold text-2xl tracking-[0.5em] whitespace-nowrap -ml-4" style={{ transform: "rotate(0deg)" }}>
                        CENA DO CRIME METABÓLICO // CENA DO CRIME METABÓLICO // CENA DO CRIME METABÓLICO // CENA DO CRIME METABÓLICO
                    </div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-8 relative z-10 w-full max-w-5xl">
                <Step step={0}>
                    <div className="p-8 border border-red/20 bg-bgCard/60 backdrop-blur-xl rounded-2xl flex flex-col items-center text-center">
                        <div className="text-xs tracking-widest uppercase text-red font-medium mb-4">O que a paciente diz</div>
                        <AnimatedCounter to={100} suffix="%" duration={2} className="text-6xl text-dim mb-4" color="#fff" />
                        <div className="text-lg text-dim">Adesão relatada</div>
                    </div>
                </Step>

                <Step step={0}>
                    <div className="p-8 border border-red/40 bg-red/5 backdrop-blur-xl rounded-2xl flex flex-col items-center text-center shadow-[0_20px_40px_rgba(239,68,68,0.15)] relative overflow-hidden">
                        <div className="text-xs tracking-widest uppercase text-red font-medium mb-4">O que os exames revelam</div>
                        <AnimatedCounter to={95} suffix="%" duration={2.5} className="text-7xl font-black mb-4" color="#ef4444" />
                        <div className="text-lg text-dim">Falha metabólica silenciosa</div>
                    </div>
                </Step>
            </div>

            <Step step={0} className="mt-16 z-10">
                <div className="text-xl leading-relaxed text-dim text-center max-w-3xl mx-auto">
                    <strong className="text-fg block mb-2 text-2xl">Ela não mentiu.</strong>
                    Ela simplesmente não viu o que você precisava ver — porque nunca te contou, porque nunca percebeu.<br /><br />
                    <span className="text-red font-medium">Isso é o ponto cego clínico — e ele mora no espaço invisível entre uma consulta e outra.</span>
                </div>
            </Step>
        </Slide>
    );
}
