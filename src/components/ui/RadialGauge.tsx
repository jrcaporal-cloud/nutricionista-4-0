import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';

interface RadialGaugeProps {
    value: number;        // 0–100
    label: string;
    color: string;        // hex color
    size?: number;
    strokeWidth?: number;
    className?: string;
    delay?: number;
}

export function RadialGauge({ value, label, color, size = 120, strokeWidth = 6, className, delay = 0 }: RadialGaugeProps) {
    const ref = useRef<SVGSVGElement>(null);
    const isInView = useInView(ref, { once: true });
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (value / 100) * circumference;

    return (
        <div className={cn("flex flex-col items-center gap-3", className)}>
            <svg ref={ref} width={size} height={size} className="transform -rotate-90">
                {/* Background ring */}
                <circle
                    cx={size / 2} cy={size / 2} r={radius}
                    fill="none" stroke="currentColor" strokeWidth={strokeWidth}
                    className="text-white/5"
                />
                {/* Animated progress ring */}
                <motion.circle
                    cx={size / 2} cy={size / 2} r={radius}
                    fill="none" stroke={color} strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={isInView ? { strokeDashoffset: offset } : {}}
                    transition={{ duration: 1.5, delay, ease: [0.16, 1, 0.3, 1] }}
                    style={{ filter: `drop-shadow(0 0 8px ${color}60)` }}
                />
                {/* Glow trail dot at the tip */}
                <motion.circle
                    cx={size / 2 + radius}
                    cy={size / 2}
                    r={strokeWidth / 2 + 2}
                    fill={color}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: [0, 1, 0.6] } : {}}
                    transition={{ duration: 1.5, delay, ease: 'easeOut' }}
                    style={{ filter: `blur(3px)` }}
                />
            </svg>
            {/* Value */}
            <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: delay + 0.5 }}
            >
                <div className="text-2xl font-bold tabular-nums" style={{ color }}>{value}%</div>
                <div className="text-xs text-dim uppercase tracking-widest mt-1">{label}</div>
            </motion.div>
        </div>
    );
}
