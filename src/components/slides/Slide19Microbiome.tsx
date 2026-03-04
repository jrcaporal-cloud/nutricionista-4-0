import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, BodyText, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { AnimatedMicrobiome } from '../ui/AnimatedMicrobiome';

export function Slide19Microbiome() {
    usePresentation();

    return (
        <Slide id={19} className="justify-center text-center">
            <Step step={0}>
                <Tag color="teal" className="mx-auto">Fronteira Tecnológica</Tag>
                <SlideTitle>A CAIXA PRETA DO <span className="text-teal">MICROBIOMA</span></SlideTitle>
                <AccentBar color="teal" className="mx-auto" />
            </Step>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12 items-center w-full max-w-6xl mx-auto text-left">
                <Step step={0}>
                    <BodyText className="text-xl mb-8">
                        Até hoje, prescrever probióticos era um jogo de adivinhação baseado em sintomas vagos e tentativa e erro.
                    </BodyText>

                    <div className="p-8 bg-teal/5 border border-teal/20 rounded-xl relative overflow-hidden backdrop-blur-sm">
                        <div className="absolute right-[-10%] top-[-10%] w-64 h-64 bg-teal/10 rounded-full blur-3xl pointer-events-none"></div>
                        <h3 className="text-lg font-bold text-fg mb-4 uppercase tracking-widest text-sm">A Intervenção da IA</h3>
                        <p className="text-dim leading-relaxed">
                            Mapeamento genético da flora intestinal cruzado com literatura científica atualizada em tempo real. O Nutricionista 4.0 sabe <strong>exatamente qual cepa bacteriana</strong> a paciente precisa para melhorar a digestão e baixar a inflamação de grau baixo.
                        </p>
                    </div>
                </Step>

                <Step step={0} animationVariant="fadeUp">
                    <AnimatedMicrobiome />
                </Step>
            </div>
        </Slide>
    );
}
