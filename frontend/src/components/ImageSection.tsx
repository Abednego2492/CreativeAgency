
import { motion } from 'framer-motion';

// SVG Assets defined as React Components for flexibility
const StrategySVG = () => (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-agency-purple">
        <path d="M32 2L58 17V47L32 62L6 47V17L32 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 22L42 27L32 32L22 27L32 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 17L32 32M58 17L32 32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 62V32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const ProductionSVG = () => (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-agency-purple">
        <rect x="4" y="12" width="56" height="40" rx="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="16" y1="2" x2="16" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="48" y1="2" x2="48" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="32" cy="32" r="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30 28L36 32L30 36V28Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const EditorialSVG = () => (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-agency-purple">
        <path d="M8 8H56V56H8V8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 24H56" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 24V56" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 16H48" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const SocialSVG = () => (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-agency-purple">
        <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 16V32L44 44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M48 16L16 48" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 4" />
    </svg>
);

const services = [
    { id: 1, title: 'Strategy', description: 'Architecting brand narratives.', icon: StrategySVG },
    { id: 2, title: 'Production', description: 'High-fidelity visual content.', icon: ProductionSVG },
    { id: 3, title: 'Editorial', description: 'Journalism meets marketing.', icon: EditorialSVG },
    { id: 4, title: 'Social', description: 'Community engagement at scale.', icon: SocialSVG },
];

const ImageSection = () => {
    return (
        <section className="py-24 bg-white text-agency-black overflow-hidden relative">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-none">
                            We Craft <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-agency-purple to-black">
                                Digital Legacies
                            </span>
                        </h2>
                        <p className="text-xl opacity-80 max-w-lg leading-relaxed">
                            Using a blend of data-driven strategy and raw creative intuition, we build brands that don't just exist—they dominate.
                        </p>

                        <div className="grid grid-cols-2 gap-8 mt-12">
                            {services.map((service) => (
                                <div key={service.id} className="flex flex-col gap-4 group cursor-pointer">
                                    <div className="p-4 border border-agency-black/10 rounded-xl w-fit group-hover:bg-agency-purple group-hover:text-white transition-colors duration-300">
                                        <service.icon />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold uppercase">{service.title}</h3>
                                        <p className="text-sm opacity-60 group-hover:opacity-100 transition-opacity">{service.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Image Composition */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="relative h-[600px] w-full"
                    >
                        {/* Abstract SVG Background */}
                        <svg className="absolute top-0 right-0 w-full h-full opacity-10 animate-pulse text-agency-purple" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="200" cy="200" r="150" fill="currentColor" />
                            <rect x="50" y="50" width="100" height="100" stroke="currentColor" strokeWidth="2" fill="none" />
                        </svg>

                        {/* Main Image */}
                        <div className="absolute inset-0 z-10 m-8 border border-black p-2 bg-white transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                            <img
                                src="https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Creative Workspace"
                                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            />
                        </div>

                        {/* Floating Elements */}
                        <div className="absolute -bottom-4 -left-4 z-20 bg-agency-purple text-white p-6 md:p-8 max-w-xs shadow-xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                            <span className="text-4xl font-bold block mb-2">98%</span>
                            <span className="text-sm uppercase tracking-widest font-bold">Client Retention Rate</span>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default ImageSection;
