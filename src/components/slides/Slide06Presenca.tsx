import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, AccentBar, Tag, DecoNumber } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { ShieldAlert, Zap } from 'lucide-react';
import { MorphCard } from '../ui/MorphCard';
import { motion } from 'framer-motion';

export function Slide06Presenca() {
    usePresentation();

    return (
        <Slide id={6}>
            <DecoNumber num="II" color="violet" layoutId="superpower-deco" />

            <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
                <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-transparent z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent z-10"></div>
                <img
                    src="/scarlet_witch_cinematic.png"
                    alt="Cinematic Red Flow"
                    className="absolute right-0 top-0 w-2/3 h-full object-cover object-left opacity-30 mix-blend-screen"
                />
            </div>

            <div className="relative z-10 w-full h-full flex flex-col justify-center">
                <Step step={0}>
                    <motion.div layoutId="superpower-label" className="text-[0.65rem] tracking-[0.3em] uppercase text-dimmer mb-3 origin-left">Superpoder 02 / 04</motion.div>
                    <Tag color="violet" layoutId="superpower-tag">Presença Contínua</Tag>
                    <SlideTitle className="text-violet" layoutId="superpower-title">
                        ACABOU O BURACO NEGRO<br />DE 30 DIAS
                    </SlideTitle>
                    <AccentBar color="violet" layoutId="superpower-accent" />
                </Step>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-12 w-full max-w-6xl">
                    <Step step={0}>
                        <div className="flex flex-col gap-6">
                            <p className="text-2xl text-fg font-light leading-relaxed">
                                O modelo tradicional sofre de uma falha grave: <strong className="text-red font-medium">a cegueira temporal</strong>.
                            </p>
                            <p className="text-lg text-dim leading-relaxed">
                                A dieta não falha na terça-feira à tarde no consultório. Ela falha na sexta-feira à noite, num momento de ansiedade e iFood aberto, quando você está inalcançável.
                            </p>
                        </div>
                    </Step>

                    <div className="flex flex-col gap-8 justify-center lg:pl-10">
                        <Step step={0}>
                            <MorphCard color="#ef4444" className="p-8 border-red/20 bg-red/5 backdrop-blur-xl">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="text-xs uppercase tracking-widest text-red font-bold">O Abismo Clínico</div>
                                    <ShieldAlert className="text-red opacity-50" size={24} />
                                </div>
                                <div className="flex items-baseline gap-2">
                                    <AnimatedCounter to={720} duration={2} className="text-6xl font-black text-fg" />
                                    <span className="text-xl text-dim">horas</span>
                                </div>
                                <div className="text-sm text-dim mt-2">O tempo passivo que o paciente fica <span className="text-red font-medium">sozinho</span> tomando micro-decisões críticas.</div>
                            </MorphCard>
                        </Step>

                        <Step step={0}>
                            <MorphCard color="#f43f5e" className="p-8 border-red/30 bg-red/10 shadow-[0_0_40px_rgba(239,68,68,0.15)] ring-1 ring-red/50 relative overflow-hidden backdrop-blur-xl">
                                <div className="absolute top-0 left-0 w-1 h-full bg-red"></div>
                                <div className="flex justify-between items-start mb-4">
                                    <div className="text-xs uppercase tracking-widest text-red font-bold">A Solução 4.0</div>
                                    <Zap className="text-red" size={24} />
                                </div>
                                <div className="flex items-baseline gap-2">
                                    <AnimatedCounter to={24} duration={2} className="text-6xl font-black text-red" />
                                    <span className="text-xl text-red/70">/ 7</span>
                                </div>
                                <div className="text-sm text-fg font-medium mt-2 leading-relaxed">Agentes autônomos supervisionam hábitos e ajustam rotinas de emergência no momento exato em que a fraqueza ataca.</div>
                            </MorphCard>
                        </Step>
                    </div>
                </div>
            </div>
        </Slide>
    );
}
