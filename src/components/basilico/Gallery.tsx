'use client';

import Image from 'next/image';

const GALLERY_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=800&auto=format&fit=crop',
    alt: 'Dry-aged Wagyu ribeye sear',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop',
    alt: 'Fine dining plating precision',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=800&auto=format&fit=crop',
    alt: 'Vintage wine cellar selection',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800&auto=format&fit=crop',
    alt: 'Seasonal artisan starter',
    span: 'md:col-span-2',
  },
];

export function Gallery() {
  return (
    <section id="basilico-gallery" className="w-full py-24 bg-[#070707]">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="mb-12">
          <span className="text-xs font-light uppercase tracking-[0.28em] text-[#D9A35F]">
            Visual Story
          </span>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-white">
            Ambiance &amp; Craft
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[200px] gap-4">
          {GALLERY_IMAGES.map((item, idx) => (
            <div
              key={idx}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 ${item.span}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
