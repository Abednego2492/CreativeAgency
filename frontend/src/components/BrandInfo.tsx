import React from 'react';

type BrandConfig = { company?: string; address?: string; email?: string };
type BrandInfoProps = { brand?: BrandConfig };

const BrandInfo = ({ brand }: BrandInfoProps) => {
    const company = brand?.company || 'Yougency Studio';
    const address = brand?.address || 'Jakarta, Indonesia';
    const email = brand?.email || 'hello@yougency.studio';
    return (
        <section className="py-24 bg-black border-b border-white/10 text-white">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center motion-unique transform-gpu [transform-style:preserve-3d]">
                <div className="brand-left flex flex-col justify-center">
                    <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter mb-6">
                        About <span className="text-purple-600 block md:inline">{company}</span>
                    </h2>
                    <p className="text-lg md:text-xl text-gray-400 mb-8 leading-relaxed font-light">
                        We are a super premium editorial content studio dedicated to shaping culture and disrupting the digital space. Our world-class team crafts visual narratives that resonate with modern audiences, blending technology with art to elevate your brand identity.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="border border-white/20 p-6 rounded-2xl bg-white/5 backdrop-blur-sm hover:border-purple-600 transition-colors hover-trigger cursor-none group">
                            <div className="w-12 h-12 bg-purple-900/30 rounded-full flex items-center justify-center mb-4 text-purple-400 group-hover:text-purple-300">
                                <i className="ph-bold ph-map-pin text-2xl"></i>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-wide">Creative Hub</h3>
                            <p className="text-sm text-gray-400 leading-relaxed">
                                {address}
                            </p>
                        </div>
                        <div className="border border-white/20 p-6 rounded-2xl bg-white/5 backdrop-blur-sm hover:border-purple-600 transition-colors hover-trigger cursor-none group">
                            <div className="w-12 h-12 bg-purple-900/30 rounded-full flex items-center justify-center mb-4 text-purple-400 group-hover:text-purple-300">
                                <i className="ph-bold ph-envelope-simple text-2xl"></i>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-wide">Contact</h3>
                            <p className="text-sm text-gray-400 leading-relaxed">
                                {email}<br />
                                +62 812-3456-7890
                            </p>
                        </div>
                    </div>
                </div>

                <div className="brand-right relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden border border-white/20 group hover-trigger cursor-none">
                    <img
                        src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        alt="Yougency Office"
                        className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transform group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-purple-900/40 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-700"></div>
                    <div className="absolute bottom-6 left-6 right-6 border border-white/20 bg-black/60 backdrop-blur-md p-4 rounded-xl translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                        <p className="text-sm font-bold uppercase tracking-widest text-purple-400">Headquarters</p>
                        <p className="text-lg font-serif italic text-white">Where the magic happens.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BrandInfo;
