import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, AccentBar, Tag, BodyText } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { AnimatedBalanceScale } from '../ui/AnimatedBalanceScale';
import { ShieldCheck, HeartHandshake } from 'lucide-react';

export function Slide11Responsibility() {
    usePresentation();

    return (
        <Slide id={11}>
            <Step step={0}>
                <Tag color="red">Responsabilidade</Tag>
                <SlideTitle className="text-red">
                    COM GRANDES PODERES<br />VÊM GRANDES RESPONSABILIDADES
                </SlideTitle>
                <AccentBar color="red" />
            </Step>

            <div className="flex flex-col xl:flex-row gap-16 mt-10 items-center justify-between w-full max-w-6xl">
                <div className="flex-1 w-full max-w-lg">
                    <Step step={0}>
                        <BodyText className="text-lg leading-relaxed mb-8">
                            A tecnologia nunca substituirá o que nos faz humanos. Na verdade, ela <strong className="text-fg font-normal">libera você</strong> das tarefas operacionais para focar no que realmente importa.
                        </BodyText>
                    </Step>

                    <div className="space-y-6">
                        <Step step={0}>
                            <div className="flex gap-4 p-4 rounded-xl border border-red/20 bg-red/5 backdrop-blur-sm">
                                <ShieldCheck className="text-red shrink-0" />
                                <div>
                                    <div className="font-bold text-fg mb-1">Segurança e Vieses</div>
                                    <div className="text-sm text-dim">A IA aconselha, você decide. O julgamento final e a responsabilidade ética, jurídica e clínica são sempre do nutricionista. Nunca delegue decisões críticas para um modelo autônomo.</div>
                                </div>
                            </div>
                        </Step>

                        <Step step={0}>
                            <div className="flex gap-4 p-4 rounded-xl border border-accent/20 bg-accent/5 backdrop-blur-sm">
                                <HeartHandshake className="text-accent shrink-0" />
                                <div>
                                    <div className="font-bold text-fg mb-1">O Fator Humano</div>
                                    <div className="text-sm text-dim">Ao eliminar 80% do trabalho repetitivo na triagem e montagem de planos, você tem o dobro de banda mental para praticar a escuta ativa e o acolhimento durante a sessão.</div>
                                </div>
                            </div>
                        </Step>
                    </div>
                </div>

                <div className="flex-1 relative w-full h-full min-h-[400px] flex items-center justify-center">
                    <Step step={0}>
                        <AnimatedBalanceScale />
                    </Step>
                </div>
            </div>
        </Slide>
    );
}
