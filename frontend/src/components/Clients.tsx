import React from 'react';

const partners = [
    'Google', 'Nike', 'Spotify', 'Gucci', 'Prada', 'Tesla', 'Netflix', 'Sony', 'RedBull'
];

const Clients = () => {
    return (
        <section className="py-24 bg-black border-b border-white/10 overflow-hidden">
            <div className="motion-zoom transform-gpu will-change-transform will-change-[opacity] [transform:translate3d(0,0,0)] [contain:layout_paint_style]">
                <div className="max-w-7xl mx-auto px-6 mb-12">
                    <h2 className="text-xl font-bold uppercase tracking-widest text-purple-600">Selected Partners</h2>
                </div>

                {/* Infinite Ticker */}
                <div className="marquee-container w-full group">
                    <div className="marquee-content group-hover:[animation-play-state:paused] flex items-center">
                        {[...partners, ...partners].map((partner, i) => (
                            <div
                                key={i}
                                className="mx-16 md:mx-32 text-4xl md:text-6xl font-bold uppercase tracking-wider text-gray-500/30 hover:text-white transition-colors duration-500 cursor-pointer"
                            >
                                {partner}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Clients;
