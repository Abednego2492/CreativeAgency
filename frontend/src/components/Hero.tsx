import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import gsap from 'gsap';

function ParticleBackground(props: any) {
    const ref = useRef<any>();
    // Fix Random typing issue by casting to Float32Array instead of specific length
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
    headline?: string;
};

type HeroProps = {
    hero?: HeroConfig;
};

const Hero = ({ hero }: HeroProps) => {
    const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
    const ctaRef = useRef<HTMLAnchorElement>(null);
    const headline = (hero?.headline || 'WE SHAPE CULTURE NOT JUST CONTENT').trim();
    const words = headline.split(/\s+/).filter(Boolean);
    const lineA = words.slice(0, Math.max(1, Math.ceil(words.length / 2))).join(' ');
    const lineB = words.slice(Math.max(1, Math.ceil(words.length / 2))).join(' ') || lineA;
    const ctaTarget = (hero?.cta || '/order-form/customer-dashboard.html').trim();
    const ctaHref = `/order-form/login.html?autogoogle=1&next=${encodeURIComponent(ctaTarget)}`;
    const ctaLabel = (hero?.cta_text || 'START PROJECT').trim();
    const videoLink = (hero?.video_link || hero?.video || '').trim();
    const heroVideo = hero?.video || 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';

    useEffect(() => {
        // Text Reveal Anim
        gsap.fromTo(titleRefs.current,
            { y: 100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: 'power4.out', delay: 0.5 }
        );

        // Liquid Hover Effect is done via CSS complex gradients or simple GSAP
        if (ctaRef.current) {
            gsap.to(ctaRef.current, {
                backgroundPosition: '200% center',
                duration: 3,
                repeat: -1,
                ease: 'linear'
            });
        }
    }, []);

    return (
        <section className="relative w-full min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden border-b border-white/10">
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 1] }}>
                    <ParticleBackground />
                </Canvas>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* Left Col - Text Overlay & CTA */}
                <div className="flex flex-col gap-6 mix-blend-difference">
                    <div className="overflow-hidden">
                        <h1 ref={el => titleRefs.current[0] = el} className="text-6xl md:text-8xl font-bold tracking-tighter uppercase leading-[0.9]">
                            {lineA}
                        </h1>
                    </div>
                    <div className="overflow-hidden">
                        <h1 ref={el => titleRefs.current[1] = el} className="text-6xl md:text-8xl font-bold tracking-tighter uppercase text-stroke-purple leading-[0.9]">
                            {lineB}
                        </h1>
                    </div>
                    <div className="overflow-hidden mb-6"></div>

                    <a
                        ref={ctaRef}
                        href={ctaHref}
                        className="magnetic-btn px-8 py-5 border inline-block text-xl font-bold text-white max-w-max uppercase tracking-widest relative overflow-hidden group"
                        style={{
                            backgroundImage: 'linear-gradient(90deg, #6d28d9, #c084fc, #6d28d9, #c084fc)',
                            backgroundSize: '200% auto',
                            border: 'none',
                            borderRadius: '50px'
                        }}
                    >
                        <span className="relative z-10 group-hover:text-black transition-colors mix-blend-difference">{ctaLabel}</span>
                        <div className="absolute inset-0 bg-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0"></div>
                    </a>
                </div>

                {/* Right Col - Highlights Video Showcase Placeholder Portrait Orientation */}
                <div className="relative w-full aspect-[9/16] md:aspect-[3/4] max-w-sm mx-auto overflow-hidden rounded-xl shadow-2xl shadow-purple-900/40 transform hover:scale-[1.02] transition-transform duration-500">
                    {/* Using a placeholder static image until real supabase streaming video is plugged in */}
                    <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-xs font-bold border border-white/20 text-white uppercase tracking-widest">
                        Highlight Showcase
                    </div>
                    {videoLink ? (
                        <a href={videoLink} className="block w-full h-full" target="_blank" rel="noreferrer">
                            <video
                                src={heroVideo}
                                autoPlay
                                muted
                                loop
                                playsInline
                                className="w-full h-full object-cover filter brightness-75 hover:brightness-100 transition-all duration-700"
                            />
                        </a>
                    ) : (
                        <video
                            src={heroVideo}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="w-full h-full object-cover filter brightness-75 hover:brightness-100 transition-all duration-700"
                        />
                    )}
                </div>
            </div>
        </section>
    );
};

export default Hero;
