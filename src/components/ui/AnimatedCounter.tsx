import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AnimatedCounterProps {
    from?: number;
    to: number;
    duration?: number;
    decimals?: number;
    suffix?: string;
    prefix?: string;
    className?: string;
    color?: string;
}

export function AnimatedCounter({
    from = 0, to, duration = 2, decimals = 0,
    suffix = '', prefix = '', className, color
}: AnimatedCounterProps) {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true });
    const [value, setValue] = useState(from);

    useEffect(() => {
        if (!isInView) return;
        const startTime = performance.now();
        const diff = to - from;

        function update(now: number) {
            const elapsed = (now - startTime) / 1000;
            const progress = Math.min(elapsed / duration, 1);
            // Cubic ease-out for dramatic deceleration
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(from + diff * eased);
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    }, [isInView, from, to, duration]);

    return (
        <motion.span
            ref={ref}
            className={cn("tabular-nums font-bold", className)}
            style={{ color }}
            initial={{ opacity: 0, scale: 0.5, filter: 'blur(10px)' }}
            animate={isInView ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
        >
            {prefix}{value.toFixed(decimals)}{suffix}
        </motion.span>
    );
}
