import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useMemo } from 'react';

interface AnimatedIconProps {
    icon: LucideIcon;
    className?: string;
    color?: string;
    size?: number | string;
    delay?: number;
}

export function AnimatedIcon({ icon: Icon, className, color = "currentColor", size = 24, delay = 0 }: AnimatedIconProps) {
    const MotionIcon = useMemo(() => motion.create(Icon), [Icon]);

    return (
        <div className={cn("inline-flex items-center justify-center", className)}>
            <MotionIcon
                size={size}
                color={color}
                strokeWidth={1.5}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                    pathLength: { duration: 1.5, ease: "easeInOut", delay },
                    opacity: { duration: 0.2, delay }
                }}
            />
        </div>
    );
}
