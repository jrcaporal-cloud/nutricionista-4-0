import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { AnimatedMatrix } from '../ui/AnimatedMatrix';
import { AnimatedDataFunnel } from '../ui/AnimatedDataFunnel';

export function Slide15DataOverload() {
    usePresentation();

    return (
        <Slide id={15}>
            <AnimatedMatrix />

            <div className="relative z-10 flex flex-col items-center text-center">
                <Step step={0}>
                    <Tag color="red">O Novo Paradigma</Tag>
                    <SlideTitle>AFOGADOS EM <span className="text-red">DADOS</span></SlideTitle>
                    <AccentBar color="red" />
                </Step>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16 items-center relative z-10 w-full max-w-5xl mx-auto">
                    <Step step={0}>
                        <div
                            className="bg-bgCard/80 backdrop-blur-xl border border-red/20 p-8 rounded-2xl shadow-[0_20px_50px_rgba(239,68,68,0.1)] text-left flex flex-col gap-8"
                            style={{ transform: "perspective(1000px) rotateY(3deg)" }}
                        >
                            <div>
                                <h3 className="text-xl font-bold text-fg mb-2">A Explosão de Biomarcadores</h3>
                                <p className="text-dim text-sm leading-relaxed">
                                    Hoje, um único paciente pode gerar gigabytes de informações por mês: smartwatch, apps de treino, CGM contínuo, biometria facial, exames ômicos...
                                </p>
                            </div>

                            <div className="border-t border-red/10 pt-8">
                                <h3 className="text-xl font-bold text-fg mb-2">O Paradoxo da Informação</h3>
                                <p className="text-dim text-sm leading-relaxed">
                                    Ter dados não é ter diagnóstico. Sem uma ferramenta inteligente capaz de filtrar o ruído, toda essa telemetria torna-se apenas um fardo administrativo intransponível.
                                </p>
                            </div>
                        </div>
                    </Step>

                    <Step step={0} animationVariant="fadeRight">
                        <div className="flex justify-center items-center h-full w-full relative">
                            {/* Ambient glow behind funnel */}
                            <div className="absolute inset-0 bg-red/5 blur-3xl rounded-full"></div>

                            <AnimatedDataFunnel />
                        </div>
                    </Step>
                </div>
            </div>
        </Slide>
    );
}
