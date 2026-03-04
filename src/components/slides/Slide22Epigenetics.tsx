import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, AccentBar, Tag, BodyText } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { AnimatedDNA } from '../ui/AnimatedDNA';

export function Slide22Epigenetics() {
    usePresentation();

    return (
        <Slide id={22}>
            <Step step={0}>
                <Tag color="blue">Olhando para o Futuro</Tag>
                <SlideTitle>A ERA DA <span className="text-blue">EPIGENÉTICA</span></SlideTitle>
                <AccentBar color="blue" />
            </Step>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full max-w-6xl">
                <Step step={0} className="w-full flex flex-col gap-8">
                    <BodyText className="text-xl leading-relaxed">
                        O DNA <strong>não é um destino</strong>.<br />É apenas um painel de controle cheio de interruptores.
                    </BodyText>

                    <div className="p-8 bg-blue/5 border border-blue/20 rounded-xl backdrop-blur-sm">
                        <div className="text-blue font-bold mb-4 uppercase tracking-widest text-sm">Engenharia do Corpo Humano</div>
                        <p className="text-dim leading-relaxed">
                            A dieta, o estresse e o ambiente são as mãos que ligam ou desligam esses genes ao longo da vida. Com mapeamento genético cruzado por IA de alta capacidade, você escolhe nutrientes bioativos específicos para <strong>silenciar genes inflamatórios</strong> e <strong>ativar cascatas de longevidade</strong>.
                        </p>
                    </div>
                </Step>

                <Step step={0}>
                    <AnimatedDNA />
                </Step>
            </div>
        </Slide>
    );
}
