import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface PulseOrbProps {
    color: string;
    children?: ReactNode;
    label?: string;
    size?: number;
    delay?: number;
    className?: string;
}

export function PulseOrb({ color, children, label, size = 100, delay = 0, className }: PulseOrbProps) {
    return (
        <motion.div
            className={cn("relative flex flex-col items-center gap-3", className)}
            initial={{ opacity: 0, scale: 0, filter: 'blur(20px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ type: 'spring', stiffness: 80, damping: 12, delay }}
        >
            {/* Outer glow pulse */}
            <motion.div
                className="absolute rounded-full"
                style={{
                    width: size * 1.6, height: size * 1.6,
                    background: `radial-gradient(circle, ${color}20 0%, transparent 70%)`,
                    top: '50%', left: '50%',
                    transform: 'translate(-50%, -50%)',
                }}
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: delay + 0.5 }}
            />
            {/* Main orb */}
            <motion.div
                className="relative rounded-full flex items-center justify-center backdrop-blur-sm border"
                style={{
                    width: size, height: size,
                    background: `radial-gradient(circle at 30% 30%, ${color}30, ${color}10)`,
                    borderColor: `${color}40`,
                    boxShadow: `0 0 30px ${color}25, inset 0 0 20px ${color}10`,
                }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay }}
            >
                {/* Inner content */}
                <div style={{ color }} className="relative z-10">
                    {children}
                </div>
            </motion.div>
            {/* Label */}
            {label && (
                <motion.div
                    className="text-xs font-medium uppercase tracking-widest text-center"
                    style={{ color }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: delay + 0.6 }}
                >
                    {label}
                </motion.div>
            )}
        </motion.div>
    );
}
