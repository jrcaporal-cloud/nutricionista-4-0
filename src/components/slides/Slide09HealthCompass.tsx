import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, BodyText, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { AnimatedCompass } from '../ui/AnimatedCompass';
import { motion } from 'framer-motion';

export function Slide09HealthCompass() {
    usePresentation();

    return (
        <Slide id={9}>
            <Step step={0}>
                <motion.div layoutId="superpower-label" className="text-[0.65rem] tracking-[0.3em] uppercase text-teal mb-3 origin-left">Superpoder Central</motion.div>
                <Tag color="teal" layoutId="superpower-tag">O Artefato do Herói</Tag>
                <SlideTitle className="text-teal" layoutId="superpower-title">HEALTHCOMPASS</SlideTitle>
                <AccentBar color="teal" layoutId="superpower-accent" />
            </Step>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-10">
                <div>
                    <Step step={0}>
                        <BodyText>
                            Todo super-herói tem um poder. Os melhores também têm um <strong className="text-fg font-normal">artefato que amplifica esse poder</strong>. O Cerebro amplifica a clarividência do Professor X. O Mjolnir amplifica a força do Thor.
                        </BodyText>
                    </Step>

                    <Step step={0}>
                        <BodyText className="mt-6 text-teal font-medium">
                            O HealthCompass é o artefato que amplifica os superpoderes do Nutricionista 4.0.
                        </BodyText>
                    </Step>

                    <ul className="mt-10 space-y-5 text-dim font-light">
                        <Step step={0} animationVariant="fadeRight">
                            <li className="flex gap-4"><span className="text-teal font-bold">→</span><span>Coleta semanal estruturada: humor, sono, adesão, sintomas</span></li>
                        </Step>
                        <Step step={0} animationVariant="fadeRight">
                            <li className="flex gap-4"><span className="text-teal font-bold">→</span><span>IA que identifica padrões e gera feedbacks personalizados</span></li>
                        </Step>
                        <Step step={0} animationVariant="fadeRight">
                            <li className="flex gap-4"><span className="text-teal font-bold">→</span><span>Agente inteligente no WhatsApp — onde o paciente já está</span></li>
                        </Step>
                        <Step step={0} animationVariant="fadeRight">
                            <li className="flex gap-4"><span className="text-teal font-bold">→</span><span>Presença contínua sem trabalho contínuo</span></li>
                        </Step>
                    </ul>
                </div>

                <div className="flex justify-center items-center h-full">
                    <Step step={0}>
                        <motion.div layoutId="health-compass-magic" className="w-full max-w-md relative">
                            {/* Decorative background glow */}
                            <div className="absolute inset-0 bg-teal/20 blur-[100px] rounded-full pointer-events-none"></div>
                            <AnimatedCompass />
                        </motion.div>
                    </Step>
                </div>
            </div>
        </Slide>
    );
}
