import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, AccentBar, Tag, DecoNumber } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { AnimatedXRayPlate } from '../ui/AnimatedXRayPlate';
import { Eye, ScanSearch } from 'lucide-react';
import { motion } from 'framer-motion';

export function Slide05Clarividencia() {
    usePresentation();

    return (
        <Slide id={5}>
            <DecoNumber num="I" color="violet" layoutId="superpower-deco" />

            {/* Full Bleed Background Image - MOVED TO TOP OF DOM */}
            <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
                {/* Gradient to blend with background on the left */}
                <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-transparent z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent z-10"></div>
                <img
                    src="/dr_strange_cinematic.png"
                    alt="Cinematic Synapses"
                    className="absolute right-0 top-0 w-3/4 h-full object-cover object-left opacity-60 mix-blend-screen"
                />
            </div>

            <div className="relative z-10 w-full h-full flex flex-col justify-center">
                <Step step={0}>
                    <motion.div layoutId="superpower-label" className="text-[0.65rem] tracking-[0.3em] uppercase text-dimmer mb-3 origin-left">Superpoder 01 / 04</motion.div>
                    <Tag color="violet" layoutId="superpower-tag">A Clarividência Alimentar</Tag>
                    <SlideTitle className="text-violet" layoutId="superpower-title">
                        VOCÊ ENXERGA<br />O QUE O PACIENTE NÃO VÊ
                    </SlideTitle>
                    <AccentBar color="violet" layoutId="superpower-accent" />
                </Step>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-12 w-full max-w-6xl">
                    <div className="flex flex-col gap-10">
                        <Step step={0}>
                            <div className="relative border-l border-violet/20 pl-8 ml-2">
                                <div className="absolute -left-[20px] top-0 p-2 bg-bg rounded-lg border border-violet/30 text-violet">
                                    <Eye size={20} />
                                </div>
                                <h3 className="text-xl font-bold text-fg mb-3">O Paradigma Invisível</h3>
                                <p className="text-dim text-base leading-relaxed">
                                    Imagine olhar para um paciente e ver, flutuando acima dele, não o que ele <em>diz</em> que comeu, mas o que ele <strong>realmente</strong> ingeriu transposto para suas necessidades celulares.
                                </p>
                            </div>
                        </Step>

                        <Step step={0}>
                            <div className="relative border-l border-violet/20 pl-8 ml-2">
                                <div className="absolute -left-[20px] top-0 p-2 bg-bg rounded-lg border border-violet/30 text-violet">
                                    <ScanSearch size={20} />
                                </div>
                                <h3 className="text-xl font-bold text-fg mb-3">Visão Computacional</h3>
                                <p className="text-dim text-base leading-relaxed">
                                    A fotografia nutricional substitui os formulários longos. A Inteligência Artificial detecta a volumetria no prato e traduz macronutrientes e carga glicêmica em 0.5 segundos.
                                </p>
                            </div>
                        </Step>
                    </div>

                    <div className="flex items-center justify-center lg:justify-end">
                        <Step step={0} className="w-full">
                            <div className="relative flex justify-center items-center w-full aspect-square max-h-[450px] max-w-[450px] border border-violet/10 bg-bgCard/40 backdrop-blur-md rounded-[40px] p-8 shadow-[0_30px_60px_rgba(139,92,246,0.15)] mx-auto">
                                {/* Corner Accents */}
                                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-violet/40 rounded-tl-[40px]"></div>
                                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-violet/40 rounded-tr-[40px]"></div>
                                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-violet/40 rounded-bl-[40px]"></div>
                                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-violet/40 rounded-br-[40px]"></div>

                                <AnimatedXRayPlate className="w-[85%] h-[85%]" />

                                <div className="absolute top-8 right-8 text-[10px] font-mono text-violet font-bold tracking-[0.2em] border border-violet/30 px-3 py-1.5 bg-violet/10 rounded-md backdrop-blur-lg">
                                    SCAN_ACTIVE
                                </div>
                            </div>
                        </Step>
                    </div>
                </div>
            </div>
        </Slide>
    );
}
