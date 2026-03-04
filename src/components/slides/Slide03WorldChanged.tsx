import { Slide } from '../ui/Slide';
import { SlideTitle, AccentBar, Tag } from '../ui/Elements';
import { usePresentation } from '@/hooks/usePresentation';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Smartphone, Activity, Cpu } from 'lucide-react';
import { cn } from '@/lib/utils';

const eras = [
    {
        id: 1,
        year: '1990 - 2010',
        title: 'Dieta Calculada na Mão',
        desc: 'O papel impresso imperava. Dependência total de relatos verbais subjetivos do paciente ("eu acho que comi certinho"). O feedback era cego, baseado apenas no peso da balança no retorno mensal.',
        icon: FileText,
        baseHeight: '25%',
        baseColor: 'from-gray-800 to-gray-600',
        baseBorder: 'border-gray-500',
        baseText: 'text-white'
    },
    {
        id: 2,
        year: '2010 +',
        title: 'Apps de Contagem',
        desc: 'A era do MyFitnessPal. O paciente assume o doloroso fardo de registrar cada alimento manualmente, virando um leitor de código de barras exausto. A dieta frequentemente falha pela alta fadiga de decisão.',
        icon: Smartphone,
        baseHeight: '40%',
        baseColor: 'from-gray-800 to-gray-600',
        baseBorder: 'border-gray-500',
        baseText: 'text-white'
    },
    {
        id: 3,
        year: '2020 +',
        title: 'Wearables & IoT',
        desc: 'Relógios, smart rings e sensores contínuos invadem o mercado. Glicemia, sono e VFC são monitorados ao vivo. Ocorre uma gigantesca — e incontrolável — explosão de dados biológicos do paciente.',
        icon: Activity,
        baseHeight: '65%',
        baseColor: 'from-gray-800 to-gray-600',
        baseBorder: 'border-gray-500',
        baseText: 'text-white'
    },
    {
        id: 4,
        year: 'O AGORA',
        title: 'IA Generativa',
        desc: 'A superinteligência domina o caos do Big Data. O Nutricionista 4.0 processa o ecossistema metabólico e entrega insights mastigados, poupando centenas de horas de análise manual.',
        icon: Cpu,
        baseHeight: '100%',
        baseColor: 'from-[#c8ff00]/20 to-[#c8ff00]/60',
        baseBorder: 'border-[#c8ff00]',
        baseText: 'text-[#c8ff00]'
    }
];

export function Slide03WorldChanged() {
    const { currentStep } = usePresentation(4);

    return (
        <Slide id={3} className="justify-center items-center py-12">
            <div className="fixed inset-0 pointer-events-none bg-bg" style={{ zIndex: 0 }}></div>

            <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col h-full justify-center">

                {/* Header Section (Scales down naturally in DOM flow) */}
                <motion.div
                    className="w-full flex flex-col px-4 origin-top overflow-hidden"
                    initial={false}
                    animate={{
                        opacity: currentStep === 0 ? 1 : 0,
                        height: currentStep === 0 ? 'auto' : 0,
                        marginBottom: currentStep === 0 ? '2rem' : 0,
                        pointerEvents: currentStep === 0 ? 'auto' : 'none'
                    }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                    <Tag color="accent" className="mb-4 font-bold tracking-widest text-[#c8ff00] border-transparent bg-transparent pl-0 uppercase">A Evolução da Saúde</Tag>
                    <SlideTitle className="text-white text-5xl md:text-6xl font-black mb-4 tracking-tight">
                        O MUNDO <span className="text-[#c8ff00]">MUDOU</span>
                    </SlideTitle>
                    <AccentBar color="accent" />
                    <p className="text-gray-100 text-lg md:text-xl font-medium max-w-4xl mt-6 leading-relaxed">
                        A Nutrição deixou de ser apenas a entrega de um papel.<br />
                        Hoje, é o <strong className="text-white font-black bg-white/10 px-2 py-1 rounded">gerenciamento de um ecossistema biológico em tempo real</strong>.
                    </p>
                </motion.div>

                {/* Infographic Chart Area */}
                <motion.div
                    className="relative w-full border-b-4 border-gray-600 flex z-10 px-4"
                    initial={false}
                    animate={{
                        height: currentStep === 0 ? '30vh' : '45vh',
                        marginTop: currentStep === 0 ? '0' : '2rem'
                    }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    {/* Y-Axis Label */}
                    <div className="absolute left-0 -bottom-2 top-0 flex flex-col justify-between text-gray-500 font-mono text-[10px] py-4 tracking-widest uppercase">
                        <span>Alto Volume de Dados</span>
                        <div className="h-full w-[1px] bg-gray-700 mx-auto my-2"></div>
                        <span>Baixo</span>
                    </div>

                    <div className="w-full h-full flex flex-row items-end gap-2 pl-12">
                        {eras.map((era) => {
                            const Icon = era.icon;
                            const isActive = currentStep === era.id;
                            const isMuted = currentStep > 0 && currentStep !== era.id;

                            return (
                                <div key={era.id} className="relative z-10 flex flex-col items-center flex-1 h-full justify-end">
                                    <motion.div
                                        className={cn(
                                            "w-full max-w-[140px] rounded-t-xl flex flex-col items-center justify-start pt-6 border-x-2 border-t-2 relative overflow-hidden transition-colors duration-500",
                                            isActive || currentStep === 0 ? `bg-gradient-to-t ${era.baseColor} ${era.baseBorder}` : "bg-gradient-to-t from-gray-900 to-gray-800 border-gray-800"
                                        )}
                                        initial={false}
                                        animate={{
                                            height: isActive ? '100%' : (isMuted ? '15%' : era.baseHeight),
                                            opacity: isMuted ? 0.3 : 1,
                                            boxShadow: isActive && era.id === 4 ? "0 0 80px rgba(200,255,0,0.6)" : "none"
                                        }}
                                        transition={{ duration: 0.8, type: "spring", bounce: 0.15 }}
                                    >
                                        <Icon size={isActive ? 50 : 35} className={cn(
                                            "relative z-10 transition-all duration-500",
                                            isActive ? "text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]" : (isMuted ? "text-gray-500" : era.baseText)
                                        )} />

                                        <AnimatePresence>
                                            {(currentStep === 0 || isActive) && (
                                                <motion.div
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    exit={{ opacity: 0 }}
                                                    className="mt-auto mb-4 font-mono font-bold tracking-widest text-center"
                                                >
                                                    <div className={cn("text-xs sm:text-sm", isActive ? "text-white" : era.baseText)}>
                                                        {era.year}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Detailed Text Area */}
                <div className="w-full relative mt-8 flex flex-col items-center flex-grow min-h-[200px] overflow-hidden">

                    <AnimatePresence>
                        {currentStep === 0 && (
                            <motion.div
                                className="w-full flex flex-row gap-2 absolute top-0 left-0"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                            >
                                {eras.map(era => (
                                    <div key={`overview-${era.id}`} className="flex-1 text-center px-2">
                                        <h3 className={cn("text-[0.9rem] md:text-lg font-bold mb-2 leading-tight", era.baseText)}>{era.title}</h3>
                                        <p className="text-[10px] md:text-xs text-gray-400 leading-snug">
                                            {era.desc}
                                        </p>
                                    </div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <AnimatePresence mode="wait">
                        {currentStep > 0 && (
                            <motion.div
                                key={`detail-${currentStep}`}
                                className="w-full max-w-4xl text-center flex flex-col items-center pt-8"
                                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -30, scale: 0.95 }}
                                transition={{ duration: 0.5, ease: "easeOut" }}
                            >
                                {(() => {
                                    const activeEra = eras.find(e => e.id === currentStep);
                                    if (!activeEra) return null;
                                    return (
                                        <>
                                            <div className={cn("text-sm md:text-base font-mono tracking-widest mb-3 uppercase font-bold", activeEra.baseText)}>
                                                Fase {activeEra.id} // {activeEra.year}
                                            </div>
                                            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
                                                {activeEra.title}
                                            </h2>
                                            <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
                                                {activeEra.desc}
                                            </p>

                                            {activeEra.id === 4 && (
                                                <motion.div
                                                    className="mt-6 px-6 py-2 bg-[#c8ff00] text-black font-bold uppercase tracking-widest rounded-full text-sm"
                                                    initial={{ scale: 0.8, opacity: 0 }}
                                                    animate={{ scale: 1, opacity: 1 }}
                                                    transition={{ delay: 0.3 }}
                                                >
                                                    O Setup do Nutricionista 4.0
                                                </motion.div>
                                            )}
                                        </>
                                    );
                                })()}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </Slide>
    );
}
