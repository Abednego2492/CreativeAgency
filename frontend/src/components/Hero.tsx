import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import gsap from 'gsap';

function ParticleBackground(props: any) {
    const ref = useRef<any>();
    const sphere = random.inSphere(new Float32Array(5000), { radius: 1.5 }) as Float32Array;

    useFrame((state, delta) => {
        if (!ref.current) return;
        ref.current.rotation.x -= delta / 10;
        ref.current.rotation.y -= delta / 15;
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#a855f7"
                    size={0.005}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    );
}

type HeroConfig = {
    video?: string;
    video_link?: string;
    cta?: string;
    cta_text?: string;
    headline_main?: string;
    sub_headline_1?: string;
    sub_headline_2?: string;
    views_label?: string;
    headline?: string;
};

type HeroProps = {
    hero?: HeroConfig;
};

const Hero = ({ hero }: HeroProps) => {
    const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
    const subTitleRefs = useRef<(HTMLParagraphElement | null)[]>([]);
    const ctaRef = useRef<HTMLAnchorElement>(null);
    const heroVideoRef = useRef<HTMLVideoElement>(null);

    const fallbackHeadline = (hero?.headline || 'WE SHAPE CULTURE NOT JUST CONTENT').trim();
    const words = fallbackHeadline.split(/\s+/).filter(Boolean);
    const fallbackMain = words.slice(0, Math.max(1, Math.ceil(words.length / 2))).join(' ');
    const fallbackSub = words.slice(Math.max(1, Math.ceil(words.length / 2))).join(' ') || fallbackMain;

    const headlineMain = (hero?.headline_main || fallbackMain).trim();
    const subHeadline1 = (hero?.sub_headline_1 || fallbackSub).trim();
    const subHeadline2 = (hero?.sub_headline_2 || 'WE BUILD IMPACT').trim();

    const ctaTarget = (hero?.cta || '/order-form/customer-dashboard.html').trim();
    const ctaHref = `/order-form/login.html?autogoogle=1&next=${encodeURIComponent(ctaTarget)}`;
    const ctaLabel = (hero?.cta_text || 'START PROJECT').trim();
    const viewsLabel = (hero?.views_label || 'VIEWS VIDEO').trim();
    const videoLink = (hero?.video_link || hero?.video || '').trim();
    const heroVideo = hero?.video || 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';

    const openPopup = (url: string) => {
        const width = 980;
        const height = 760;
        const left = Math.max(0, Math.round((window.screen.width - width) / 2));
        const top = Math.max(0, Math.round((window.screen.height - height) / 2));
        const features = `popup=yes,width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`;
        const child = window.open(url, 'yougency_media_popup', features);
        if (child) child.focus();
    };

    useEffect(() => {
        gsap.fromTo(
            titleRefs.current,
            { y: 100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: 'power4.out', delay: 0.5 }
        );
        gsap.fromTo(
            subTitleRefs.current,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out', delay: 0.9 }
        );

        if (ctaRef.current) {
            gsap.to(ctaRef.current, {
                backgroundPosition: '200% center',
                duration: 3,
                repeat: -1,
                ease: 'linear',
            });
        }
    }, []);

    useEffect(() => {
        const resumeVideo = () => {
            const v = heroVideoRef.current;
            if (!v) return;
            const playPromise = v.play();
            if (playPromise && typeof playPromise.catch === 'function') {
                playPromise.catch(() => { });
            }
        };

        const onVisibility = () => {
            if (document.visibilityState === 'visible') {
                resumeVideo();
            }
        };

        window.addEventListener('focus', resumeVideo);
        document.addEventListener('visibilitychange', onVisibility);
        return () => {
            window.removeEventListener('focus', resumeVideo);
            document.removeEventListener('visibilitychange', onVisibility);
        };
    }, []);

    return (
        <section className="relative w-full min-h-screen flex items-start justify-center pt-20 md:pt-24 pb-10 overflow-hidden border-b border-white/10">
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 1] }}>
                    <ParticleBackground />
                </Canvas>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
                <div className="flex flex-col gap-4 md:gap-5 mix-blend-difference pt-2 md:pt-6">
                    <div className="overflow-hidden">
                        <h1 ref={(el) => (titleRefs.current[0] = el)} className="text-5xl md:text-8xl font-bold tracking-tighter uppercase leading-[0.9] text-white">
                            {headlineMain}
                        </h1>
                    </div>
                    <div className="overflow-hidden">
                        <h2 ref={(el) => (titleRefs.current[1] = el)} className="text-4xl md:text-7xl font-bold tracking-tighter uppercase text-stroke-purple leading-[0.9]">
                            {subHeadline1}
                        </h2>
                    </div>
                    <div className="overflow-hidden">
                        <p ref={(el) => (subTitleRefs.current[0] = el)} className="text-center md:text-left text-lg md:text-2xl font-black uppercase tracking-[0.08em] text-purple-400">
                            {subHeadline2}
                        </p>
                    </div>
                    <div className="overflow-hidden flex justify-center md:justify-start mt-2">
                        <a
                            ref={ctaRef}
                            href={ctaHref}
                            className="magnetic-btn px-8 md:px-10 py-4 md:py-5 inline-flex items-center justify-center text-base md:text-xl font-bold text-white max-w-max uppercase tracking-[0.22em] relative overflow-hidden group shadow-[0_14px_42px_rgba(124,58,237,0.38)]"
                            style={{
                                backgroundImage: 'linear-gradient(90deg, #5b21b6, #a855f7, #7c3aed, #c084fc)',
                                backgroundSize: '200% auto',
                                border: '1px solid rgba(255,255,255,0.25)',
                                borderRadius: '999px',
                            }}
                        >
                            <span className="relative z-10 group-hover:text-black transition-colors mix-blend-difference">{ctaLabel}</span>
                            <div className="absolute inset-0 bg-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0"></div>
                        </a>
                    </div>
                </div>

                <div className="relative w-full max-w-sm md:max-w-md mx-auto mt-0 md:mt-2">
                    <div className="absolute -top-5 md:-top-6 left-3 z-20 px-3 py-1.5 bg-purple-600/85 backdrop-blur-md rounded-md border border-white/20 text-white uppercase tracking-[0.2em] text-[10px] md:text-xs font-black italic rotate-[-6deg] shadow-[0_8px_28px_rgba(124,58,237,0.45)]">
                        {viewsLabel}
                    </div>
                    <div className="relative w-full aspect-[9/16] md:aspect-[3/4] overflow-hidden rounded-xl shadow-2xl shadow-purple-900/40 transform hover:scale-[1.015] transition-transform duration-500 border border-white/10">
                        {videoLink ? (
                            <a
                                href={videoLink}
                                className="block w-full h-full"
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => {
                                    e.preventDefault();
                                    openPopup(videoLink);
                                }}
                            >
                                <video
                                    ref={heroVideoRef}
                                    src={heroVideo}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    preload="metadata"
                                    className="w-full h-full object-cover filter brightness-90 hover:brightness-100 transition-all duration-700"
                                />
                            </a>
                        ) : (
                            <video
                                ref={heroVideoRef}
                                src={heroVideo}
                                autoPlay
                                muted
                                loop
                                playsInline
                                preload="metadata"
                                className="w-full h-full object-cover filter brightness-90 hover:brightness-100 transition-all duration-700"
                            />
                        )}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
