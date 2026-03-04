import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { MegaTitle, BodyText, AccentBar, Tag, DecoNumber } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { Zap } from 'lucide-react';
import { AnimatedIcon } from '../ui/AnimatedIcon';
import { ParticleField } from '../ui/ParticleField';

export function Slide01Hook() {
    // Slide 0: 3 total steps (initial + 3 clicks)
    usePresentation();

    return (
        <Slide className="items-center text-center" id={0}>
            <DecoNumber num="4" color="accent" />

            <div className="fixed inset-0 pointer-events-none z-0">
                <ParticleField color="rgba(200,255,0,0.4)" particleCount={50} speed={0.2} />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-bg/50 to-bg"></div>
            </div>

            <Step step={0} animationVariant="fadeRight" className="relative z-10 w-full flex justify-center mt-12">
                <Tag color="accent">Nutrição · Inteligência Artificial · Tecnologia</Tag>
            </Step>

            <Step step={0} animationVariant="scaleIn" className="relative w-full max-w-6xl py-6 z-10 flex flex-col justify-center items-center mx-auto">
                <MegaTitle className="text-center w-full tracking-tighter text-[clamp(2.5rem,7vw,6.5rem)]">
                    OS SUPERPODERES<br />
                    <span className="text-white/60">DO</span> <span className="text-accent">NUTRICIONISTA 4.0</span>
                </MegaTitle>
            </Step>

            <Step step={0} className="w-full flex flex-col items-center justify-center mt-4 z-10 relative">
                <AccentBar color="accent" />
                <BodyText className="mx-auto text-center text-[clamp(1rem,1.6vw,1.15rem)]">
                    A IA não vai substituir o nutricionista.<br />
                    <strong className="text-fg text-2xl mt-4 block">Vai substituir os que não a usarem.</strong>
                </BodyText>
            </Step>

            <Step step={0} className="w-full flex justify-center z-10 relative">
                <div className="flex items-center justify-center gap-5 mt-16 px-8 py-4 bg-bg/40 backdrop-blur-sm border border-white/5 rounded-full">
                    <div className="w-14 h-14 rounded-full border border-accent/30 bg-accent/5 flex items-center justify-center">
                        <AnimatedIcon icon={Zap} size={32} color="rgba(200,255,0,0.8)" />
                    </div>
                    <div className="text-left">
                        <div className="font-bold text-lg text-white">Seu Nome</div>
                        <div className="text-xs text-dim tracking-widest uppercase">Credenciais · HealthCompass</div>
                    </div>
                </div>
            </Step>
        </Slide>
    );
}
