import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, BodyText, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { Activity, Timer, Brain } from 'lucide-react';
import { AnimatedIcon } from '../ui/AnimatedIcon';
import { AnimatedCGM } from '../ui/AnimatedCGM';
import { MorphCard } from '../ui/MorphCard';

export function Slide18CGM() {
    usePresentation();

    return (
        <Slide id={18}>
            <Step step={0}>
                <Tag color="blue">Biometria Expandida</Tag>
                <SlideTitle>O IMPACTO DOS <span className="text-blue">CGMs</span></SlideTitle>
                <AccentBar color="blue" />
            </Step>

            <div className="mt-12">
                <Step step={0}>
                    <BodyText className="text-xl mb-8">
                        Os Monitores Contínuos de Glicose (CGMs) deixaram de ser exclusivos para diabéticos. Eles são o "raio-x" metabólico do Nutricionista 4.0.
                    </BodyText>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <AnimatedCGM />
                        </div>
                        <div className="flex flex-col gap-6">
                            <MorphCard color="#3b82f6" className="p-5 flex gap-4 items-start">
                                <div className="mt-1 text-blue"><AnimatedIcon icon={Activity} size={28} /></div>
                                <div className="text-left">
                                    <div className="font-bold text-fg">Curva Real</div>
                                    <div className="text-sm text-dim">Descobrimos que a aveia recomendada gerava um pico glicêmico invisível.</div>
                                </div>
                            </MorphCard>
                            <MorphCard color="#3b82f6" className="p-5 flex gap-4 items-start">
                                <div className="mt-1 text-blue"><AnimatedIcon icon={Timer} size={28} delay={0.2} /></div>
                                <div className="text-left">
                                    <div className="font-bold text-fg">Timing de Treino</div>
                                    <div className="text-sm text-dim">Ajuste da janela de carboidratos baseada na depleção exata ao vivo.</div>
                                </div>
                            </MorphCard>
                            <MorphCard color="#3b82f6" className="p-5 flex gap-4 items-start">
                                <div className="mt-1 text-blue"><AnimatedIcon icon={Brain} size={28} delay={0.4} /></div>
                                <div className="text-left">
                                    <div className="font-bold text-fg">Fadiga Mental</div>
                                    <div className="text-sm text-dim">Correlação direta entre quedas abruptas de glicemia e a névoa cerebral.</div>
                                </div>
                            </MorphCard>
                        </div>
                    </div>
                </Step>
            </div>
        </Slide>
    );
}
