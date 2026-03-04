import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, BodyText, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { Heart, FileSpreadsheet } from 'lucide-react';
import { AnimatedIcon } from '../ui/AnimatedIcon';
import { MorphCard } from '../ui/MorphCard';

export function Slide28CaseD() {
    usePresentation();

    return (
        <Slide id={28} className="justify-center items-center text-center">
            <Step step={0}>
                <Tag color="accent" className="mx-auto">O Grande Benefício</Tag>
                <SlideTitle>O PROFISSIONAL <span className="text-accent">AUMENTADO</span></SlideTitle>
                <AccentBar color="accent" className="mx-auto" />
            </Step>

            <Step step={0} className="mt-8">
                <BodyText className="mx-auto text-xl max-w-3xl mb-12">
                    A IA não substitui o nutricionista. <strong>Ela substitui a planilha</strong>, para que você possa ser mais <em>humano</em>.
                </BodyText>

                <div className="flex flex-col md:flex-row items-center justify-center gap-12 w-full max-w-4xl mx-auto">

                    {/* Before/Machine work */}
                    <div className="flex flex-col items-center flex-1">
                        <MorphCard color="#525252" className="w-full aspect-square flex flex-col items-center justify-center p-8 rounded-full opacity-60 grayscale">
                            <FileSpreadsheet size={48} className="text-dim mb-4" />
                            <div className="font-bold text-fg text-xl mb-2">- 40%</div>
                            <div className="text-sm text-dim text-center">Tempo gasto copiando, colando e calculando calorias manualmente.</div>
                        </MorphCard>
                    </div>

                    <div className="w-px h-24 md:w-24 md:h-px bg-fg/10"></div>

                    {/* After/Human work */}
                    <div className="flex flex-col items-center flex-1">
                        <MorphCard color="#a3e635" className="w-full aspect-square flex flex-col items-center justify-center p-8 rounded-full shadow-[0_0_50px_rgba(163,230,53,0.15)] scale-110 border-lime/30 z-10">
                            <AnimatedIcon icon={Heart} size={48} className="text-lime mb-4" />
                            <div className="font-bold text-lime text-2xl mb-2">+ 100%</div>
                            <div className="text-sm text-fg font-medium text-center">Tempo livre para escuta ativa, conexão empática e tradução cultural da dieta.</div>
                        </MorphCard>
                    </div>

                </div>
            </Step>
        </Slide>
    );
}
