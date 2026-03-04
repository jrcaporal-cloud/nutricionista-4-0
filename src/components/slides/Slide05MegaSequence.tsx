import { Slide } from '../ui/Slide';
import { SlideTitle, AccentBar, Tag, BodyText } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, ScanSearch, ShieldAlert, Zap, BrainCircuit, Fingerprint, Bot, MessageSquare, Calculator, Search, ShieldCheck, Activity, LineChart } from 'lucide-react';
import { cn } from '@/lib/utils';

// Graphics
import { AnimatedXRayPlate } from '../ui/AnimatedXRayPlate';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { MorphCard } from '../ui/MorphCard';
import { AnimatedOrbitalData } from '../ui/AnimatedOrbitalData';
import { PulseOrb } from '../ui/PulseOrb';
import { GlowLine } from '../ui/GlowLine';
import { AnimatedCompass } from '../ui/AnimatedCompass';
import { AnimatedPipeline } from '../ui/AnimatedPipeline';

const phases = [
    {
        id: 0,
        superTitle: "Superpoder 01 / 04",
        tag: "A Clarividência Alimentar",
        title: <>VOCÊ ENXERGA<br />O QUE O PACIENTE NÃO VÊ</>,
        color: "violet",
        bgImage: "/dr_strange_cinematic.png"
    },
    {
        id: 1,
        superTitle: "Superpoder 02 / 04",
        tag: "Presença Contínua",
        title: <>ACABOU O BURACO NEGRO<br />DE 30 DIAS</>,
        color: "red",
        bgImage: "/scarlet_witch_cinematic.png"
    },
    {
        id: 2,
        superTitle: "Superpoder 03 / 04",
        tag: "Onisciência Clínica",
        title: "PROCESSAMENTO BEYOND-HUMAN",
        color: "blue",
        bgImage: "/dr_manhattan_cinematic.png"
    },
    {
        id: 3,
        superTitle: "Superpoder 04 / 04",
        tag: "O Fator Escala",
        title: "UM ALIADO INCANSÁVEL",
        color: "blue",
        bgImage: "/dr_manhattan_cinematic.png"
    },
    {
        id: 4,
        superTitle: "Superpoder Central",
        tag: "O Artefato do Herói",
        title: "HEALTHCOMPASS",
        color: "teal",
        bgImage: null
    },
    {
        id: 5,
        superTitle: "Superpoder Central",
        tag: "A Métrica Invisível",
        title: <>O NORTE <span className="text-white">VERDADEIRO</span></>,
        color: "teal",
        bgImage: null
    },
    {
        id: 6,
        superTitle: "Superpoder Central",
        tag: "Como funciona na prática",
        title: <>O FLUXO DO <span className="text-teal">HEALTHCOMPASS</span></>,
        color: "teal",
        bgImage: null
    }
];

export function Slide05MegaSequence() {
    const { currentStep } = usePresentation(7);
    const activePhase = phases[currentStep] || phases[0];

    return (
        <Slide id={5} className="overflow-hidden p-0 md:p-0">
            {/* Dynamic Background Image */}
            <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
                <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-transparent z-10 transition-opacity duration-1000"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent z-10 transition-opacity duration-1000"></div>
                <AnimatePresence mode="popLayout">
                    {activePhase.bgImage && (
                        <motion.img
                            key={activePhase.bgImage}
                            src={activePhase.bgImage}
                            initial={{ opacity: 0, scale: 1.05 }}
                            animate={{ opacity: 0.4, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.5, ease: 'easeInOut' }}
                            className="absolute right-0 top-0 w-3/4 h-full object-cover object-left mix-blend-screen"
                        />
                    )}
                </AnimatePresence>
            </div>

            <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col h-full pt-16 px-12 md:px-24">

                {/* Progress Tracker Dock */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 w-full max-w-2xl flex gap-2 z-50 px-8">
                    {phases.map((p) => {
                        const isActive = currentStep >= p.id;
                        const isCurrent = currentStep === p.id;
                        return (
                            <motion.div
                                key={p.id}
                                className={cn(
                                    "h-1.5 flex-1 rounded-full transition-all duration-500",
                                    isActive && p.color === 'violet' ? 'bg-violet' :
                                        isActive && p.color === 'red' ? 'bg-red' :
                                            isActive && p.color === 'blue' ? 'bg-blue' :
                                                isActive && p.color === 'teal' ? 'bg-teal' :
                                                    'bg-white/10',
                                    isCurrent ? 'shadow-[0_0_10px_currentColor]' : ''
                                )}
                                style={{
                                    color: isActive ? `var(--tw-colors-${p.color})` : 'transparent'
                                }}
                            />
                        )
                    })}
                </div>

                {/* Persistent Header */}
                <motion.div layout className="flex flex-col items-center text-center mx-auto mb-6">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activePhase.superTitle}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.3 }}
                            className={cn(
                                "text-[0.65rem] tracking-[0.3em] uppercase mb-3",
                                activePhase.color === 'violet' ? 'text-violet/70' :
                                    activePhase.color === 'red' ? 'text-red/70' :
                                        activePhase.color === 'blue' ? 'text-blue/70' :
                                            'text-teal/70'
                            )}
                        >
                            {activePhase.superTitle}
                        </motion.div>
                    </AnimatePresence>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activePhase.tag}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Tag color={activePhase.color as any} className="mb-4">{activePhase.tag}</Tag>
                        </motion.div>
                    </AnimatePresence>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activePhase.id} // Re-render title fully on phase change
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                        >
                            <SlideTitle className={cn(
                                activePhase.color === 'violet' ? 'text-violet' :
                                    activePhase.color === 'red' ? 'text-red' :
                                        activePhase.color === 'blue' ? 'text-blue' :
                                            'text-teal'
                            )}>
                                {activePhase.title}
                            </SlideTitle>
                        </motion.div>
                    </AnimatePresence>

                    <motion.div layout>
                        <AccentBar color={activePhase.color as any} className="mx-auto mt-4 mb-0" />
                    </motion.div>
                </motion.div>


                {/* Content Swap Area */}
                <div className="relative flex-1 w-full h-full flex mt-6">
                    <AnimatePresence mode="wait">
                        {currentStep === 0 && <ContentClarividencia key="0" />}
                        {currentStep === 1 && <ContentPresenca key="1" />}
                        {currentStep === 2 && <ContentOnisciencia key="2" />}
                        {currentStep === 3 && <ContentEscala key="3" />}
                        {currentStep === 4 && <ContentCompassIntro key="4" />}
                        {currentStep === 5 && <ContentCompassZoom key="5" />}
                        {currentStep === 6 && <ContentPipeline key="6" />}
                    </AnimatePresence>
                </div>

            </div>
        </Slide>
    );
}


// --- SUB-COMPONENTS FOR EACH PHASE ---

function ContentClarividencia() {
    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full"
        >
            <div className="flex flex-col gap-10">
                <div className="relative border-l border-violet/20 pl-8 ml-2">
                    <div className="absolute -left-[20px] top-0 p-2 bg-bg rounded-lg border border-violet/30 text-violet">
                        <Eye size={20} />
                    </div>
                    <h3 className="text-xl font-bold text-fg mb-3">O Paradigma Invisível</h3>
                    <p className="text-dim text-base leading-relaxed">
                        Imagine olhar para um paciente e ver, flutuando acima dele, não o que ele <em>diz</em> que comeu, mas o que ele <strong>realmente</strong> ingeriu transposto para suas necessidades celulares.
                    </p>
                </div>

                <div className="relative border-l border-violet/20 pl-8 ml-2">
                    <div className="absolute -left-[20px] top-0 p-2 bg-bg rounded-lg border border-violet/30 text-violet">
                        <ScanSearch size={20} />
                    </div>
                    <h3 className="text-xl font-bold text-fg mb-3">Visão Computacional</h3>
                    <p className="text-dim text-base leading-relaxed">
                        A fotografia nutricional substitui os formulários longos. A Inteligência Artificial detecta a volumetria no prato e traduz macronutrientes e carga glicêmica em 0.5 segundos.
                    </p>
                </div>
            </div>

            <div className="flex items-center justify-center lg:justify-end h-full">
                <div className="relative flex justify-center items-center w-full aspect-square max-h-[450px] max-w-[450px] border border-violet/10 bg-bgCard/40 backdrop-blur-md rounded-[40px] p-8 shadow-[0_30px_60px_rgba(139,92,246,0.15)] mx-auto">
                    {/* Corner Accents */}
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-violet/40 rounded-tl-[40px]"></div>
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-violet/40 rounded-tr-[40px]"></div>
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-violet/40 rounded-bl-[40px]"></div>
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-violet/40 rounded-br-[40px]"></div>

                    <AnimatedXRayPlate className="w-[85%] h-[85%]" />

                    <div className="absolute top-8 right-8 text-[10px] font-mono text-violet font-bold tracking-[0.2em] border border-violet/30 px-3 py-1.5 bg-violet/10 rounded-md backdrop-blur-lg">
                        SCAN_ACTIVE
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

function ContentPresenca() {
    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full"
        >
            <div className="flex flex-col gap-6">
                <p className="text-2xl text-fg font-light leading-relaxed">
                    O modelo tradicional sofre de uma falha grave: <strong className="text-red font-medium">a cegueira temporal</strong>.
                </p>
                <p className="text-lg text-dim leading-relaxed">
                    A dieta não falha na terça-feira à tarde no consultório. Ela falha na sexta-feira à noite, num momento de ansiedade e iFood aberto, quando você está inalcançável.
                </p>
            </div>

            <div className="flex flex-col gap-8 justify-center lg:pl-10">
                <MorphCard color="#ef4444" className="p-8 border-red/20 bg-red/5 backdrop-blur-xl">
                    <div className="flex justify-between items-start mb-4">
                        <div className="text-xs uppercase tracking-widest text-red font-bold">O Abismo Clínico</div>
                        <ShieldAlert className="text-red opacity-50" size={24} />
                    </div>
                    <div className="flex items-baseline gap-2">
                        <AnimatedCounter to={720} duration={2} className="text-6xl font-black text-fg" />
                        <span className="text-xl text-dim">horas</span>
                    </div>
                    <div className="text-sm text-dim mt-2">O tempo passivo que o paciente fica <span className="text-red font-medium">sozinho</span> tomando micro-decisões críticas.</div>
                </MorphCard>

                <MorphCard color="#f43f5e" className="p-8 border-red/30 bg-red/10 shadow-[0_0_40px_rgba(239,68,68,0.15)] ring-1 ring-red/50 relative overflow-hidden backdrop-blur-xl">
                    <div className="absolute top-0 left-0 w-1 h-full bg-red"></div>
                    <div className="flex justify-between items-start mb-4">
                        <div className="text-xs uppercase tracking-widest text-red font-bold">A Solução 4.0</div>
                        <Zap className="text-red" size={24} />
                    </div>
                    <div className="flex items-baseline gap-2">
                        <AnimatedCounter to={24} duration={2} className="text-6xl font-black text-red" />
                        <span className="text-xl text-red/70">/ 7</span>
                    </div>
                    <div className="text-sm text-fg font-medium mt-2 leading-relaxed">Agentes autônomos supervisionam hábitos e ajustam rotinas de emergência no momento exato em que a fraqueza ataca.</div>
                </MorphCard>
            </div>
        </motion.div>
    );
}

function ContentOnisciencia() {
    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="flex flex-col w-full h-full justify-center"
        >
            <h2 className="text-2xl font-light text-fg mb-12 text-center mx-auto max-w-2xl">
                A máquina encontra o que os olhos <strong className="text-blue font-medium">ignoram</strong>.
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center w-full mx-auto">
                <div className="flex justify-end text-right">
                    <div className="relative border-r border-blue/20 pr-8 mr-2">
                        <div className="absolute -right-[20px] top-0 p-2 bg-bg rounded-lg border border-blue/30 text-blue">
                            <BrainCircuit size={20} />
                        </div>
                        <h3 className="text-xl font-bold text-fg mb-3">300 Variáveis <br />em Segundos</h3>
                        <p className="text-dim text-base leading-relaxed">
                            A IA cruza instantaneamente exames dos últimos 3 anos, dados do wearable e genômica. Encontrando pontes invisíveis.
                        </p>
                    </div>
                </div>

                <div className="flex items-center justify-center relative z-10 w-full max-h-[300px]">
                    <div className="relative w-full max-w-[450px] aspect-square flex items-center justify-center mx-auto">
                        <AnimatedOrbitalData className="w-full h-full transform scale-110" />
                    </div>
                </div>

                <div className="flex justify-start text-left">
                    <div className="relative border-l border-blue/20 pl-8 ml-2">
                        <div className="absolute -left-[20px] top-0 p-2 bg-bg rounded-lg border border-blue/30 text-blue">
                            <Fingerprint size={20} />
                        </div>
                        <h3 className="text-xl font-bold text-fg mb-3">Medicina<br />N=1</h3>
                        <p className="text-dim text-base leading-relaxed">
                            Esqueça o 'protocolo padrão'. Trata-se do <strong>protocolo exato</strong> para o metabolismo singular do paciente, ao vivo.
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

function ContentEscala() {
    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="flex flex-col w-full h-full justify-center pt-8"
        >
            <p className="text-xl text-fg font-light mb-12 text-center mx-auto max-w-3xl">
                A conta não fecha: você não pode dar atenção premium a 200 pacientes ao mesmo tempo. <strong>Até agora.</strong>
            </p>

            <div className="flex flex-col lg:flex-row gap-16 w-full items-center justify-center mx-auto">
                <div className="w-full lg:w-1/3 relative z-10 text-left">
                    <MorphCard color="#3b82f6" className="p-8 bg-blue/10 border-blue/20">
                        <div className="text-xl font-bold text-blue mb-4">Escala Generativa</div>
                        <BodyText className="text-dim leading-relaxed">
                            Agentes autônomos treinados com <em>seus</em> protocolos. Eles tiram dúvidas simples, recalculam porções e consolam pacientes em momentos de crise às 3h da manhã de domingo.
                        </BodyText>
                    </MorphCard>
                </div>

                <div className="w-full lg:w-2/3 h-[350px] relative flex items-center justify-center">
                    <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                        <GlowLine path="M 320 175 L 320 35" color="#3b82f6" width={640} height={350} delay={0.5} duration={1} />
                        <GlowLine path="M 320 175 L 455 175" color="#3b82f6" width={640} height={350} delay={0.7} duration={1} />
                        <GlowLine path="M 320 175 L 320 315" color="#3b82f6" width={640} height={350} delay={0.9} duration={1} />
                        <GlowLine path="M 320 175 L 185 175" color="#3b82f6" width={640} height={350} delay={1.1} duration={1} />
                    </svg>

                    <div className="absolute w-16 h-16 bg-blue/10 border border-blue/50 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.3)] z-10">
                        <Bot size={24} className="text-blue" />
                    </div>

                    <div className="absolute top-0 left-1/2 -translate-x-1/2">
                        <PulseOrb color="#3b82f6" size={60} delay={1.5} label="CALCULA">
                            <Calculator size={20} />
                        </PulseOrb>
                    </div>

                    <div className="absolute top-1/2 right-24 -translate-y-1/2">
                        <PulseOrb color="#3b82f6" size={60} delay={1.7} label="AJUSTA">
                            <MessageSquare size={20} />
                        </PulseOrb>
                    </div>

                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
                        <PulseOrb color="#3b82f6" size={60} delay={1.9} label="PESQUISA">
                            <Search size={20} />
                        </PulseOrb>
                    </div>

                    <div className="absolute top-1/2 left-24 -translate-y-1/2">
                        <PulseOrb color="#3b82f6" size={60} delay={2.1} label="ACOLHE">
                            <Bot size={20} />
                        </PulseOrb>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

function ContentCompassIntro() {
    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-16 w-full items-center pt-8"
        >
            <div>
                <BodyText>
                    Todo super-herói tem um poder. Os melhores também têm um <strong className="text-fg font-normal">artefato que amplifica esse poder</strong>. O Cerebro amplifica a clarividência do Professor X. O Mjolnir amplifica a força do Thor.
                </BodyText>

                <BodyText className="mt-6 text-teal font-medium">
                    O HealthCompass é o artefato que amplifica os superpoderes do Nutricionista 4.0.
                </BodyText>

                <ul className="mt-10 space-y-5 text-dim font-light">
                    <li className="flex gap-4"><span className="text-teal font-bold">→</span><span>Coleta semanal estruturada: humor, sono, adesão, sintomas</span></li>
                    <li className="flex gap-4"><span className="text-teal font-bold">→</span><span>IA que identifica padrões e gera feedbacks personalizados</span></li>
                    <li className="flex gap-4"><span className="text-teal font-bold">→</span><span>Agente inteligente no WhatsApp — onde o paciente já está</span></li>
                    <li className="flex gap-4"><span className="text-teal font-bold">→</span><span>Presença contínua sem trabalho contínuo</span></li>
                </ul>
            </div>

            <div className="flex justify-center items-center h-full relative">
                <div className="absolute inset-0 bg-teal/20 blur-[100px] rounded-full pointer-events-none"></div>
                <div className="w-full max-w-[400px]">
                    <AnimatedCompass />
                </div>
            </div>
        </motion.div>
    );
}

function ContentCompassZoom() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center w-full pt-8"
        >
            <div className="col-span-1 lg:col-span-5 flex justify-center items-center h-full relative">
                <motion.div
                    className="w-full max-w-[500px] relative origin-center"
                    style={{ scale: 1.2, transform: "translateX(-20px)" }}
                >
                    <div className="absolute inset-0 bg-teal/10 blur-[120px] rounded-full pointer-events-none"></div>
                    <AnimatedCompass pointToNewVariable={true} />
                </motion.div>
            </div>

            <div className="col-span-1 lg:col-span-7 flex flex-col gap-6 relative z-10">
                <BodyText className="text-xl mb-4 leading-relaxed">
                    O HealthCompass não substitui a balança, ele responde ao que a balança não consegue explicar.
                    Ele mede o <strong className="text-teal font-medium">terreno metabólico</strong> do paciente.
                </BodyText>

                <div className="grid grid-cols-1 gap-6 mt-4">
                    <MorphCard color="#2dd4bf" className="p-6 bg-teal/5 border-teal/20 flex gap-4 items-start">
                        <Activity className="text-teal shrink-0 mt-1" size={24} />
                        <div>
                            <h3 className="font-bold text-fg mb-1">Prevenção do Ponto de Ruptura</h3>
                            <p className="text-sm text-dim">
                                Antes de um paciente furar a dieta severamente, marcadores invisíveis de estresse (HRV) e oscilações no humor afundam. O compasso detecta a tempestade antes dela chegar na balança.
                            </p>
                        </div>
                    </MorphCard>

                    <MorphCard color="#2dd4bf" className="p-6 bg-teal/5 border-teal/20 flex gap-4 items-start">
                        <LineChart className="text-teal shrink-0 mt-1" size={24} />
                        <div>
                            <h3 className="font-bold text-fg mb-1">Aderência vs. Força de Vontade</h3>
                            <p className="text-sm text-dim">
                                Você para de depender da disciplina finita do paciente. A IA calibra o plano baseada na capacidade real de execução dele naquela semana específica.
                            </p>
                        </div>
                    </MorphCard>

                    <MorphCard color="#2dd4bf" className="p-6 bg-teal/5 border-teal/20 flex gap-4 items-start">
                        <ShieldCheck className="text-teal shrink-0 mt-1" size={24} />
                        <div>
                            <h3 className="font-bold text-fg mb-1">Decisões Baseadas em Dados (N=1)</h3>
                            <p className="text-sm text-dim">
                                Remove o "achismo" da consulta. Quando a paciente relata "fome", o compasso cruza com o ciclo circadiano e diz exatamente qual via bioquímica precisa de suporte.
                            </p>
                        </div>
                    </MorphCard>
                </div>
            </div>
        </motion.div>
    );
}

function ContentPipeline() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="flex flex-col items-center w-full pt-12"
        >
            <div className="w-full flex justify-center mb-16">
                <AnimatedPipeline />
            </div>

            <div className="bg-teal/5 border border-teal/20 p-8 text-[1rem] leading-relaxed text-dim rounded-xl max-w-4xl mx-auto backdrop-blur-sm text-center">
                Você deixa de ser o profissional que o paciente vê uma vez por mês e passa a ser uma <strong className="text-teal font-normal text-xl">presença contínua e inteligente</strong> na vida dele.<br />
                <span className="text-dimmer text-sm block mt-4 italic">
                    "Isso não é perder o controle para a tecnologia — é ganhar alcance sem perder profundidade."
                </span>
            </div>
        </motion.div>
    );
}
