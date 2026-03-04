import { usePresentationStore } from '@/store/presentationStore';
import { motion } from 'framer-motion';

export function GlobalUI() {
    const { currentSlide, totalSlides } = usePresentationStore();

    // Calculate progress percentage
    const progress = totalSlides > 1 ? (currentSlide / (totalSlides - 1)) * 100 : 0;

    return (
        <>
            {/* Top Left Counter */}
            <div className="fixed top-8 left-8 md:top-12 md:left-12 flex items-center gap-3 z-50">
                <motion.div
                    className="w-2 h-2 rounded-full bg-accent"
                    animate={{ opacity: [1, 0.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                />
                <span className="text-xs font-medium tracking-[0.2em] uppercase text-dim">
                    {String(currentSlide + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
                </span>
            </div>

            {/* Bottom Progress Bar */}
            <div className="fixed bottom-0 left-0 h-[2px] w-full bg-dimmer z-50">
                <motion.div
                    className="h-full bg-accent shadow-[0_0_10px_theme('colors.accent')]"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                />
            </div>

            {/* 
        Optional: We omit the scroll dots from the original HTML because 
        a clicker-based presentation relies purely on forward/backward arrows 
        and dots might be distracting or unused.
      */}
        </>
    );
}
