import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, BodyText, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { AnimatedCompass } from '../ui/AnimatedCompass';
import { motion } from 'framer-motion';
import { ShieldCheck, Activity, LineChart } from 'lucide-react';
import { MorphCard } from '../ui/MorphCard';

export function Slide09bCompassZoom() {
    usePresentation();

    return (
        <Slide id={10}>
            <Step step={0}>
                <motion.div layoutId="superpower-label" className="text-[0.65rem] tracking-[0.3em] uppercase text-teal mb-3 origin-left">Superpoder Central</motion.div>
                <Tag color="teal" layoutId="superpower-tag">A Métrica Invisível</Tag>
                <SlideTitle className="text-teal" layoutId="superpower-title">O NORTE <span className="text-fg">VERDADEIRO</span></SlideTitle>
                <AccentBar color="teal" layoutId="superpower-accent" />
            </Step>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mt-12 items-center">

                {/* Left Side: The "Zoomed" Compass */}
                <div className="col-span-1 lg:col-span-5 flex justify-center items-center h-full relative">
                    <Step step={0}>
                        <motion.div
                            layoutId="health-compass-magic"
                            className="w-full max-w-[500px] relative origin-center"
                            style={{ scale: 1.2, transform: "translateX(-20px)" }}
                            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div className="absolute inset-0 bg-teal/10 blur-[120px] rounded-full pointer-events-none"></div>
                            <AnimatedCompass pointToNewVariable={true} />
                        </motion.div>
                    </Step>
                </div>

                {/* Right Side: The Deep Dive Text */}
                <div className="col-span-1 lg:col-span-7 flex flex-col gap-6 relative z-10">
                    <Step step={0}>
                        <BodyText className="text-xl mb-4 leading-relaxed">
                            O HealthCompass não substitui a balança, ele responde ao que a balança não consegue explicar.
                            Ele mede o <strong className="text-teal font-medium">terreno metabólico</strong> do paciente.
                        </BodyText>
                    </Step>

                    <div className="grid grid-cols-1 gap-6 mt-4">
                        <Step step={0}>
                            <MorphCard color="#2dd4bf" className="p-6 bg-teal/5 border-teal/20 flex gap-4 items-start">
                                <Activity className="text-teal shrink-0 mt-1" size={24} />
                                <div>
                                    <h3 className="font-bold text-fg mb-1">Prevenção do Ponto de Ruptura</h3>
                                    <p className="text-sm text-dim">
                                        Antes de um paciente furar a dieta severamente, marcadores invisíveis de estresse (HRV) e oscilações no humor afundam. O compasso detecta a tempestade antes dela chegar na balança.
                                    </p>
                                </div>
                            </MorphCard>
                        </Step>

                        <Step step={0}>
                            <MorphCard color="#2dd4bf" className="p-6 bg-teal/5 border-teal/20 flex gap-4 items-start">
                                <LineChart className="text-teal shrink-0 mt-1" size={24} />
                                <div>
                                    <h3 className="font-bold text-fg mb-1">Aderência vs. Força de Vontade</h3>
                                    <p className="text-sm text-dim">
                                        Você para de depender da disciplina finita do paciente. A IA calibra o plano baseada na capacidade real de execução dele naquela semana específica.
                                    </p>
                                </div>
                            </MorphCard>
                        </Step>

                        <Step step={0}>
                            <MorphCard color="#2dd4bf" className="p-6 bg-teal/5 border-teal/20 flex gap-4 items-start">
                                <ShieldCheck className="text-teal shrink-0 mt-1" size={24} />
                                <div>
                                    <h3 className="font-bold text-fg mb-1">Decisões Baseadas em Dados (N=1)</h3>
                                    <p className="text-sm text-dim">
                                        Remove o "achismo" da consulta. Quando a paciente relata "fome", o compasso cruza com o ciclo circadiano e diz exatamente qual via bioquímica precisa de suporte.
                                    </p>
                                </div>
                            </MorphCard>
                        </Step>
                    </div>
                </div>

            </div>
        </Slide>
    );
}
