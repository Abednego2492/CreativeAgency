import React, { useEffect, useState } from 'react';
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
    const [activeIndex, setActiveIndex] = useState(0);

    const openPopup = (url: string) => {
        const width = 980;
        const height = 760;
        const left = Math.max(0, Math.round((window.screen.width - width) / 2));
        const top = Math.max(0, Math.round((window.screen.height - height) / 2));
        const features = `popup=yes,width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`;
        const child = window.open(url, 'yougency_media_popup', features);
        if (child) child.focus();
    };

    useEffect(() => {
        const resumeVisibleVideos = () => {
            const videos = document.querySelectorAll<HTMLVideoElement>('[data-showcase-video="1"]');
            videos.forEach((v) => {
                if (!v.paused) return;
                const playPromise = v.play();
                if (playPromise && typeof playPromise.catch === 'function') {
                    playPromise.catch(() => {});
                }
            });
        };

        const onVisibility = () => {
            if (document.visibilityState === 'visible') {
                resumeVisibleVideos();
            }
        };

        window.addEventListener('focus', resumeVisibleVideos);
        document.addEventListener('visibilitychange', onVisibility);
        return () => {
            window.removeEventListener('focus', resumeVisibleVideos);
            document.removeEventListener('visibilitychange', onVisibility);
        };
    }, []);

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
                    onSwiper={(swiper) => setActiveIndex(swiper.realIndex || 0)}
                    onSlideChange={(swiper) => setActiveIndex(swiper.realIndex || 0)}
                    className="w-full h-[60vh] md:h-[80vh] px-4"
                >
                    {slides.map((item, i) => {
                        const href = item.link && item.link.trim() ? item.link : undefined;
                        const distance = Math.abs(i - activeIndex);
                        const circularDistance = Math.min(distance, Math.max(0, slides.length - distance));
                        const shouldLoadVideo = !!item.video && circularDistance <= 1;
                        const slideBody = (
                            <>
                                {shouldLoadVideo ? (
                                    <video
                                        data-showcase-video="1"
                                        src={item.video}
                                        poster={item.thumb || undefined}
                                        autoPlay
                                        muted
                                        loop
                                        playsInline
                                        preload="metadata"
                                        className="w-full h-full object-cover"
                                    />
                                ) : item.thumb ? (
                                    <img
                                        src={item.thumb}
                                        alt={`Project ${i + 1}`}
                                        loading="lazy"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-black via-zinc-900 to-purple-950" />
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
                                    <a
                                        href={href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="block w-full h-full"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            openPopup(href);
                                        }}
                                    >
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
