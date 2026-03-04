import { Slide } from '../ui/Slide';
import { Step } from '../ui/Step';
import { SlideTitle, BodyText, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';

export function Slide02bEmagrecimento() {
    usePresentation();

    return (
        <Slide id={2} className="justify-center">
            <Step step={0}>
                <Tag color="teal">Exemplo Prático</Tag>
                <SlideTitle>O PLATÔ DO <span className="text-teal">EMAGRECIMENTO</span></SlideTitle>
                <AccentBar color="teal" />
            </Step>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
                <Step step={0}>
                    <div className="bg-bgCard border border-fg/5 border-l-2 border-l-dim p-8 rounded-lg h-full">
                        <div className="text-xs tracking-[0.22em] uppercase text-red font-medium mb-6">A Conduta Cega</div>
                        <BodyText>
                            Paciente parou de perder peso no 3º mês de acompanhamento. Sem o mapa completo, a suposição padrão é adaptação metabólica ou falta de adesão na dieta.
                        </BodyText>
                        <div className="mt-8 p-4 bg-red/5 border border-red/20 text-red text-sm font-medium rounded">
                            Ação tradicional: Cortar mais 200 kcal.
                        </div>
                        <div className="text-dim text-xs mt-3 italic">
                            (O que pode piorar o cenário e gerar rebote)
                        </div>
                    </div>
                </Step>

                <Step step={0}>
                    <div className="bg-teal/5 border border-fg/5 border-l-2 border-l-teal p-8 rounded-lg relative overflow-hidden backdrop-blur-sm shadow-[0_0_30px_rgba(52,211,153,0.05)] h-full">
                        <div className="text-xs tracking-[0.22em] uppercase text-teal font-medium mb-6">A Conduta com IA e Dados</div>
                        <BodyText className="text-dim mb-4">
                            A IA cruza o diário alimentar dos últimos 30 dias com o padrão de sono (smartwatch). Descobre-se que o "platô" coincide com o fechamento do trimestre da empresa dela de alto nível de estresse.
                        </BodyText>
                        <ul className="space-y-3 text-sm text-fg font-light mb-6">
                            <li className="flex gap-2"><span className="text-teal font-bold">→</span> Cortisol basal alterado</li>
                            <li className="flex gap-2"><span className="text-teal font-bold">→</span> Sono profundo caiu 30%</li>
                            <li className="flex gap-2"><span className="text-teal font-bold">→</span> NEAT (gasto não-exercício) despencou pela exaustão</li>
                        </ul>
                        <div className="p-4 bg-teal/10 border border-teal/30 text-teal text-sm font-medium rounded">
                            Ação 4.0: Manter calorias, modular rotina de sono e adicionar fitoterápico adaptógeno.
                        </div>
                    </div>
                </Step>
            </div>
        </Slide>
    );
}
