import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { usePresentationStore } from '@/store/presentationStore';
import { motion, AnimatePresence } from 'framer-motion';

interface StepProps {
    step: number;
    children: ReactNode;
    className?: string;
    animationVariant?: 'fadeUp' | 'fadeRight' | 'scaleIn' | 'wowReveal';
}

export function Step({ step, children, className, animationVariant = 'fadeUp' }: StepProps) {
    const currentStep = usePresentationStore((s: any) => s.currentStep);

    // Step 0 is always visible. For steps > 0, they show only if currentStep >= step
    const isVisible = step === 0 || currentStep >= step;

    // Upgraded "WOW" Factor variants leveraging 3D transforms, blurs and elegant springs
    const variants = {
        fadeUp: {
            hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
            visible: { opacity: 1, y: 0, filter: 'blur(0px)' }
        },
        fadeRight: {
            hidden: { opacity: 0, x: -30, filter: 'blur(8px)' },
            visible: { opacity: 1, x: 0, filter: 'blur(0px)' }
        },
        scaleIn: {
            hidden: { opacity: 0, scale: 0.8, filter: 'blur(10px)', rotateX: 10 },
            visible: { opacity: 1, scale: 1, filter: 'blur(0px)', rotateX: 0 }
        },
        wowReveal: {
            hidden: {
                opacity: 0,
                scale: 0.7,
                z: -100,
                rotateY: -20,
                filter: 'blur(12px) brightness(0.5)'
            },
            visible: {
                opacity: 1,
                scale: 1,
                z: 0,
                rotateY: 0,
                filter: 'blur(0px) brightness(1)'
            }
        }
    };

    if (step === 0) {
        return <div className={cn(className)}>{children}</div>;
    }

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    className={cn(className, "transform-gpu")}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={variants[animationVariant]}
                    transition={{
                        type: "spring",
                        stiffness: 70,
                        damping: 15,
                        mass: 1,
                        restDelta: 0.001
                    }}
                >
                    {children}
                </motion.div>
            )}
        </AnimatePresence>
    );
}
