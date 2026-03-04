import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AccordionItem {
    id: string;
    title: string;
    content: React.ReactNode;
    icon?: React.ReactNode;
    colorHex?: string;
}

interface AnimatedAccordionProps {
    items: AccordionItem[];
    className?: string;
}

export function AnimatedAccordion({ items, className }: AnimatedAccordionProps) {
    const [expandedId, setExpandedId] = useState<string | null>(items[0]?.id || null);

    return (
        <div className={cn("flex flex-col gap-4 w-full", className)}>
            {items.map((item) => {
                const isExpanded = expandedId === item.id;

                return (
                    <motion.div
                        key={item.id}
                        layout
                        className={cn(
                            "rounded-2xl border transition-colors duration-500 overflow-hidden backdrop-blur-md",
                            isExpanded ? "bg-bgCard/90 border-white/20 shadow-[0_20px_40px_rgba(0,0,0,0.5)]" : "bg-bgCard/40 border-white/5 hover:border-white/10"
                        )}
                        style={item.colorHex && isExpanded ? { borderColor: `${item.colorHex}40`, boxShadow: `0 10px 40px ${item.colorHex}15` } : {}}
                    >
                        <button
                            onClick={() => setExpandedId(isExpanded ? null : item.id)}
                            className="w-full text-left px-6 py-5 flex items-center justify-between outline-none"
                        >
                            <div className="flex items-center gap-4">
                                {item.icon && (
                                    <div
                                        className={cn("p-2 rounded-lg transition-colors", isExpanded ? "bg-white/10" : "bg-white/5")}
                                        style={item.colorHex && isExpanded ? { backgroundColor: `${item.colorHex}20`, color: item.colorHex } : {}}
                                    >
                                        {item.icon}
                                    </div>
                                )}
                                <span className={cn(
                                    "font-medium text-lg transition-colors",
                                    isExpanded ? "text-fg" : "text-dim"
                                )}>
                                    {item.title}
                                </span>
                            </div>

                            <motion.div
                                animate={{ rotate: isExpanded ? 180 : 0 }}
                                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                                className={cn("p-1 rounded-full", isExpanded ? "bg-white/10" : "bg-transparent")}
                                style={item.colorHex && isExpanded ? { color: item.colorHex } : {}}
                            >
                                <ChevronDown size={20} className={isExpanded ? "opacity-100" : "opacity-50"} />
                            </motion.div>
                        </button>

                        <AnimatePresence initial={false}>
                            {isExpanded && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ type: "spring", stiffness: 100, damping: 20, mass: 0.8 }}
                                >
                                    <div className="px-6 pb-6 pt-2 text-dim leading-relaxed font-light">
                                        {item.content}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                );
            })}
        </div>
    );
}
