import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, BodyText, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { AnimatedLivingDocument } from '../ui/AnimatedLivingDocument';

export function Slide17Precision() {
    usePresentation();

    return (
        <Slide id={17}>
            <Step step={0}>
                <Tag color="violet">A Morte da Dieta de Gaveta</Tag>
                <SlideTitle>NUTRIÇÃO DE <span className="text-violet">PRECISÃO</span></SlideTitle>
                <AccentBar color="violet" />
            </Step>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12 items-center w-full max-w-6xl">
                <Step step={0}>
                    <div className="flex flex-col gap-8">
                        <BodyText className="text-lg leading-relaxed">
                            A era de entregar um papel impresso com "Opção 1: Frango com Batata Doce" acabou.<br /><br />
                            Com a IA, o plano alimentar deixa de ser um documento estático e passa a ser um <strong>algoritmo vivo</strong> que se adapta ao contexto dinâmico do paciente.
                        </BodyText>

                        <div className="p-6 bg-violet/5 border border-violet/20 rounded-xl backdrop-blur-sm shadow-[0_10px_30px_rgba(139,92,246,0.05)]">
                            <div className="text-violet font-bold mb-4 uppercase tracking-widest text-sm">Variáveis Analisadas em Tempo Real:</div>
                            <ul className="space-y-3 text-sm text-dim">
                                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-violet/50"></div> Disponibilidade de tempo diário</li>
                                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-violet/50"></div> Ciclo menstrual e variações hormonais</li>
                                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-violet/50"></div> Qualidade do sono da noite anterior</li>
                                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-violet/50"></div> Preferências palatais cruzadas com perfil genético</li>
                            </ul>
                        </div>
                    </div>
                </Step>

                <Step step={0}>
                    <AnimatedLivingDocument />
                </Step>
            </div>
        </Slide>
    );
}
