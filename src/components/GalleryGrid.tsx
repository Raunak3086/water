import Image from 'next/image';
import { GALLERY_ITEMS } from '@/data/seoData';

export default function GalleryGrid() {
  const loopImages = [...GALLERY_ITEMS, ...GALLERY_ITEMS];

  return (
    <section
      className="bg-blue-50/40 py-12 md:px-4 sm:px-6 lg:px-8"
      aria-label="Recent RO Installations and Repair Shop Work in Aurangabad"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Our Recent RO Installations &amp; Repair Shop Work in Aurangabad
          </h2>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto text-sm md:text-base">
            Real residential RO purifiers, whole-home water softeners, and commercial RO plants installed &amp; serviced across Aurangabad, Bihar.
          </p>
        </div>

        {/* Desktop View: Masonry Layout */}
        <div className="hidden md:block columns-3 lg:columns-4 gap-4 space-y-4">
          {GALLERY_ITEMS.map((item, index) => (
            <div
              key={item.src}
              className="relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 break-inside-avoid bg-white"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={600}
                height={450}
                sizes="(max-width: 1024px) 33vw, 25vw"
                style={{ width: '100%', height: 'auto' }}
                loading={index < 4 ? 'eager' : 'lazy'}
                className="hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>

        {/* Mobile View: Horizontal Infinite Scrolling */}
        <div className="block md:hidden overflow-hidden relative group py-2">
          <div className="flex w-max animate-infinite-scroll group-hover:[animation-play-state:paused] gap-3 px-3">
            {loopImages.map((item, index) => (
              <div
                key={`${item.src}-${index}`}
                className="relative flex-shrink-0 rounded-xl overflow-hidden shadow-md bg-white"
                style={{ height: '140px', width: '190px' }}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="190px"
                  loading="lazy"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
