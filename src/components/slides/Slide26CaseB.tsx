import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, BodyText, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { Plane, Utensils, MessageCircle } from 'lucide-react';
import { AnimatedIcon } from '../ui/AnimatedIcon';
import { MorphCard } from '../ui/MorphCard';

export function Slide26CaseB() {
    usePresentation();

    return (
        <Slide id={26}>
            <Step step={0}>
                <Tag color="accent">Prática 2: Hiper-Adaptabilidade</Tag>
                <SlideTitle>PLANO ALIMENTAR <span className="text-accent">LÍQUIDO</span></SlideTitle>
                <AccentBar color="accent" />
            </Step>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full max-w-6xl">
                <Step step={0} className="order-2 lg:order-1">
                    <div className="bg-[#0f172a] rounded-3xl border border-slate-700 p-6 flex flex-col gap-4 shadow-2xl relative overflow-hidden">
                        {/* App header mock */}
                        <div className="absolute top-0 left-0 right-0 h-10 bg-slate-800/50 flex items-center px-4 border-b border-slate-700">
                            <div className="text-xs text-slate-400 font-medium">Assistente do Nutri</div>
                        </div>

                        <div className="mt-8 flex flex-col gap-4">
                            <MorphCard color="#64748b" className="bg-slate-800 border-slate-700 self-start p-4 w-4/5 rounded-tr-xl rounded-b-xl rounded-tl-sm">
                                <div className="text-dim text-xs mb-1 flex items-center gap-2"><Plane size={12} /> Paciente • 18:45</div>
                                <div className="text-fg text-sm">"Nutri, meu voo atrasou no aeroporto de Guarulhos. O que eu como no Terminal 2 pra não quebrar a dieta?"</div>
                            </MorphCard>

                            <MorphCard color="#c8ff00" className="bg-accent/10 border-accent/20 self-end p-4 w-4/5 rounded-tl-xl rounded-b-xl rounded-tr-sm">
                                <div className="text-accent text-xs mb-1 flex items-center gap-2 justify-end">IA Assistente • 18:46 <MessageCircle size={12} /></div>
                                <div className="text-fg text-sm">"Consultei os restaurantes perto do portão 20. Vá ao Frutaria SP e peça a <strong>Salada Funcional com Frango Grelhado</strong>. Já abati as calorias dessa refeição no seu app e estamos dentro da meta!"</div>
                            </MorphCard>
                        </div>
                    </div>
                </Step>

                <Step step={0} className="order-1 lg:order-2">
                    <BodyText className="text-xl mb-8 leading-relaxed">
                        O cardápio não é mais um PDF estático que falha perante os imprevistos da vida real.
                    </BodyText>

                    <div className="flex gap-4 items-start mb-6">
                        <div className="text-accent mt-1 bg-accent/10 p-2 rounded-lg">
                            <AnimatedIcon icon={Utensils} size={24} />
                        </div>
                        <div>
                            <div className="font-bold text-fg text-lg">Adaptação em Tempo Real</div>
                            <div className="text-dim">A dieta acompanha a rotina caótica do paciente, garantindo aderência. Menos desculpas, mais resultados.</div>
                        </div>
                    </div>
                </Step>
            </div>
        </Slide>
    );
}
