import React from 'react';

const Footer = () => {
    return (
        <footer className="footer-reveal h-screen bg-black flex flex-col justify-end pb-12 px-6">
            <div className="max-w-7xl mx-auto w-full flex flex-col items-center text-center">

                <p className="text-purple-500 uppercase tracking-widest text-sm mb-6 font-bold">
                    Ready to disrupt the market?
                </p>

                {/* Kinetic CTA */}
                <a
                    href="/order-system/login.html"
                    className="group block w-[90%] mx-auto hover-trigger cursor-none"
                >
                    <h1 className="text-[10vw] font-bold uppercase leading-[0.85] tracking-tighter text-white group-hover:text-purple-600 transition-colors duration-500 text-center flex flex-wrap justify-center">
                        <span className="block w-full">ORDER YOUR</span>
                        <span className="block w-full text-stroke-purple group-hover:text-stroke-white">VIRAL CONTENT</span>
                        <span className="block w-full">NOW</span>
                    </h1>
                </a>

                <div className="mt-24 w-full flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 uppercase tracking-widest border-t border-white/10 pt-8">
                    <p>&copy; {new Date().getFullYear()} YOUGENCY STUDIO. All Rights Reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-purple-500 transition-colors">Instagram</a>
                        <a href="#" className="hover:text-purple-500 transition-colors">Twitter</a>
                        <a href="#" className="hover:text-purple-500 transition-colors">LinkedIn</a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
