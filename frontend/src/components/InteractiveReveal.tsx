import React, { useEffect, useMemo, useRef, useState } from 'react';

const InteractiveReveal = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const targetRef = useRef({ x: 50, y: 50 });
    const [pointer, setPointer] = useState({ x: 50, y: 50 });

    useEffect(() => {
        let rafId = 0;
        const tick = () => {
            setPointer((prev) => {
                const nx = prev.x + (targetRef.current.x - prev.x) * 0.14;
                const ny = prev.y + (targetRef.current.y - prev.y) * 0.14;
                return { x: nx, y: ny };
            });
            rafId = requestAnimationFrame(tick);
        };
        rafId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafId);
    }, []);

    const maskStyle = useMemo(
        () => ({
            WebkitMaskImage: `radial-gradient(circle 210px at ${pointer.x}% ${pointer.y}%, black 0%, black 42%, transparent 100%)`,
            maskImage: `radial-gradient(circle 210px at ${pointer.x}% ${pointer.y}%, black 0%, black 42%, transparent 100%)`,
        }),
        [pointer.x, pointer.y]
    );

    const innerMaskStyle = useMemo(
        () => ({
            WebkitMaskImage: `radial-gradient(circle 88px at ${pointer.x}% ${pointer.y}%, black 0%, black 52%, transparent 100%)`,
            maskImage: `radial-gradient(circle 88px at ${pointer.x}% ${pointer.y}%, black 0%, black 52%, transparent 100%)`,
        }),
        [pointer.x, pointer.y]
    );

    const updatePointer = (clientX: number, clientY: number) => {
        const el = containerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const x = ((clientX - rect.left) / rect.width) * 100;
        const y = ((clientY - rect.top) / rect.height) * 100;
        targetRef.current = {
            x: Math.max(0, Math.min(100, x)),
            y: Math.max(0, Math.min(100, y)),
        };
    };

    return (
        <section
            ref={containerRef}
            className="relative py-24 md:py-28 border-t border-b border-white/10 overflow-hidden bg-black"
            onMouseMove={(e) => updatePointer(e.clientX, e.clientY)}
            onTouchMove={(e) => {
                const touch = e.touches[0];
                if (touch) updatePointer(touch.clientX, touch.clientY);
            }}
        >
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_20%,#7c3aed_0%,transparent_30%),radial-gradient(circle_at_80%_80%,#06b6d4_0%,transparent_35%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(124,58,237,0.08),rgba(255,255,255,0),rgba(6,182,212,0.08))]" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
                <p className="text-[10px] md:text-xs uppercase tracking-[0.45em] text-gray-500 mb-8">
                    Move your cursor to reveal
                </p>

                <div className="relative select-none">
                    <h2 className="text-[16vw] md:text-[12vw] leading-none font-black tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.3)]">
                        YOUGENCY
                    </h2>

                    <h2
                        style={maskStyle}
                        className="absolute inset-0 text-[16vw] md:text-[12vw] leading-none font-black tracking-[-0.04em] text-white [text-shadow:0_0_28px_rgba(124,58,237,0.85),0_0_42px_rgba(6,182,212,0.45)]"
                    >
                        YOUGENCY
                    </h2>
                    <h2
                        style={innerMaskStyle}
                        className="absolute inset-0 text-[16vw] md:text-[12vw] leading-none font-black tracking-[-0.04em] text-[#b794f4] [text-shadow:0_0_18px_rgba(124,58,237,0.95)]"
                    >
                        YOUGENCY
                    </h2>
                </div>

                <div className="mt-8 flex items-center justify-center gap-3">
                    <span className="h-px w-12 bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
                    <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-gray-500">
                        Creative Motion Identity
                    </p>
                    <span className="h-px w-12 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
                </div>
            </div>
        </section>
    );
};

export default InteractiveReveal;
