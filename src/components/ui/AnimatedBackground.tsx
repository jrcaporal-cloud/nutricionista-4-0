import { motion } from 'framer-motion';

// Define the theme colors that the background gradients will use
const themeColors: Record<string, { c1: string, c2: string, c3: string }> = {
    default: { c1: '#0a0a0a', c2: '#000000', c3: '#111111' },
    violet: { c1: '#2e1065', c2: '#000000', c3: '#4c1d95' }, // deep purple
    blue: { c1: '#1e3a8a', c2: '#000000', c3: '#172554' }, // deep blue
    red: { c1: '#7f1d1d', c2: '#000000', c3: '#450a0a' }, // deep red
    teal: { c1: '#042f2e', c2: '#000000', c3: '#134e4a' }, // deep teal
    lime: { c1: '#3f6212', c2: '#000000', c3: '#14532d' }, // deep lime for accent
};

export function AnimatedBackground({ theme = 'default' }: { theme?: string }) {
    const colors = themeColors[theme] || themeColors.default;

    return (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-bg">
            {/* 
        We use framer-motion to smoothly transition the background gradients 
        when the theme prop changes 
      */}
            <motion.div
                className="absolute inset-0 opacity-40 mix-blend-screen"
                animate={{
                    background: `radial-gradient(ellipse at 80% 20%, ${colors.c1} 0%, transparent 60%),
                       radial-gradient(ellipse at 20% 80%, ${colors.c2} 0%, transparent 60%),
                       radial-gradient(ellipse at 50% 50%, ${colors.c3} 0%, transparent 80%)`,
                }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
            />

            {/* Animated Subtle Grid Overlay */}
            <div
                className="absolute inset-0 opacity-15"
                style={{
                    backgroundImage: `
            linear-gradient(rgba(200,255,0,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200,255,0,0.1) 1px, transparent 1px)
          `,
                    backgroundSize: '80px 80px',
                    maskImage: 'radial-gradient(circle at center, black 40%, transparent 80%)',
                    WebkitMaskImage: 'radial-gradient(circle at center, black 40%, transparent 80%)'
                }}
            />
        </div>
    );
}
