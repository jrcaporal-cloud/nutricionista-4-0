import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { AnimatedPipeline } from '../ui/AnimatedPipeline';
import { motion } from 'framer-motion';

export function Slide10Flow() {
    usePresentation();

    return (
        <Slide id={10} className="items-center text-center">
            <Step step={0}>
                <motion.div layoutId="superpower-label" className="text-[0.65rem] tracking-[0.3em] uppercase text-teal mb-3 origin-center">Superpoder Central</motion.div>
                <Tag color="teal" className="mx-auto" layoutId="superpower-tag">Como funciona na prática</Tag>
                <SlideTitle layoutId="superpower-title">
                    O FLUXO DO <span className="text-teal">HEALTHCOMPASS</span>
                </SlideTitle>
                <AccentBar color="teal" className="mx-auto" layoutId="superpower-accent" />
            </Step>

            <div className="w-full mt-16 mb-8 flex justify-center">
                <Step step={0}>
                    <AnimatedPipeline />
                </Step>
            </div>

            <Step step={0}>
                <div className="bg-teal/5 border border-teal/20 p-8 text-[1rem] leading-relaxed text-dim mt-16 rounded-xl max-w-4xl mx-auto backdrop-blur-sm">
                    Você deixa de ser o profissional que o paciente vê uma vez por mês e passa a ser uma <strong className="text-teal font-normal text-xl">presença contínua e inteligente</strong> na vida dele.<br />
                    <span className="text-dimmer text-sm block mt-4 italic">
                        "Isso não é perder o controle para a tecnologia — é ganhar alcance sem perder profundidade."
                    </span>
                </div>
            </Step>
        </Slide>
    );
}
