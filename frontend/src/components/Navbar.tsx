import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

type NavbarProps = {
    logoUrl?: string;
};

const Navbar = ({ logoUrl }: NavbarProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);
    const hamburgerRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        // Magnetic hamburger
        const button = hamburgerRef.current;
        if (!button) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = button.getBoundingClientRect();
            const h = rect.width / 2;
            const x = e.clientX - rect.left - h;
            const y = e.clientY - rect.top - h;
            const d = Math.sqrt(x * x + y * y);

            if (d < 50) {
                gsap.to(button, {
                    x: x * 0.4,
                    y: y * 0.4,
                    ease: 'power3.out',
                    duration: 0.3
                });
            } else {
                gsap.to(button, { x: 0, y: 0, ease: 'power3.out', duration: 0.3 });
            }
        };

        const handleMouseLeave = () => {
            gsap.to(button, { x: 0, y: 0, ease: 'power3.out', duration: 0.3 });
        };

        window.addEventListener('mousemove', handleMouseMove);
        button.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            button.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    useEffect(() => {
        if (isOpen) {
            gsap.to(menuRef.current, { y: '0%', duration: 0.8, ease: 'power4.inOut' });
            gsap.fromTo(linksRef.current,
                { y: 100, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, delay: 0.4, ease: 'power3.out' }
            );
        } else {
            gsap.to(menuRef.current, { y: '-100%', duration: 0.8, ease: 'power4.inOut' });
        }
    }, [isOpen]);

    return (
        <>
            <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-4 glass-header' : 'py-6 bg-transparent'}`}>
                <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                    <a href="#" className="z-50 mix-blend-difference text-white">
                        {logoUrl ? (
                            <img
                                src={logoUrl}
                                alt="Yougency Logo"
                                className="h-9 md:h-11 w-auto object-contain"
                            />
                        ) : (
                            <span className="text-2xl font-bold tracking-tighter uppercase">
                                YOUGENCY<span className="text-purple-600">.</span>
                            </span>
                        )}
                    </a>

                    <button
                        ref={hamburgerRef}
                        onClick={() => setIsOpen(!isOpen)}
                        className="w-12 h-12 flex flex-col justify-center items-center gap-1.5 z-50 mix-blend-difference rounded-full border border-white/20 hover:border-purple-600 transition-colors"
                    >
                        <span className={`block w-5 h-0.5 bg-white transition-transform duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                        <span className={`block w-5 h-0.5 bg-white transition-opacity duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
                        <span className={`block w-5 h-0.5 bg-white transition-transform duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                    </button>
                </div>
            </header>

            {/* Full-screen Menu Overlay */}
            <div
                ref={menuRef}
                className="fixed inset-0 bg-black z-40 flex flex-col justify-center items-center"
                style={{ transform: 'translateY(-100%)' }}
            >
                <div className="absolute top-0 left-0 w-full h-full bg-purple-900/20 mix-blend-overlay pointer-events-none"></div>
                <nav className="flex flex-col gap-8 text-center overflow-hidden">
                    {['Home', 'Start Project'].map((item, idx) => (
                        <div key={item} className="overflow-hidden">
                            <a
                                ref={el => linksRef.current[idx] = el}
                                href={item === 'Start Project' ? '/order-form/login.html' : '#'}
                                onClick={() => setIsOpen(false)}
                                className="text-6xl md:text-8xl font-bold uppercase hover:text-purple-500 transition-colors inline-block"
                            >
                                {item}
                            </a>
                        </div>
                    ))}
                </nav>
            </div>
        </>
    );
};

export default Navbar;
