import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import VanillaTilt from 'vanilla-tilt';

gsap.registerPlugin(ScrollTrigger);

type BrandItem = { name?: string; logo?: string; link?: string };
type SubBrandsProps = { brands?: BrandItem[] };

const fallbackBrands = [
    { name: 'Agency Studio', logo: '', link: '#' },
    { name: 'Dark Mode Inc.', logo: '', link: '#' },
    { name: 'Glass Motion', logo: '', link: '#' },
];

const SubBrands = ({ brands }: SubBrandsProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
    const safeBrands = (brands && brands.length > 0 ? brands : fallbackBrands).filter((b) => (b.name || '').trim());

    useEffect(() => {
        const pin = gsap.to(scrollRef.current, {
            x: () => -(scrollRef.current!.scrollWidth - window.innerWidth),
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                pin: true,
                scrub: 1,
                end: () => "+=" + scrollRef.current!.offsetWidth
            }
        });

        cardsRef.current.forEach((card) => {
            if (card) {
                VanillaTilt.init(card, {
                    max: 25,
                    speed: 400,
                    glare: true,
                    "max-glare": 0.5,
                });
            }
        });

        return () => {
            pin.kill();
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <section ref={containerRef} className="h-screen flex items-center bg-black overflow-hidden relative">
            <div className="absolute top-12 left-12 md:left-24 z-10 w-full text-left">
                <h2 className="text-4xl md:text-6xl font-bold uppercase text-white mb-2">Our Ecosystem</h2>
                <p className="text-purple-500 uppercase tracking-widest text-sm">Scroll down to explore sub-brands</p>
            </div>

            <div
                ref={scrollRef}
                className="flex gap-12 px-[10vw] items-center h-full mt-12 w-max"
            >
                {safeBrands.map((brand, i) => (
                    <div
                        key={i}
                        ref={el => { cardsRef.current[i] = el; }}
                        className="w-[80vw] md:w-[400px] aspect-[4/5] bg-white/5 backdrop-blur-md border border-white/20 rounded-2xl flex flex-col justify-center items-center relative overflow-hidden flex-shrink-0 cursor-pointer hover-trigger transition-colors hover:border-purple-600"
                        style={{ transformStyle: 'preserve-3d' }}
                    >
                        <div className="bg-purple-900/30 absolute inset-0 mix-blend-overlay"></div>
                        <div className="z-10 text-center transform translate-z-[50px]">
                            <div className="w-24 h-24 mb-6 rounded-full bg-gradient-to-br from-purple-600 to-black border-2 border-white mx-auto flex items-center justify-center">
                                {brand.logo ? (
                                    <img src={brand.logo} alt={brand.name || 'brand'} className="w-full h-full object-cover rounded-full" />
                                ) : (
                                    <span className="text-3xl font-bold">{(brand.name || 'B').charAt(0)}</span>
                                )}
                            </div>
                            <h3 className="text-2xl font-bold text-white uppercase tracking-wider">{brand.name}</h3>
                            <p className="text-sm text-purple-400 mt-2 uppercase tracking-widest">Digital Entity</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default SubBrands;
