import { motion } from 'framer-motion';

export function AnimatedCGM() {
    const pathVariants = {
        hidden: { pathLength: 0, opacity: 0 },
        visible: {
            pathLength: 1,
            opacity: 1,
            transition: { duration: 3, ease: "easeInOut", delay: 0.5 }
        }
    };

    const pointVariants = {
        hidden: { scale: 0, opacity: 0 },
        visible: {
            scale: 1,
            opacity: 1,
            transition: { type: "spring", stiffness: 300, delay: 3.5 }
        }
    };

    return (
        <div className="w-full h-[300px] relative border-b border-l border-blue/20">
            {/* Grid lines */}
            <div className="absolute top-[20%] w-full border-b border-dashed border-blue/10"></div>
            <div className="absolute top-[50%] w-full border-b border-dashed border-blue/10"></div>
            <div className="absolute top-[80%] w-full border-b border-dashed border-blue/10"></div>

            <svg className="w-full h-full" viewBox="0 0 800 300" preserveAspectRatio="none">
                {/* Ideal range zone */}
                <rect x="0" y="80" width="800" height="120" fill="rgba(59, 130, 246, 0.05)" />

                {/* Glucose curve */}
                <motion.path
                    d="M 0 150 C 100 150, 150 250, 250 250 C 350 250, 400 50, 500 50 C 600 50, 650 180, 750 180 L 800 180"
                    fill="none"
                    stroke="rgba(96, 165, 250, 0.8)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    variants={pathVariants}
                    initial="hidden"
                    animate="visible"
                    style={{ filter: "drop-shadow(0px 0px 8px rgba(96,165,250,0.5))" }}
                />

                {/* Danger spike point */}
                <motion.circle
                    cx="500" cy="50" r="8"
                    fill="#ef4444"
                    variants={pointVariants}
                    initial="hidden"
                    animate="visible"
                    style={{ filter: "drop-shadow(0px 0px 12px rgba(239,68,68,0.8))" }}
                />

                {/* Current reading point */}
                <motion.circle
                    cx="750" cy="180" r="6"
                    fill="#3b82f6"
                    variants={pointVariants}
                    initial="hidden"
                    animate="visible"
                />
            </svg>

            {/* Labels */}
            <div className="absolute top-[60px] right-2 text-xs text-blue">140 mg/dL</div>
            <div className="absolute top-[210px] right-2 text-xs text-blue">70 mg/dL</div>
            <motion.div
                className="absolute top-[20px] left-[520px] text-xs font-bold text-red bg-red/10 px-2 py-1 rounded"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 3.7 }}
            >
                Pico Oculto
            </motion.div>
        </div>
    );
}
