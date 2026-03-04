import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, BodyText, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { AnimatedSplitScreen } from '../ui/AnimatedSplitScreen';

export function Slide16Judgment() {
    usePresentation();

    return (
        <Slide id={16} className="justify-center">
            <Step step={0}>
                <Tag color="accent">A Habilidade Mestra</Tag>
                <SlideTitle>JULGAMENTO E <span className="text-accent">GOSTO</span></SlideTitle>
                <AccentBar color="accent" />
            </Step>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12 items-center w-full max-w-6xl">
                <Step step={0} className="relative">
                    <div
                        className="bg-bgCard/60 backdrop-blur-xl border border-accent/20 p-10 rounded-2xl shadow-[0_20px_50px_rgba(200,255,0,0.1)]"
                        style={{ transform: "perspective(1000px) rotateY(3deg)" }}
                    >
                        <BodyText className="text-xl leading-relaxed text-fg mb-8">
                            A Inteligência Artificial é excelente em encontrar correlações. Mas ela não tem <strong>Bom Senso</strong>.<br /><br />
                            O "Julgamento Clínico" é a capacidade de olhar para uma sugestão matemática perfeita e dizer: <em>"Sim, funciona no papel. Mas para essa paciente mãe de 3 filhos, isto é inviável."</em>
                        </BodyText>

                        <div className="pt-6 border-t border-accent/10 flex flex-wrap gap-4 items-center justify-between">
                            <div className="bg-bg text-dim border border-dim/20 px-4 py-2 rounded text-sm font-medium">A IA dá a precisão.</div>
                            <div className="text-accent text-sm tracking-widest uppercase font-bold">Você dá o gosto.</div>
                        </div>
                    </div>
                </Step>

                <Step step={0} animationVariant="fadeRight">
                    <AnimatedSplitScreen />
                </Step>
            </div>
        </Slide>
    );
}
