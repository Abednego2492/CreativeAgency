import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const projects = [
    { name: 'Neon Lights', video: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', subtitle: 'Cyberpunk Campaign' },
    { name: 'Pure Fluid', video: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4', subtitle: 'Web3 Identity' },
    { name: 'Dark Void', video: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', subtitle: 'Editorial Video' },
];

const Highlights = () => {
    const [activeMedia, setActiveMedia] = useState<string | null>(null);
    const cursorRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll();

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (cursorRef.current) {
                cursorRef.current.style.left = `${e.clientX}px`;
                cursorRef.current.style.top = `${e.clientY}px`;
            }
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <section className="py-32 bg-black text-white relative border-b border-white/10">
            <div
                ref={cursorRef}
                className={`killer-hover-cursor ${activeMedia ? 'active' : ''}`}
            >
                {activeMedia && (
                    <video
                        src={activeMedia}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover filter brightness-110 saturate-150"
                    />
                )}
            </div>

            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-sm font-bold uppercase tracking-widest text-purple-600 mb-12">Selected Works</h2>

                <div className="flex flex-col gap-8 md:gap-16">
                    {projects.map((proj, i) => (
                        <div
                            key={i}
                            className="group border-b border-white/20 pb-8 cursor-none flex flex-col md:flex-row md:items-end justify-between"
                            onMouseEnter={() => setActiveMedia(proj.video)}
                            onMouseLeave={() => setActiveMedia(null)}
                        >
                            <h3 className="text-6xl md:text-8xl lg:text-[7rem] font-bold uppercase tracking-tighter leading-none group-hover:text-stroke-purple transition-all duration-300">
                                {proj.name}
                            </h3>
                            <p className="text-lg md:text-xl uppercase tracking-widest text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0 mt-4 md:mt-0">
                                {proj.subtitle}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Highlights;
