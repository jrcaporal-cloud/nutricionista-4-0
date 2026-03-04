import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, BodyText, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { Lock, Scale } from 'lucide-react';
import { AnimatedIcon } from '../ui/AnimatedIcon';
import { AnimatedShield } from '../ui/AnimatedShield';
export function Slide23Ethics() {
    usePresentation();

    return (
        <Slide id={23}>
            <Step step={0}>
                <Tag color="red">Responsabilidade Algorítmica</Tag>
                <SlideTitle>A ÉTICA DO <span className="text-red">DADO</span></SlideTitle>
                <AccentBar color="red" />
            </Step>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full max-w-6xl">
                <Step step={0}>
                    <BodyText className="text-xl mb-8 leading-relaxed">
                        Com grandes poderes, vêm grandes responsabilidades. A privacidade do paciente não é apenas uma lei (LGPD), é o <strong>alicerce da sua autoridade clínica</strong>.
                    </BodyText>

                    <div className="flex flex-col gap-6">
                        <div className="bg-bgCard border border-red/20 p-6 rounded-xl shadow-lg backdrop-blur-sm">
                            <div className="flex items-center gap-4 mb-3">
                                <div className="w-10 h-10 rounded-full bg-red/10 flex items-center justify-center text-red">
                                    <AnimatedIcon icon={Lock} size={20} />
                                </div>
                                <div className="font-bold text-fg tracking-wide uppercase text-sm">Anonimização Total</div>
                            </div>
                            <div className="text-sm text-dim leading-relaxed">As IAs do consultório 4.0 devem rodar em servidores blindados. Regra de ouro: <strong className="text-red">nenhum dado sensível (PII)</strong> é usado para treinar modelos públicos.</div>
                        </div>

                        <div className="bg-bgCard border border-red/20 p-6 rounded-xl shadow-lg backdrop-blur-sm">
                            <div className="flex items-center gap-4 mb-3">
                                <div className="w-10 h-10 rounded-full bg-red/10 flex items-center justify-center text-red">
                                    <AnimatedIcon icon={Scale} size={20} delay={0.2} />
                                </div>
                                <div className="font-bold text-fg tracking-wide uppercase text-sm">Cura de Viés</div>
                            </div>
                            <div className="text-sm text-dim leading-relaxed">Algoritmos podem herdar preconceitos culturais. Você, profissional humano, é a <strong className="text-red">camada final de auditoria</strong> garantindo adequação socioeconômica.</div>
                        </div>
                    </div>
                </Step>

                <Step step={0}>
                    <AnimatedShield />
                </Step>
            </div>
        </Slide>
    );
}
