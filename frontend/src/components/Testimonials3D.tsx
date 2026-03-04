import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import type { TestimonyItem } from '../lib/landing-config';

type Props = {
  items?: TestimonyItem[];
};

const fallbackItems: TestimonyItem[] = [
  {
    customer_name: 'Client A',
    rating: 5,
    comment: 'Excellent production quality and fast turnaround.',
    product_name: 'UGC Package',
    product_thumb: 'https://images.unsplash.com/photo-1516245834210-c4c142787335?w=500&q=80',
  },
  {
    customer_name: 'Client B',
    rating: 5,
    comment: 'The final result exceeded our expectation.',
    product_name: 'Cinematic Brand Story',
    product_thumb: 'https://images.unsplash.com/photo-1621619856624-42fd193a0661?w=500&q=80',
  },
];

const Testimonials3D = ({ items }: Props) => {
  const data = (items && items.length > 0 ? items : fallbackItems).slice(0, 10);
  return (
    <section className="py-24 bg-black border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 mb-10 text-center">
        <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter text-white">
          Client <span className="text-purple-500">Testimony</span>
        </h2>
        <p className="text-xs uppercase tracking-widest text-gray-500 mt-3">Real comments from completed projects</p>
      </div>

      <Swiper
        effect={'coverflow'}
        centeredSlides={true}
        slidesPerView={'auto'}
        grabCursor={true}
        loop={data.length > 2}
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        coverflowEffect={{
          rotate: 22,
          stretch: 0,
          depth: 140,
          modifier: 1.3,
          slideShadows: false,
        }}
        modules={[EffectCoverflow, Autoplay]}
        className="w-full px-4"
      >
        {data.map((item, idx) => (
          <SwiperSlide key={idx} className="!w-[310px] md:!w-[420px] pb-8">
            <div className="relative rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md overflow-hidden">
              <div className="h-36 w-full">
                <img
                  src={item.product_thumb || 'https://images.unsplash.com/photo-1621619856624-42fd193a0661?w=500&q=80'}
                  alt={item.product_name || 'Project'}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-bold uppercase tracking-widest text-white truncate">{item.customer_name || 'Anonymous'}</p>
                  <p className="text-xs text-yellow-400 font-bold">{'★'.repeat(Math.max(1, Math.min(5, Number(item.rating || 5))))}</p>
                </div>
                <p className="text-[10px] uppercase tracking-widest text-purple-400 mb-3">{item.product_name || '-'}</p>
                <p className="text-sm text-gray-200 leading-relaxed">"{item.comment || '-'}"</p>
                {item.submission_note ? (
                  <p className="text-[10px] uppercase tracking-widest text-gray-500 mt-3">{item.submission_note}</p>
                ) : null}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testimonials3D;
