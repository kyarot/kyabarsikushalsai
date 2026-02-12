import React, { useEffect, useRef } from 'react';

interface DotGridProps {
    dotSize?: number;
    dotColor?: string;
    gap?: number;
    hoverRadius?: number;
    className?: string;
}

const DotGrid: React.FC<DotGridProps> = ({
    dotSize = 1.5,
    dotColor = 'rgba(255, 255, 255, 0.15)',
    gap = 25,
    hoverRadius = 100,
    className = 'fixed inset-0 z-0 pointer-events-none bg-black'
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const mouseRef = useRef({ x: -1000, y: -1000 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationId: number;

        const resize = () => {
            const parent = canvas.parentElement;
            if (className.includes('absolute') && parent) {
                canvas.width = parent.clientWidth;
                canvas.height = parent.clientHeight;
            } else {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
            }
        };

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const rows = Math.ceil(canvas.height / gap);
            const cols = Math.ceil(canvas.width / gap);

            for (let i = 0; i <= rows; i++) {
                for (let j = 0; j <= cols; j++) {
                    const x = j * gap;
                    const y = i * gap;

                    const rect = canvas.getBoundingClientRect();
                    const mouseX = mouseRef.current.x - rect.left;
                    const mouseY = mouseRef.current.y - rect.top;

                    const dx = mouseX - x;
                    const dy = mouseY - y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    ctx.beginPath();

                    if (distance < hoverRadius) {
                        const opacity = 1 - distance / hoverRadius;
                        ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0.15, opacity)})`;
                        ctx.arc(x, y, dotSize * (1 + opacity), 0, Math.PI * 2);
                    } else {
                        ctx.fillStyle = dotColor;
                        ctx.arc(x, y, dotSize, 0, Math.PI * 2);
                    }

                    ctx.fill();
                }
            }

            animationId = requestAnimationFrame(draw);
        };

        const handleMouseMove = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };
        };

        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', handleMouseMove);

        resize();
        draw();

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, [dotSize, dotColor, gap, hoverRadius, className]);

    return (
        <canvas
            ref={canvasRef}
            className={className}
        />
    );
};

export default DotGrid;
