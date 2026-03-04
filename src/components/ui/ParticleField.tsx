import { useEffect, useRef } from 'react';

interface ParticleFieldProps {
    color?: string;
    particleCount?: number;
    speed?: number;
    className?: string;
}

interface Particle {
    x: number; y: number;
    vx: number; vy: number;
    size: number; opacity: number;
    life: number; maxLife: number;
}

export function ParticleField({
    color = 'rgba(139,92,246,0.4)',
    particleCount = 60,
    speed = 0.3,
    className
}: ParticleFieldProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particles = useRef<Particle[]>([]);
    const animFrame = useRef<number>(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const resize = () => {
            canvas.width = canvas.offsetWidth * window.devicePixelRatio;
            canvas.height = canvas.offsetHeight * window.devicePixelRatio;
            ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        };
        resize();
        window.addEventListener('resize', resize);

        // Initialize particles
        const w = canvas.offsetWidth;
        const h = canvas.offsetHeight;
        particles.current = Array.from({ length: particleCount }, () => createParticle(w, h, speed));

        function createParticle(w: number, h: number, speed: number): Particle {
            const maxLife = 200 + Math.random() * 300;
            return {
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * speed,
                vy: (Math.random() - 0.5) * speed,
                size: Math.random() * 2 + 0.5,
                opacity: Math.random() * 0.5 + 0.1,
                life: Math.random() * maxLife,
                maxLife,
            };
        }

        function draw() {
            if (!ctx || !canvas) return;
            const w = canvas.offsetWidth;
            const h = canvas.offsetHeight;
            ctx.clearRect(0, 0, w, h);

            for (const p of particles.current) {
                p.x += p.vx;
                p.y += p.vy;
                p.life++;

                // Fade in/out based on life
                const lifeFrac = p.life / p.maxLife;
                const alpha = lifeFrac < 0.1 ? lifeFrac / 0.1
                    : lifeFrac > 0.9 ? (1 - lifeFrac) / 0.1
                        : 1;

                if (p.life >= p.maxLife || p.x < -10 || p.x > w + 10 || p.y < -10 || p.y > h + 10) {
                    Object.assign(p, createParticle(w, h, speed));
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = color.replace(/[\d.]+\)$/, `${p.opacity * alpha})`);
                ctx.fill();
            }

            // Draw connections between close particles
            for (let i = 0; i < particles.current.length; i++) {
                for (let j = i + 1; j < particles.current.length; j++) {
                    const a = particles.current[i];
                    const b = particles.current[j];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 100) {
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.strokeStyle = color.replace(/[\d.]+\)$/, `${0.08 * (1 - dist / 100)})`);
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }

            animFrame.current = requestAnimationFrame(draw);
        }

        animFrame.current = requestAnimationFrame(draw);

        return () => {
            cancelAnimationFrame(animFrame.current);
            window.removeEventListener('resize', resize);
        };
    }, [color, particleCount, speed]);

    return (
        <canvas
            ref={canvasRef}
            className={className || "absolute inset-0 w-full h-full pointer-events-none"}
            style={{ opacity: 0.7 }}
        />
    );
}
