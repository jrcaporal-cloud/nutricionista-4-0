import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, BodyText, AccentBar } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { Globe, Instagram, Mail, QrCode } from 'lucide-react';

export function Slide14QA() {
    usePresentation();

    return (
        <Slide id={14}>
            <Step step={0}>
                <SlideTitle>PERGUNTAS?</SlideTitle>
                <AccentBar color="teal" />
            </Step>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-16 items-center">
                <Step step={0}>
                    <BodyText className="mb-10 text-xl text-fg">
                        Obrigado pela presença.<br />Vamos continuar a conversa?
                    </BodyText>

                    <div className="flex flex-col gap-6 text-lg text-dim font-light">
                        <div className="flex items-center gap-4">
                            <Globe className="text-teal w-6 h-6" />
                            <span>[ Site / link do HealthCompass ]</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <Instagram className="text-teal w-6 h-6" />
                            <span>[ Instagram / LinkedIn ]</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <Mail className="text-teal w-6 h-6" />
                            <span>[ seu@email.com ]</span>
                        </div>
                    </div>
                </Step>

                <Step step={0} animationVariant="scaleIn">
                    <div className="flex flex-col items-center justify-center gap-4 bg-teal/5 border border-teal/20 backdrop-blur-sm p-12 rounded-xl">
                        <div className="border border-teal/30 border-dashed w-[200px] h-[200px] flex flex-col items-center justify-center rounded-lg bg-teal/5">
                            <QrCode className="w-16 h-16 text-teal/80 mb-2" />
                            <div className="text-xs uppercase tracking-widest text-teal/70 font-bold mt-2 text-center">Demo HealthCompass</div>
                        </div>
                        <div className="text-xs uppercase tracking-[0.2em] text-dimmer mt-4 font-medium">Aponte a câmera</div>
                    </div>
                </Step>
            </div>
        </Slide>
    );
}
