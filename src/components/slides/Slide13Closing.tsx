import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { Sparkles } from 'lucide-react';
import { AnimatedIcon } from '../ui/AnimatedIcon';

export function Slide13Closing() {
    usePresentation();

    return (
        <Slide id={13} className="items-center text-center">
            <Step step={0} animationVariant="scaleIn">
                <div className="mb-6"><AnimatedIcon icon={Sparkles} size={48} color="rgba(139,92,246,0.8)" /></div>
                <div className="text-[0.72rem] font-medium tracking-[0.28em] uppercase text-dim mb-8">O Futuro da Nutrição</div>
            </Step>

            <Step step={0}>
                <SlideTitle className="text-[clamp(1.8rem,4vw,3.2rem)] max-w-4xl mx-auto leading-tight">
                    O FUTURO DA NUTRIÇÃO NÃO É A IA <span className="text-red line-through opacity-60">SUBSTITUINDO</span> O NUTRICIONISTA.
                </SlideTitle>
            </Step>

            <Step step={0}>
                <div className="flex items-center gap-4 w-full max-w-[320px] mx-auto my-10">
                    <div className="flex-1 h-[1px] bg-accent/20"></div>
                    <div className="w-2 h-2 bg-accent rotate-45 opacity-80"></div>
                    <div className="flex-1 h-[1px] bg-accent/20"></div>
                </div>
            </Step>

            <Step step={0}>
                <SlideTitle className="text-accent text-[clamp(2rem,4.5vw,3.6rem)] max-w-4xl mx-auto leading-tight">
                    É O NUTRICIONISTA COM IA<br />SENDO INSUBSTITUÍVEL.
                </SlideTitle>
            </Step>

            <Step step={0}>
                <p className="text-[1rem] text-dim leading-relaxed max-w-[48ch] mx-auto mt-12 bg-bg p-4 rounded-lg">
                    A IA não vai substituir sua empatia. Ela vai comprar o tempo para você poder usá-la.<br /><br />
                    <strong className="text-fg text-xl">O que você vai fazer com esses superpoderes?</strong>
                </p>
            </Step>
        </Slide>
    );
}
