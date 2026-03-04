import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export function MegaTitle({ children, className, layoutId }: { children: ReactNode, className?: string, layoutId?: string }) {
    return (
        <motion.h1 layoutId={layoutId} className={cn(
            "text-[clamp(4rem,10vw,8.5rem)] font-bold leading-[0.88] tracking-[-0.03em] font-serif uppercase",
            className
        )}>
            {children}
        </motion.h1>
    );
}

export function SlideTitle({ children, className, layoutId }: { children: ReactNode, className?: string, layoutId?: string }) {
    return (
        <motion.h2 layoutId={layoutId} className={cn(
            "text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[0.95] tracking-[-0.025em] uppercase",
            className
        )}>
            {children}
        </motion.h2>
    );
}

export function BodyText({ children, className, layoutId }: { children: ReactNode, className?: string, layoutId?: string }) {
    return (
        <motion.p layoutId={layoutId} className={cn(
            "text-[clamp(0.9rem,1.4vw,1.05rem)] font-light leading-[1.75] text-dim max-w-[58ch]",
            className
        )}>
            {children}
        </motion.p>
    );
}

interface AccentBarProps {
    color?: 'accent' | 'violet' | 'blue' | 'red' | 'teal';
    className?: string;
    layoutId?: string;
}

export function AccentBar({ color = 'accent', className, layoutId }: AccentBarProps) {
    const colorMap = {
        accent: "bg-accent shadow-[0_0_8px_theme('colors.accent')]",
        violet: "bg-violet shadow-[0_0_8px_theme('colors.violet')]",
        blue: "bg-blue shadow-[0_0_8px_theme('colors.blue')]",
        red: "bg-red shadow-[0_0_8px_theme('colors.red')]",
        teal: "bg-teal shadow-[0_0_8px_theme('colors.teal')]",
    };

    return (
        <motion.div layoutId={layoutId} className={cn("w-12 h-[2px] my-5", colorMap[color], className)} />
    );
}

// Small floating Tag above titles
export function Tag({ children, color = 'accent', className, layoutId }: { children: ReactNode, color?: string, className?: string, layoutId?: string }) {
    const colorMap: Record<string, string> = {
        accent: "border-accent/25 text-accent",
        violet: "border-violet/25 text-violet",
        blue: "border-blue/25 text-blue",
        red: "border-red/25 text-red",
        teal: "border-teal/25 text-teal",
    };

    const dotColorMap: Record<string, string> = {
        accent: "bg-accent shadow-[0_0_6px_theme('colors.accent')]",
        violet: "bg-violet shadow-[0_0_6px_theme('colors.violet')]",
        blue: "bg-blue shadow-[0_0_6px_theme('colors.blue')]",
        red: "bg-red shadow-[0_0_6px_theme('colors.red')]",
        teal: "bg-teal shadow-[0_0_6px_theme('colors.teal')]",
    };

    return (
        <motion.div layoutId={layoutId} className={cn("inline-flex items-center gap-2 border px-3 py-[0.38rem] mb-6", colorMap[color], className)}>
            <motion.div
                className={cn("w-1.5 h-1.5 rounded-full shrink-0", dotColorMap[color])}
                animate={{ opacity: [1, 0.15, 1] }}
                transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="text-[0.68rem] font-medium tracking-[0.2em] uppercase">
                {children}
            </span>
        </motion.div>
    );
}

// Floating Background Number Deco
export function DecoNumber({ num, color = 'accent', layoutId }: { num: string | number, color?: string, layoutId?: string }) {
    // text-stroke requires custom CSS or arbitrary tailwind
    const strokeMap: Record<string, string> = {
        accent: "text-transparent [-webkit-text-stroke:1px_rgba(200,255,0,0.06)]",
        violet: "text-transparent [-webkit-text-stroke:1px_rgba(139,92,246,0.07)]",
        blue: "text-transparent [-webkit-text-stroke:1px_rgba(96,165,250,0.07)]",
        teal: "text-transparent [-webkit-text-stroke:1px_rgba(52,211,153,0.07)]",
        red: "text-transparent [-webkit-text-stroke:1px_rgba(248,113,113,0.07)]",
    };

    return (
        <motion.div layoutId={layoutId} className={cn(
            "absolute right-12 top-1/2 -translate-y-1/2 text-[clamp(16rem,28vw,26rem)] font-bold leading-none tracking-[-0.05em] pointer-events-none select-none font-serif",
            strokeMap[color]
        )}>
            {num}
        </motion.div>
    );
}
