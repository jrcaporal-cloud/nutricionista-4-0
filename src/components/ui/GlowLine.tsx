import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface GlowLineProps {
    path: string;
    color: string;
    width?: number;
    height?: number;
    strokeWidth?: number;
    duration?: number;
    delay?: number;
    className?: string;
    showParticles?: boolean;
}

export function GlowLine({
    path, color, width = 200, height = 50,
    strokeWidth = 2, duration = 1.5, delay = 0,
    className, showParticles = false
}: GlowLineProps) {
    const ref = useRef<SVGSVGElement>(null);
    const isInView = useInView(ref, { once: true });

    return (
        <svg
            ref={ref}
            width={width} height={height}
            viewBox={`0 0 ${width} ${height}`}
            fill="none"
            className={className}
        >
            {/* Faint background path */}
            <path d={path} stroke={`${color}15`} strokeWidth={strokeWidth} />

            {/* Animated glowing path */}
            <motion.path
                d={path}
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
                transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
                style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}
            />

            {/* Travelling particle dot */}
            {showParticles && isInView && (
                <motion.circle
                    r={3} fill={color}
                    style={{ filter: `drop-shadow(0 0 4px ${color})` }}
                    initial={{ offsetDistance: '0%' }}
                    animate={{ offsetDistance: '100%' }}
                    transition={{ duration: duration * 2, delay: delay + duration, repeat: Infinity, ease: 'linear' }}
                >
                    <animateMotion dur={`${duration * 2}s`} repeatCount="indefinite" begin={`${delay + duration}s`}>
                        <mpath href="" />
                    </animateMotion>
                </motion.circle>
            )}

            {/* Simple dot flow using offset circles on the path */}
            {showParticles && (
                <>
                    {[0, 0.33, 0.66].map((offsetFraction, i) => (
                        <motion.circle
                            key={i}
                            r={2.5}
                            fill={color}
                            opacity={0}
                            style={{ filter: `drop-shadow(0 0 4px ${color})` }}
                            animate={isInView ? {
                                opacity: [0, 0.8, 0],
                            } : {}}
                            transition={{
                                duration: 2,
                                delay: delay + duration + offsetFraction * 2,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                        />
                    ))}
                </>
            )}
        </svg>
    );
}
