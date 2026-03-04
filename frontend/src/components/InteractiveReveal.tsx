import React, { useEffect, useMemo, useRef, useState } from 'react';

const InteractiveReveal = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const targetRef = useRef({ x: 50, y: 50 });
    const orientationHandlerRef = useRef<((event: DeviceOrientationEvent) => void) | null>(null);
    const isOrientationAttachedRef = useRef(false);
    const [pointer, setPointer] = useState({ x: 50, y: 50 });
    const [needsMotionPermission, setNeedsMotionPermission] = useState(false);
    const [motionEnabled, setMotionEnabled] = useState(false);

    useEffect(() => {
        let rafId = 0;
        const tick = () => {
            setPointer((prev) => {
                const nx = prev.x + (targetRef.current.x - prev.x) * 0.2;
                const ny = prev.y + (targetRef.current.y - prev.y) * 0.2;
                return { x: nx, y: ny };
            });
            rafId = requestAnimationFrame(tick);
        };
        rafId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafId);
    }, []);

    useEffect(() => {
        const isTouchDevice = window.matchMedia('(hover: none)').matches;
        if (!isTouchDevice || typeof window === 'undefined') return;

        const applyGyro = (beta?: number | null, gamma?: number | null) => {
            // beta: front/back tilt (-180..180), gamma: left/right tilt (-90..90)
            const b = Math.max(-45, Math.min(45, beta ?? 0));
            const g = Math.max(-45, Math.min(45, gamma ?? 0));

            // Higher sensitivity: small physical movement should noticeably move mask.
            const sensitivity = 1.35;
            const x = 50 + g * sensitivity;
            const y = 50 + b * sensitivity;
            targetRef.current = {
                x: Math.max(5, Math.min(95, x)),
                y: Math.max(5, Math.min(95, y)),
            };
        };

        const onOrientation = (event: DeviceOrientationEvent) => {
            applyGyro(event.beta, event.gamma);
        };
        orientationHandlerRef.current = onOrientation;

        const attachOrientation = () => {
            if (isOrientationAttachedRef.current || !orientationHandlerRef.current) return;
            window.addEventListener('deviceorientation', orientationHandlerRef.current);
            isOrientationAttachedRef.current = true;
            setMotionEnabled(true);
            setNeedsMotionPermission(false);
        };

        const requestGyroPermission = async () => {
            try {
                const orientationPermission =
                    (DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> }).requestPermission;
                const motionPermission =
                    (window as Window & { DeviceMotionEvent?: { requestPermission?: () => Promise<string> } })
                        .DeviceMotionEvent?.requestPermission;

                if (typeof orientationPermission === 'function') {
                    const state = await orientationPermission();
                    if (state === 'granted') {
                        attachOrientation();
                    } else {
                        setNeedsMotionPermission(true);
                    }
                    return;
                }

                if (typeof motionPermission === 'function') {
                    const state = await motionPermission();
                    if (state === 'granted') {
                        attachOrientation();
                    } else {
                        setNeedsMotionPermission(true);
                    }
                    return;
                }

                attachOrientation();
            } catch {
                setNeedsMotionPermission(true);
            }
        };

        // For non-iOS devices this usually enables instantly.
        requestGyroPermission();

        return () => {
            if (orientationHandlerRef.current) {
                window.removeEventListener('deviceorientation', orientationHandlerRef.current);
            }
            isOrientationAttachedRef.current = false;
        };
    }, []);

    const enableMotionFromUserGesture = async () => {
        try {
            const orientationPermission =
                (DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> }).requestPermission;
            const motionPermission =
                (window as Window & { DeviceMotionEvent?: { requestPermission?: () => Promise<string> } })
                    .DeviceMotionEvent?.requestPermission;

            let granted = false;
            if (typeof orientationPermission === 'function') {
                granted = (await orientationPermission()) === 'granted';
            } else if (typeof motionPermission === 'function') {
                granted = (await motionPermission()) === 'granted';
            } else {
                granted = true;
            }

            if (granted) {
                if (orientationHandlerRef.current && !isOrientationAttachedRef.current) {
                    window.addEventListener('deviceorientation', orientationHandlerRef.current);
                    isOrientationAttachedRef.current = true;
                }
                setMotionEnabled(true);
                setNeedsMotionPermission(false);
            } else {
                setNeedsMotionPermission(true);
            }
        } catch {
            setNeedsMotionPermission(true);
        }
    };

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
            <div className="absolute -top-12 -left-20 w-72 h-72 rounded-full bg-purple-600/20 blur-3xl animate-pulse" />
            <div className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full bg-cyan-400/20 blur-3xl animate-pulse [animation-delay:800ms]" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
                <p className="text-[10px] md:text-xs uppercase tracking-[0.45em] text-gray-500 mb-8">
                    Move your cursor to reveal
                </p>
                {needsMotionPermission && !motionEnabled ? (
                    <button
                        type="button"
                        onClick={enableMotionFromUserGesture}
                        className="mb-7 px-4 py-2 rounded-full border border-purple-500/60 text-[10px] md:text-xs uppercase tracking-[0.25em] text-purple-300 hover:bg-purple-500/20 transition-colors"
                    >
                        Enable Motion
                    </button>
                ) : null}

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
                <p className="mt-5 text-xs md:text-sm uppercase tracking-[0.28em] text-purple-300/90">
                    Tilt. Reveal. Feel The Pulse.
                </p>
            </div>
        </section>
    );
};

export default InteractiveReveal;
