import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ReactNode, useRef, useState } from 'react';

interface MorphCardProps {
    children: ReactNode;
    color: string;       // hex
    delay?: number;
    className?: string;
    glowIntensity?: number;
    floatAmplitude?: number;
}

export function MorphCard({
    children, color, delay = 0, className,
    glowIntensity = 0.15, floatAmplitude = 6
}: MorphCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ x: y * -15, y: x * 15 });
    };

    const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

    return (
        <motion.div
            ref={cardRef}
            className={cn(
                "relative rounded-2xl border backdrop-blur-xl overflow-hidden cursor-default transform-gpu",
                className
            )}
            style={{
                background: `linear-gradient(135deg, ${color}08 0%, ${color}03 100%)`,
                borderColor: `${color}25`,
                boxShadow: `0 20px 60px ${color}${Math.round(glowIntensity * 255).toString(16).padStart(2, '0')}`,
                perspective: '1000px',
            }}
            initial={{ opacity: 0, y: 40, rotateX: 15, filter: 'blur(15px)' }}
            animate={{
                opacity: 1,
                y: [0, -floatAmplitude, 0],
                rotateX: tilt.x,
                rotateY: tilt.y,
                filter: 'blur(0px)',
            }}
            transition={{
                opacity: { duration: 0.8, delay },
                filter: { duration: 0.8, delay },
                y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: delay + 0.5 },
                rotateX: { type: 'spring', stiffness: 300, damping: 20 },
                rotateY: { type: 'spring', stiffness: 300, damping: 20 },
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* Gradient shine overlay */}
            <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: `linear-gradient(135deg, ${color}10 0%, transparent 50%, ${color}05 100%)`,
                }}
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Content */}
            <div className="relative z-10 p-8">{children}</div>
        </motion.div>
    );
}
