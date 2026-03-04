import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, BodyText, AccentBar, Tag, DecoNumber } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { PulseOrb } from '../ui/PulseOrb';
import { GlowLine } from '../ui/GlowLine';
import { Bot, MessageSquare, Calculator, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { MorphCard } from '../ui/MorphCard';

export function Slide08Incansavel() {
    usePresentation();

    return (
        <Slide id={8}>
            <DecoNumber num="IV" color="blue" />

            <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
                <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/90 to-transparent z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent z-10"></div>
                <img
                    src="/dr_manhattan_cinematic.png"
                    alt="Cinematic Processing"
                    className="absolute right-0 top-0 w-1/2 h-full object-cover object-left opacity-30 mix-blend-screen"
                />
            </div>

            <div className="relative z-10 w-full h-full flex flex-col justify-center items-center">
                <Step step={0} className="w-full flex flex-col items-center text-center">
                    <motion.div layoutId="superpower-label" className="text-[0.65rem] tracking-[0.3em] uppercase text-dimmer mb-3 origin-center">Superpoder 04 / 04</motion.div>
                    <Tag color="blue" layoutId="superpower-tag">O Fator Escala</Tag>
                    <SlideTitle className="text-blue" layoutId="superpower-title">
                        UM ALIADO INCANSÁVEL
                    </SlideTitle>
                    <AccentBar color="blue" layoutId="superpower-accent" />
                    <p className="text-xl text-fg font-light mt-4 max-w-3xl">
                        A conta não fecha: você não pode dar atenção premium a 200 pacientes ao mesmo tempo. <strong>Até agora.</strong>
                    </p>
                </Step>

                <div className="flex flex-col lg:flex-row gap-16 mt-12 w-full max-w-5xl items-center justify-center mx-auto">
                    {/* Left Side: The "Why" */}
                    <div className="w-full lg:w-1/3 relative z-10 flex text-left">
                        <Step step={0} className="w-full">
                            <MorphCard color="#3b82f6" className="p-8 bg-blue/10 border-blue/20">
                                <div className="text-xl font-bold text-blue mb-4">Escala Generativa</div>
                                <BodyText className="text-dim leading-relaxed">
                                    Agentes autônomos treinados com <em>seus</em> protocolos. Eles tiram dúvidas simples, recalculam porções e consolam pacientes em momentos de crise às 3h da manhã de domingo.
                                </BodyText>
                            </MorphCard>
                        </Step>
                    </div>

                    {/* Right Side: PulseOrb Diamond */}
                    <div className="w-full lg:w-2/3 h-[400px] relative">
                        <Step step={0} className="w-full h-full">
                            <div className="relative w-full h-full flex items-center justify-center">

                                {/* SVG for connecting lines */}
                                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                                    <GlowLine path="M 320 200 L 320 60" color="#3b82f6" width={640} height={400} delay={0.5} duration={1} />
                                    <GlowLine path="M 320 200 L 455 200" color="#3b82f6" width={640} height={400} delay={0.7} duration={1} />
                                    <GlowLine path="M 320 200 L 320 340" color="#3b82f6" width={640} height={400} delay={0.9} duration={1} />
                                    <GlowLine path="M 320 200 L 185 200" color="#3b82f6" width={640} height={400} delay={1.1} duration={1} />
                                </svg>

                                {/* Core Brain */}
                                <motion.div
                                    className="absolute w-16 h-16 bg-blue/10 border border-blue/50 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.3)] z-10"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                                >
                                    <Bot size={24} className="text-blue" />
                                </motion.div>

                                {/* Top Orb */}
                                <div className="absolute top-4 left-1/2 -translate-x-1/2">
                                    <PulseOrb color="#3b82f6" size={60} delay={1.5} label="CALCULA">
                                        <Calculator size={20} />
                                    </PulseOrb>
                                </div>

                                {/* Right Orb */}
                                <div className="absolute top-1/2 right-24 -translate-y-1/2">
                                    <PulseOrb color="#3b82f6" size={60} delay={1.7} label="AJUSTA">
                                        <MessageSquare size={20} />
                                    </PulseOrb>
                                </div>

                                {/* Bottom Orb */}
                                <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                                    <PulseOrb color="#3b82f6" size={60} delay={1.9} label="PESQUISA">
                                        <Search size={20} />
                                    </PulseOrb>
                                </div>

                                {/* Left Orb */}
                                <div className="absolute top-1/2 left-24 -translate-y-1/2">
                                    <PulseOrb color="#3b82f6" size={60} delay={2.1} label="ACOLHE">
                                        <Bot size={20} />
                                    </PulseOrb>
                                </div>

                            </div>
                        </Step>
                    </div>
                </div>
            </div>
        </Slide>
    );
}
