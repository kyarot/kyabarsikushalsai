import React, { useLayoutEffect, useRef, useCallback } from 'react';
import type { ReactNode } from 'react';
import Lenis from 'lenis';
import './ScrollStack.css';

export interface ScrollStackItemProps {
    itemClassName?: string;
    children: ReactNode;
}

export const ScrollStackItem: React.FC<ScrollStackItemProps> = ({ children, itemClassName = '' }) => (
    <div className={`scroll-stack-card ${itemClassName}`.trim()}>
        {children}
    </div>
);

interface ScrollStackProps {
    className?: string;
    children: ReactNode;
    itemStackDistance?: number;
    stackPosition?: number;
    itemScale?: number;
    blurAmount?: number;
}

const ScrollStack: React.FC<ScrollStackProps> = ({
    children,
    className = '',
    itemStackDistance = 30,
    stackPosition = 120,
    itemScale = 0.05,
    blurAmount = 2,
}) => {
    const lenisRef = useRef<Lenis | null>(null);
    const animationFrameRef = useRef<number | null>(null);
    const cardsRef = useRef<HTMLElement[]>([]);

    const updateEffects = useCallback(() => {
        const cards = cardsRef.current;

        cards.forEach((card, i) => {
            if (i < cards.length - 1) {
                const nextCard = cards[i + 1];
                const rect = card.getBoundingClientRect();
                const nextRect = nextCard.getBoundingClientRect();

                const nextCardStuckPos = stackPosition + ((i + 1) * itemStackDistance);
                const distToSticking = nextRect.top - nextCardStuckPos;

                const range = window.innerHeight * 0.5;
                const progress = 1 - Math.min(Math.max(distToSticking / range, 0), 1);

                const currentScale = 1 - (progress * itemScale);
                const filterAmount = progress * blurAmount;

                card.style.transform = `scale(${currentScale})`;
                card.style.filter = `blur(${filterAmount}px)`;
                card.style.opacity = `${1 - (progress * 0.2)}`;
            } else {
                card.style.transform = `scale(1)`;
                card.style.filter = `none`;
                card.style.opacity = `1`;
            }
        });
    }, [itemScale, stackPosition, itemStackDistance, blurAmount]);

    const handleScroll = useCallback(() => {
        updateEffects();
    }, [updateEffects]);

    useLayoutEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            syncTouch: true
        });

        lenis.on('scroll', handleScroll);

        const raf = (time: number) => {
            lenis.raf(time);
            animationFrameRef.current = requestAnimationFrame(raf);
        };
        animationFrameRef.current = requestAnimationFrame(raf);
        lenisRef.current = lenis;

        updateEffects();

        return () => {
            lenis.destroy();
            if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
        };
    }, [handleScroll, updateEffects]);

    const setRef = useCallback((el: HTMLDivElement | null, index: number) => {
        if (el) {
            cardsRef.current[index] = el;
        }
    }, []);

    const childrenArray = React.Children.toArray(children);

    return (
        <div className={`scroll-stack-wrapper ${className}`.trim()}>
            {childrenArray.map((child, i) => (
                <div
                    key={i}
                    ref={(el) => setRef(el, i)}
                    className="scroll-stack-card"
                    style={{
                        top: `calc(${stackPosition}px + ${i * itemStackDistance}px)`,
                        zIndex: i + 1,
                    }}
                >
                    {child}
                </div>
            ))}
        </div>
    );
};

export default ScrollStack;
