import React from 'react';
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
  {
    customer_name: 'Client C',
    rating: 5,
    comment: 'Strong creative direction and smooth collaboration.',
    product_name: 'Social Campaign',
    product_thumb: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80',
  },
];

const Testimonials3D = ({ items }: Props) => {
  const data = (items && items.length > 0 ? items : fallbackItems).slice(0, 10);
  const primary = data.slice(0, Math.ceil(data.length / 2));
  const secondary = data.slice(Math.ceil(data.length / 2));

  const renderOrbitCard = (item: TestimonyItem, idx: number, radius: number, ring: 'a' | 'b') => {
    const list = ring === 'a' ? primary : secondary.length > 0 ? secondary : primary;
    const angle = (idx / Math.max(1, list.length)) * 360;

    return (
      <div
        key={`${ring}-${idx}`}
        className={`orbit-card orbit-card-${ring} absolute left-1/2 top-1/2`}
        style={{
          transform: `rotate(${angle}deg) translateX(${radius}px) rotate(${-angle}deg)`,
        }}
      >
        <div className="w-[220px] md:w-[260px] rounded-2xl border border-white/15 bg-black/55 backdrop-blur-md overflow-hidden shadow-[0_14px_35px_rgba(124,58,237,0.25)]">
          <div className="h-24 md:h-28 w-full">
            <img
              src={item.product_thumb || 'https://images.unsplash.com/photo-1621619856624-42fd193a0661?w=500&q=80'}
              alt={item.product_name || 'Project'}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-3 md:p-4">
            <div className="flex items-center justify-between mb-1">
              <p className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-white truncate">{item.customer_name || 'Anonymous'}</p>
              <p className="text-[10px] text-yellow-400 font-bold">{'★'.repeat(Math.max(1, Math.min(5, Number(item.rating || 5))))}</p>
            </div>
            <p className="text-[9px] uppercase tracking-widest text-purple-400 mb-2">{item.product_name || '-'}</p>
            <p className="text-[10px] md:text-xs text-gray-200 leading-relaxed line-clamp-2">"{item.comment || '-'}"</p>
            {item.submission_note ? (
              <p className="text-[9px] uppercase tracking-widest text-gray-500 mt-2">{item.submission_note}</p>
            ) : null}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="motion-enter-testimony py-24 bg-black border-b border-white/10 overflow-hidden">
      <style>{`
        @keyframes orbit-rotate-a {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes orbit-rotate-b {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .orbit-ring-a {
          animation: orbit-rotate-a 36s linear infinite;
        }
        .orbit-ring-b {
          animation: orbit-rotate-b 44s linear infinite;
        }
        .orbit-card-a {
          animation: orbit-rotate-b 36s linear infinite;
        }
        .orbit-card-b {
          animation: orbit-rotate-a 44s linear infinite;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 mb-10 text-center">
        <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter text-white">
          Client <span className="text-purple-500">Testimony</span>
        </h2>
        <p className="text-xs uppercase tracking-widest text-gray-500 mt-3">Orbiting highlights from completed projects</p>
      </div>

      <div className="relative h-[580px] md:h-[680px]">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[340px] h-[340px] md:w-[420px] md:h-[420px] rounded-full border border-white/10 bg-[radial-gradient(circle_at_30%_30%,rgba(124,58,237,0.26),rgba(6,182,212,0.08),rgba(0,0,0,0.65))] shadow-[0_0_80px_rgba(124,58,237,0.25)]" />
        </div>

        <div className="absolute inset-0 perspective-[1200px]">
          <div className="orbit-ring-a absolute left-1/2 top-1/2 w-[1px] h-[1px] [transform-style:preserve-3d]">
            {primary.map((item, idx) => renderOrbitCard(item, idx, 220, 'a'))}
          </div>
          <div className="orbit-ring-b absolute left-1/2 top-1/2 w-[1px] h-[1px] [transform-style:preserve-3d] opacity-95">
            {(secondary.length > 0 ? secondary : primary).map((item, idx) => renderOrbitCard(item, idx, 150, 'b'))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials3D;
