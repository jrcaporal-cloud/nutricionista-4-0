import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { AnimatedPodium } from '../ui/AnimatedPodium';

export function Slide12Action() {
    usePresentation();

    return (
        <Slide id={12}>
            <Step step={0}>
                <Tag color="accent">Sua jornada começa aqui</Tag>
                <SlideTitle>
                    POR ONDE <span className="text-accent">COMEÇAR?</span>
                </SlideTitle>
                <AccentBar color="accent" />
            </Step>

            <div className="w-full mt-4">
                <Step step={0}>
                    <AnimatedPodium />
                </Step>
            </div>

            <Step step={0}>
                <p className="text-sm text-dim mt-12 leading-relaxed text-center max-w-3xl mx-auto">
                    O Nutricionista 4.0 não é o que sabe tudo sobre tecnologia no dia um. É o que tem a <strong className="text-fg font-medium">curiosidade de experimentar</strong>, a humildade de aprender e a sabedoria de saber onde ainda é insubstituível.
                </p>
            </Step>
        </Slide>
    );
}
