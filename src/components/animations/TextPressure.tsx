import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface TextPressureProps {
    text: string;
    className?: string;
}

const TextPressure: React.FC<TextPressureProps> = ({ text, className = "" }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (containerRef.current) {
                const rect = containerRef.current.getBoundingClientRect();
                setMousePos({
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top,
                });
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div
            ref={containerRef}
            className={`relative inline-block ${className}`}
            style={{ perspective: '1000px' }}
        >
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter flex">
                {text.split('').map((char, i) => {
                    const charRef = useRef<HTMLSpanElement>(null);
                    const [charScale, setCharScale] = useState(1);
                    const [charWeight, setCharWeight] = useState(700);

                    useEffect(() => {
                        if (charRef.current) {
                            const rect = charRef.current.getBoundingClientRect();
                            const containerRect = containerRef.current?.getBoundingClientRect() || { left: 0, top: 0 };
                            const charX = rect.left - containerRect.left + rect.width / 2;
                            const charY = rect.top - containerRect.top + rect.height / 2;

                            const dist = Math.sqrt(
                                Math.pow(mousePos.x - charX, 2) + Math.pow(mousePos.y - charY, 2)
                            );

                            const maxDist = 200;
                            if (dist < maxDist) {
                                const pressure = 1 - dist / maxDist;
                                setCharScale(1 + pressure * 0.4);
                                setCharWeight(700 + Math.round(pressure * 200));
                            } else {
                                setCharScale(1);
                                setCharWeight(700);
                            }
                        }
                    }, [mousePos]);

                    return (
                        <motion.span
                            key={i}
                            ref={charRef}
                            className="inline-block transition-all duration-150 ease-out"
                            style={{
                                scale: charScale,
                                fontWeight: charWeight,
                                display: char === ' ' ? 'inline' : 'inline-block',
                                marginRight: char === ' ' ? '0.25em' : '0',
                            }}
                        >
                            {char}
                        </motion.span>
                    );
                })}
            </h1>
        </div>
    );
};

export default TextPressure;
