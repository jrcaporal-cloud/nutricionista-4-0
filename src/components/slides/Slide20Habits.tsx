import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, BodyText, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { AnimatedNotificationTimeline } from '../ui/AnimatedNotificationTimeline';

export function Slide20Habits() {
    usePresentation();

    return (
        <Slide id={20}>
            <Step step={0}>
                <Tag color="violet">Modulação Comportamental</Tag>
                <SlideTitle>HACKEANDO <span className="text-violet">HÁBITOS</span></SlideTitle>
                <AccentBar color="violet" />
            </Step>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12 items-center w-full max-w-6xl">
                <Step step={0}>
                    <BodyText className="text-xl leading-relaxed">
                        Saber o que comer é apenas 10% da equação. A verdadeira barreira clínica é <strong>comportamental</strong>.<br /><br />
                        Plataformas 4.0 não apenas prescrevem, mas mapeiam gatilhos de comportamento em tempo real, enviando intervenções preventivas <strong className="text-violet">antes que a compulsão alimentar aconteça</strong>.
                    </BodyText>
                </Step>

                <Step step={0}>
                    <AnimatedNotificationTimeline />
                </Step>
            </div>
        </Slide>
    );
}
