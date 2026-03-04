import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { AnimatedDonutChart } from '../ui/AnimatedDonutChart';

export function Slide21CaseStudy() {
    usePresentation();

    return (
        <Slide id={21} className="justify-center">
            <Step step={0}>
                <Tag color="red" className="mx-auto">Impacto Clínico Real</Tag>
                <SlideTitle className="text-center">REVERSÃO DA <span className="text-red">DIABETES TIPO 2</span></SlideTitle>
                <AccentBar color="red" className="mx-auto" />
            </Step>

            <Step step={0} className="mt-12 w-full max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-center gap-16 bg-bgCard/30 p-12 rounded-3xl border border-red/10 backdrop-blur-sm">

                    <div className="flex-shrink-0">
                        <AnimatedDonutChart startVal={9.2} endVal={5.4} label="HbA1c (%)" />
                    </div>

                    <div className="flex flex-col gap-8 text-left max-w-md">
                        <div>
                            <div className="text-xl text-red font-medium mb-1">Paciente, 45 anos</div>
                            <div className="text-dim">Resistência severa à insulina. Abordagens tradicionais falharam em baixar de 9%.</div>
                        </div>

                        <div className="w-12 h-px bg-red/30"></div>

                        <div>
                            <div className="text-xl text-accent font-medium mb-1">Reversão em 4 meses</div>
                            <ul className="text-dim space-y-2 mt-2">
                                <li className="flex gap-3"><span className="text-accent">✓</span> Ajuste dinâmico diário</li>
                                <li className="flex gap-3"><span className="text-accent">✓</span> Monitoramento CGM contínuo</li>
                                <li className="flex gap-3"><span className="text-accent">✓</span> Predição de picos via IA</li>
                            </ul>
                        </div>
                    </div>

                </div>
            </Step>
        </Slide>
    );
}
