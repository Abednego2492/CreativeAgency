
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Navigation, Autoplay } from 'swiper/modules';
import { Play, ArrowRight } from 'lucide-react';

// Import Swiper styles


const portfolioItems = [
    {
        id: 1,
        title: "Neon Dreams",
        category: "Editorial",
        image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 2,
        title: "Future Tech",
        category: "Campaign",
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 3,
        title: "Urban Pulse",
        category: "Social Media",
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 4,
        title: "Abstract Minds",
        category: "Art Direction",
        image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
        id: 5,
        title: "Eco Chic",
        category: "Sustainability",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    }
];

const Carousel3D = () => {
    return (
        <div className="w-full py-20 bg-agency-black text-white overflow-hidden relative">
            <div className="container mx-auto px-4 mb-12 text-center">
                <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter mb-4">
                    Featured <span className="text-agency-purple">Work</span>
                </h2>
                <p className="text-xl max-w-2xl mx-auto opacity-70">
                    A curate selection of our most impactful campaigns and editorial stories.
                </p>
            </div>

            <div className="relative w-full max-w-6xl mx-auto">
                <Swiper
                    effect={'coverflow'}
                    grabCursor={true}
                    centeredSlides={true}
                    slidesPerView={'auto'}
                    coverflowEffect={{
                        rotate: 50,
                        stretch: 0,
                        depth: 100,
                        modifier: 1,
                        slideShadows: true,
                    }}
                    pagination={{ clickable: true }}
                    navigation={true}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
                    className="mySwiper !pb-12"
                    breakpoints={{
                        320: {
                            slidesPerView: 1.2,
                            spaceBetween: 20
                        },
                        640: {
                            slidesPerView: 2,
                            spaceBetween: 30
                        },
                        1024: {
                            slidesPerView: 3,
                            spaceBetween: 40
                        }
                    }}
                >
                    {portfolioItems.map((item) => (
                        <SwiperSlide key={item.id} className="!w-[300px] md:!w-[400px] aspect-[4/5] rounded-xl overflow-hidden group relative border border-white/10 hover:border-agency-purple transition-all duration-300">
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                                <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform duration-300 cursor-pointer">
                                    <Play className="w-6 h-6 text-white ml-1 fill-white" />
                                </div>
                            </div>

                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/80 to-transparent translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <span className="text-xs font-bold uppercase tracking-widest text-agency-purple mb-2 block">
                                    {item.category}
                                </span>
                                <h3 className="text-2xl font-bold leading-tight mb-2">{item.title}</h3>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            <div className="text-center mt-12">
                <a href="#contact" className="inline-flex items-center gap-2 px-8 py-4 bg-agency-purple text-white font-bold uppercase tracking-widest hover:bg-white hover:text-agency-purple transition-all duration-300 rounded-full group">
                    View All Projects
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </a>
            </div>
        </div>
    );
};

export default Carousel3D;
