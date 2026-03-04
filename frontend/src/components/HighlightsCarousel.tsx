import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

type ShowcaseItem = { video?: string; link?: string; thumb?: string };
type HighlightsCarouselProps = { items?: ShowcaseItem[] };

const fallbackVideos = [
    'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
];

const HighlightsCarousel = ({ items }: HighlightsCarouselProps) => {
    const slides = (items && items.length > 0 ? items : fallbackVideos.map((video) => ({ video })))
        .filter((x) => !!x.video || !!x.thumb);
    return (
        <section className="py-24 bg-black overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
                <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-widest text-white">
                    Highlights <span className="text-purple-600 block">3D Showcase</span>
                </h2>
            </div>

            <div className="w-full">
                <Swiper
                    effect={'coverflow'}
                    grabCursor={true}
                    centeredSlides={true}
                    slidesPerView={'auto'}
                    coverflowEffect={{
                        rotate: 40,
                        stretch: 0,
                        depth: 250,
                        modifier: 1,
                        slideShadows: true,
                    }}
                    loop={true}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    modules={[EffectCoverflow, Autoplay, Pagination]}
                    pagination={{ clickable: true }}
                    className="w-full h-[60vh] md:h-[80vh] px-4"
                >
                    {slides.map((item, i) => {
                        const href = item.link && item.link.trim() ? item.link : undefined;
                        const slideBody = (
                            <>
                                {item.video ? (
                                    <video
                                        src={item.video}
                                        poster={item.thumb || undefined}
                                        autoPlay
                                        muted
                                        loop
                                        playsInline
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <img
                                        src={item.thumb}
                                        alt={`Project ${i + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                )}
                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent p-6 pointer-events-none pb-10">
                                    <h3 className="text-2xl font-bold uppercase text-white">Project {i + 1}</h3>
                                    <p className="text-purple-400 text-xs tracking-widest uppercase mt-1">Video Category</p>
                                </div>
                            </>
                        );

                        return (
                            <SwiperSlide key={i} className="w-[280px] md:w-[350px] aspect-[9/16] rounded-3xl overflow-hidden border border-white/20 hover:border-purple-600 transition-colors bg-white/5">
                                {href ? (
                                    <a href={href} target="_blank" rel="noreferrer" className="block w-full h-full">
                                        {slideBody}
                                    </a>
                                ) : (
                                    slideBody
                                )}
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
            </div>
        </section>
    );
};

export default HighlightsCarousel;
