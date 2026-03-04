import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, BodyText, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { FileText, Watch, Zap } from 'lucide-react';
import { AnimatedIcon } from '../ui/AnimatedIcon';
import { MorphCard } from '../ui/MorphCard';
import { GlowLine } from '../ui/GlowLine';

export function Slide25CaseA() {
    usePresentation();

    return (
        <Slide id={25}>
            <Step step={0}>
                <Tag color="blue">Prática 1: Cruzamento de Dados</Tag>
                <SlideTitle>CONSULTA <span className="text-blue">HIPER-PERSONALIZADA</span></SlideTitle>
                <AccentBar color="blue" />
            </Step>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full max-w-6xl">
                <Step step={0}>
                    <BodyText className="text-xl mb-8 leading-relaxed">
                        A IA condensa horas de análise em segundos. Ela cruza exames laboratoriais passados com a telemetria do smartwatch do paciente.
                    </BodyText>
                    <BodyText className="text-dim text-lg">
                        <strong>Resultado:</strong> O foco da consulta deixa de ser "preencher planilha" e passa a ser a discussão do plano de ação e acolhimento do paciente.
                    </BodyText>
                </Step>

                <Step step={0} className="relative flex flex-col gap-6">
                    <MorphCard color="#3b82f6" className="p-5 flex gap-4 items-center w-3/4 self-start">
                        <div className="w-12 h-12 rounded-full bg-blue/10 flex items-center justify-center text-blue shrink-0">
                            <AnimatedIcon icon={FileText} size={24} />
                        </div>
                        <div className="text-left">
                            <div className="text-xs text-blue uppercase tracking-widest font-bold">Input 1</div>
                            <div className="text-fg font-medium">Exame: Ferritina Baixa</div>
                        </div>
                    </MorphCard>

                    <MorphCard color="#3b82f6" className="p-5 flex gap-4 items-center w-3/4 self-end">
                        <div className="w-12 h-12 rounded-full bg-blue/10 flex items-center justify-center text-blue shrink-0">
                            <AnimatedIcon icon={Watch} size={24} delay={0.2} />
                        </div>
                        <div className="text-left">
                            <div className="text-xs text-blue uppercase tracking-widest font-bold">Input 2</div>
                            <div className="text-fg font-medium">Smartwatch: Sono REM ruim</div>
                        </div>
                    </MorphCard>

                    {/* Connection Lines */}
                    <div className="absolute inset-0 pointer-events-none z-[-1] flex items-center justify-center">
                        <GlowLine path="M 150 50 C 250 50, 100 150, 200 150" color="#3b82f6" width={300} height={200} />
                    </div>

                    <MorphCard color="#c8ff00" className="p-6 flex gap-4 items-center w-full bg-accent/5 border-accent/40 mt-4 shadow-[0_0_30px_rgba(200,255,0,0.15)] relative z-10 left-1/2 -translate-x-1/2">
                        <div className="w-12 h-12 rounded-full bg-accent text-bg flex items-center justify-center shrink-0">
                            <AnimatedIcon icon={Zap} size={24} delay={0.4} />
                        </div>
                        <div className="text-left">
                            <div className="text-xs text-accent uppercase tracking-widest font-bold mb-1">Diagnóstico IA (Alerta)</div>
                            <div className="text-fg font-medium">Fadiga crônica vespertina mapeada. Focar suplementação de Ferro e Magnésio.</div>
                        </div>
                    </MorphCard>
                </Step>
            </div>
        </Slide>
    );
}
