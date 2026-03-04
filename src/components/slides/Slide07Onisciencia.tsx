import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, AccentBar, Tag, DecoNumber } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { AnimatedOrbitalData } from '../ui/AnimatedOrbitalData';
import { BrainCircuit, Fingerprint } from 'lucide-react';
import { motion } from 'framer-motion';

export function Slide07Onisciencia() {
    usePresentation();

    return (
        <Slide id={7}>
            <DecoNumber num="III" color="blue" layoutId="superpower-deco" />

            <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
                <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-transparent z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent z-10"></div>
                <img
                    src="/dr_manhattan_cinematic.png"
                    alt="Cinematic Atom"
                    className="absolute right-0 top-0 w-2/3 h-full object-cover object-left opacity-30 mix-blend-screen"
                />
            </div>

            <div className="relative z-10 w-full h-full flex flex-col justify-center items-center">
                <Step step={0} className="w-full flex flex-col items-center text-center">
                    <motion.div layoutId="superpower-label" className="text-[0.65rem] tracking-[0.3em] uppercase text-dimmer mb-3 origin-center">Superpoder 03 / 04</motion.div>
                    <Tag color="blue" layoutId="superpower-tag">Onisciência Clínica</Tag>
                    <SlideTitle className="text-blue" layoutId="superpower-title">
                        PROCESSAMENTO BEYOND-HUMAN
                    </SlideTitle>
                    <AccentBar color="blue" layoutId="superpower-accent" />
                    <h2 className="text-2xl font-light text-fg mt-4 max-w-2xl">
                        A máquina encontra o que os olhos <strong className="text-blue font-medium">ignoram</strong>.
                    </h2>
                </Step>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center mt-16 w-full max-w-6xl mx-auto">

                    {/* Left Text Block */}
                    <div className="flex justify-end text-right">
                        <Step step={0}>
                            <div className="relative border-r border-blue/20 pr-8 mr-2">
                                <div className="absolute -right-[20px] top-0 p-2 bg-bg rounded-lg border border-blue/30 text-blue">
                                    <BrainCircuit size={20} />
                                </div>
                                <h3 className="text-xl font-bold text-fg mb-3">300 Variáveis <br />em Segundos</h3>
                                <p className="text-dim text-base leading-relaxed">
                                    A IA cruza instantaneamente exames dos últimos 3 anos, dados do wearable e genômica. Encontrando pontes invisíveis.
                                </p>
                            </div>
                        </Step>
                    </div>

                    {/* Center Graphic */}
                    <div className="flex items-center justify-center relative z-10">
                        <Step step={0} className="w-full">
                            <div className="relative w-full max-w-[450px] aspect-square flex items-center justify-center mx-auto">
                                <AnimatedOrbitalData className="w-full h-full transform scale-110" />
                            </div>
                        </Step>
                    </div>

                    {/* Right Text Block */}
                    <div className="flex justify-start text-left">
                        <Step step={0}>
                            <div className="relative border-l border-blue/20 pl-8 ml-2">
                                <div className="absolute -left-[20px] top-0 p-2 bg-bg rounded-lg border border-blue/30 text-blue">
                                    <Fingerprint size={20} />
                                </div>
                                <h3 className="text-xl font-bold text-fg mb-3">Medicina<br />N=1</h3>
                                <p className="text-dim text-base leading-relaxed">
                                    Esqueça o 'protocolo padrão'. Trata-se do <strong>protocolo exato</strong> para o metabolismo singular do paciente, ao vivo.
                                </p>
                            </div>
                        </Step>
                    </div>

                </div>
            </div>
        </Slide>
    );
}
