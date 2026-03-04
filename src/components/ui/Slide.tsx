import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SlideProps {
    id: number;
    className?: string;
    children: ReactNode;
}



export function Slide({ className, children }: SlideProps) {
    // App.tsx handles conditional rendering, no need to perform ID checks here

    return (
        <motion.div
            className={cn("absolute inset-0 flex flex-col w-full h-full p-12 md:p-24", className)}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
            transition={{
                type: "spring",
                stiffness: 80,
                damping: 20,
                mass: 1
            }}
        >
            {/* 
        This div is the actual content container.
        We add z-10 so it sits above the animated background.
      */}
            <div className="relative z-10 w-full max-w-7xl mx-auto">
                {children}
            </div>
        </motion.div>
    );
}
