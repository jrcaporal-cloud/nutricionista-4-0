import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, BodyText, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { Activity, BellRing, BrainCircuit } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { AnimatedIcon } from '../ui/AnimatedIcon';

export function Slide27CaseC() {
    usePresentation();
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <Slide id={27}>
            <Step step={0}>
                <Tag color="red">Prática 3: A Mente 4.0</Tag>
                <SlideTitle>PREDIÇÃO DE <span className="text-red">DESISTÊNCIA</span></SlideTitle>
                <AccentBar color="red" />
            </Step>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full max-w-6xl" ref={ref}>
                <Step step={0}>
                    <BodyText className="text-xl mb-8 leading-relaxed">
                        Agir antes que o paciente abandone o tratamento e o temido "chute no balde" do final de semana aconteça.
                    </BodyText>

                    <div className="flex gap-4 items-start mb-6">
                        <div className="text-red mt-1 bg-red/10 p-2 rounded-lg">
                            <AnimatedIcon icon={BrainCircuit} size={24} />
                        </div>
                        <div>
                            <div className="font-bold text-fg text-lg">Ação Empática Pró-ativa</div>
                            <div className="text-dim">Você não espera o paciente marcar retorno daqui a 30 dias para descobrir que ele desistiu na primeira semana.</div>
                        </div>
                    </div>
                </Step>

                <Step step={0}>
                    <div className="bg-bgCard border border-fg/10 rounded-2xl p-6 shadow-2xl relative overflow-hidden">

                        <div className="flex justify-between items-center mb-6 border-b border-fg/10 pb-4">
                            <div className="flex items-center gap-3">
                                <Activity className="text-fg" size={20} />
                                <span className="font-bold text-fg">Monitor de Adesão</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red"></span>
                                </span>
                                <span className="text-xs text-red font-bold tracking-widest">ALERTA ALTO</span>
                            </div>
                        </div>

                        <div className="space-y-4 relative z-10">
                            <div className="flex justify-between items-center bg-bg/50 p-3 rounded-lg border border-fg/5">
                                <span className="text-sm text-dim">Fotos de refeições (48h)</span>
                                <span className="text-red font-mono font-bold">0 RECEBIDAS</span>
                            </div>
                            <div className="flex justify-between items-center bg-bg/50 p-3 rounded-lg border border-fg/5">
                                <span className="text-sm text-dim">HRV (Wearable)</span>
                                <span className="text-red font-mono font-bold">-15% (Estresse)</span>
                            </div>

                            <motion.div
                                className="mt-6 bg-red/10 border border-red/30 p-4 rounded-xl flex gap-4 items-start"
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 1 }}
                            >
                                <BellRing className="text-red shrink-0" size={24} />
                                <div>
                                    <div className="text-fg font-bold text-sm mb-1">Sugestão de Ação (Sexta, 19:00):</div>
                                    <div className="text-red/90 text-sm italic">
                                        "Envie um áudio empático. O padrão indica alta chance de compulsão alimentar esta noite."
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Subtle background pulse */}
                        <motion.div
                            className="absolute top-0 right-0 w-64 h-64 bg-red/5 rounded-full blur-3xl pointer-events-none"
                            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        />
                    </div>
                </Step>
            </div>
        </Slide>
    );
}
