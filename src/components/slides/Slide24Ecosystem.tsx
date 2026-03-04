import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, BodyText, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { AnimatedEcosystemFlow } from '../ui/AnimatedEcosystemFlow';

export function Slide24Ecosystem() {
    usePresentation();

    return (
        <Slide id={24} className="justify-center items-center text-center">
            <Step step={0}>
                <Tag color="accent" className="mx-auto">Resumo da Ópera</Tag>
                <SlideTitle>O ECOSSISTEMA <span className="text-accent">4.0</span></SlideTitle>
                <AccentBar color="accent" className="mx-auto" />
            </Step>

            <div className="mt-8 w-full max-w-6xl mx-auto flex flex-col xl:flex-row items-center gap-12">
                <Step step={0} className="flex-1 w-full relative h-[450px]">
                    <AnimatedEcosystemFlow />
                </Step>

                <div className="flex-1 flex flex-col gap-6 w-full max-w-lg">
                    <Step step={0}>
                        <div className="bg-violet/5 border-l-2 border-violet p-4 rounded-r-xl">
                            <div className="font-bold text-violet text-sm tracking-widest uppercase mb-1">Captação</div>
                            <div className="text-dim text-sm">Sensores e wearables transmitem a realidade fisiológica do paciente de forma invisível.</div>
                        </div>
                    </Step>
                    <Step step={0}>
                        <div className="bg-blue/5 border-l-2 border-blue p-4 rounded-r-xl">
                            <div className="font-bold text-blue text-sm tracking-widest uppercase mb-1">Processamento</div>
                            <div className="text-dim text-sm">Modelos de IA limpam o ruído e extraem verdadeiros padrões de desvio e aderência.</div>
                        </div>
                    </Step>
                    <Step step={0}>
                        <div className="bg-accent/10 border border-accent/30 p-5 rounded-xl shadow-[0_0_20px_rgba(200,255,0,0.1)] transform md:-translate-x-4 z-10 relative backdrop-blur-md">
                            <div className="font-bold text-accent text-sm tracking-widest uppercase mb-1 flex justify-between">
                                <span>Julgamento</span>
                                <span className="bg-accent text-bg px-2 rounded-sm text-[10px]">HUMANO</span>
                            </div>
                            <div className="text-fg font-medium">Você aplica o bom senso, a empatia e adapta as condutas para o estilo de vida da pessoa.</div>
                        </div>
                    </Step>
                    <Step step={0}>
                        <div className="bg-teal/5 border-l-2 border-teal p-4 rounded-r-xl">
                            <div className="font-bold text-teal text-sm tracking-widest uppercase mb-1">Ação</div>
                            <div className="text-dim text-sm">O paciente recebe micro-ajustes na janela de oportunidade perfeita, gerando resultados reais.</div>
                        </div>
                    </Step>
                </div>
            </div>

            <Step step={0}>
                <BodyText className="mx-auto mt-8 text-center text-xl text-fg font-medium tracking-wide">
                    A máquina processa, você decide, o paciente vence.
                </BodyText>
            </Step>
        </Slide>
    );
}
