import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { MorphCard } from '../ui/MorphCard';
import { Eye, BrainCircuit } from 'lucide-react';
import { motion } from 'framer-motion';

export function Slide04Metaphor() {
    usePresentation();

    return (
        <Slide id={4}>
            <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/70 to-transparent z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-bg via-transparent to-bg z-10"></div>
                <img
                    src="/professor_x_cinematic.png"
                    alt="Cinematic Waves"
                    className="absolute left-0 top-0 w-full h-2/3 object-cover object-top opacity-50 mix-blend-screen"
                />
            </div>

            <div className="relative z-10 items-center flex flex-col text-center w-full mt-32">
                <Step step={0}>
                    <Tag color="violet" className="mx-auto relative z-10">A Metáfora</Tag>
                    <div className="flex flex-col items-center justify-center gap-4 relative z-10">
                        <SlideTitle>
                            OS SEUS <span className="text-accent font-serif">SUPERPODERES</span>
                        </SlideTitle>
                    </div>
                    <AccentBar color="accent" className="mx-auto relative z-10" />
                </Step>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16 w-full max-w-5xl relative z-10">
                    <Step step={0}>
                        <MorphCard color="#8b5cf6" delay={0.2}>
                            <div className="absolute top-6 right-6">
                                {/* Orbiting atom styled icon */}
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                    className="w-12 h-12 flex items-center justify-center rounded-full border border-violet/30"
                                >
                                    <Eye className="text-violet opacity-80" size={20} />
                                </motion.div>
                            </div>
                            <div className="text-[0.7rem] font-medium tracking-[0.25em] uppercase text-violet mb-3 flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-violet animate-pulse"></div>
                                Grupo I
                            </div>
                            <div className="text-3xl font-bold text-violet mb-3 tracking-wide font-serif">CLARIVIDÊNCIA</div>
                            <div className="text-sm font-light text-dim mb-6 italic">"Ver o que o paciente esconde de si mesmo"</div>
                            <ul className="space-y-4 text-fg font-medium">
                                <li className="flex gap-4 items-start"><span className="text-violet font-bold">→</span><span>Visão de raio-X alimentar</span></li>
                                <li className="flex gap-4 items-start"><span className="text-violet font-bold">→</span><span>Previsão de quedas e desvios de dieta</span></li>
                            </ul>
                        </MorphCard>
                    </Step>

                    <Step step={0}>
                        <MorphCard color="#3b82f6" delay={0.4}>
                            <div className="absolute top-6 right-6">
                                <motion.div
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                                    className="w-12 h-12 flex items-center justify-center rounded-full border border-blue/30"
                                >
                                    <BrainCircuit className="text-blue opacity-80" size={20} />
                                </motion.div>
                            </div>
                            <div className="text-[0.7rem] font-medium tracking-[0.25em] uppercase text-blue mb-3 flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-blue animate-pulse"></div>
                                Grupo II
                            </div>
                            <div className="text-3xl font-bold text-blue mb-3 tracking-wide font-serif">ONISCIÊNCIA</div>
                            <div className="text-sm font-light text-dim mb-6 italic">"Processar 10.000 variáveis biológicas por segundo"</div>
                            <ul className="space-y-4 text-fg font-medium">
                                <li className="flex gap-4 items-start"><span className="text-blue font-bold">→</span><span>Monitoramento entre-consultas automático</span></li>
                                <li className="flex gap-4 items-start"><span className="text-blue font-bold">→</span><span>Agentes 24h para dúvidas de pacientes</span></li>
                            </ul>
                        </MorphCard>
                    </Step>
                </div>

                <Step step={0} className="relative z-10">
                    <p className="text-sm text-dimmer mt-16 leading-relaxed max-w-2xl mx-auto">
                        A IA é a infraestrutura. <span className="text-dim">Você é a inteligência diretiva que aperta o gatilho.</span>
                    </p>
                </Step>
            </div>
        </Slide>
    );
}
