import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useState } from 'react';

export function AnimatedDonutChart({ startVal = 9.2, endVal = 5.4, label = "HbA1c" }) {
    const [hasAnimated, setHasAnimated] = useState(false);
    const count = useMotionValue(startVal);
    const rounded = useTransform(count, (latest) => latest.toFixed(1) + "%");

    // Calculate percentage of circle to fill (assuming scale is roughly up to 12% for severe diabetes)
    const maxScale = 12.0;
    const startPercent = (startVal / maxScale) * 100;
    const endPercent = (endVal / maxScale) * 100;

    // SVG circle calculation
    const radius = 100;
    const circumference = 2 * Math.PI * radius;

    const startOffset = circumference - (startPercent / 100) * circumference;
    const endOffset = circumference - (endPercent / 100) * circumference;

    useEffect(() => {
        const controls = animate(count, endVal, {
            duration: 3,
            ease: "easeOut",
            delay: 0.5,
            onComplete: () => setHasAnimated(true)
        });
        return controls.stop;
    }, [count, endVal]);

    return (
        <div className="relative w-64 h-64 flex flex-col items-center justify-center">
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 240 240">
                {/* Background track */}
                <circle
                    cx="120" cy="120" r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="16"
                />
                {/* Animated fill track */}
                <motion.circle
                    cx="120" cy="120" r={radius}
                    fill="none"
                    stroke={hasAnimated ? "rgba(200, 255, 0, 0.8)" : "rgba(248, 113, 113, 0.8)"}
                    strokeWidth="16"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: startOffset }}
                    animate={{ strokeDashoffset: endOffset }}
                    transition={{ duration: 3, ease: "easeOut", delay: 0.5 }}
                    style={{ transition: "stroke 0.5s ease" }}
                />
            </svg>
            <div className="relative flex flex-col items-center justify-center">
                <motion.div className="text-5xl font-bold font-serif tracking-tight"
                    style={{ color: hasAnimated ? "rgba(200, 255, 0, 1)" : "rgba(248, 113, 113, 1)", transition: "color 0.5s ease" }}
                >
                    {rounded}
                </motion.div>
                <div className="text-dim text-sm mt-1 uppercase tracking-widest">{label}</div>
            </div>
        </div>
    );
}
