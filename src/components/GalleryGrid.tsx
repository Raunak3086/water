import Image from 'next/image';

export default function GalleryGrid() {
  const images = [
    '/gallery/WhatsApp Image 2026-09-26 at 17.12.02.jpeg',
    '/gallery/WhatsApp Image 2026-09-26 at 17.12.03 (1).jpeg',
    '/gallery/WhatsApp Image 2026-09-26 at 17.12.03 (2).jpeg',
    '/gallery/WhatsApp Image 2026-09-26 at 17.12.03.jpeg',
    '/gallery/WhatsApp Image 2026-09-26 at 17.12.04 (1).jpeg',
    '/gallery/WhatsApp Image 2026-09-26 at 17.12.04 (2).jpeg',
    '/gallery/WhatsApp Image 2026-09-26 at 17.12.04.jpeg',
    '/gallery/WhatsApp Image 2026-09-26 at 17.12.05 (1).jpeg',
    '/gallery/WhatsApp Image 2026-09-26 at 17.12.05.jpeg',
  ];
  const loopImages = [...images, ...images];

  return (
    <section className="bg-blue-50/30 py-8 md:px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Desktop View: Masonry Layout */}
        <div className="hidden md:block columns-3 lg:columns-4 gap-4 space-y-4">
          {images.map((src, index) => (
            <div 
              key={index} 
              className="relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 break-inside-avoid"
            >
              <Image 
                src={src} 
                alt={`Gallery ${index + 1}`} 
                width={0}
                height={0}
                sizes="(max-width: 1024px) 33vw, 25vw"
                style={{ width: '100%', height: 'auto' }}
                className="hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>

        {/* Mobile View: Horizontal Infinite Scrolling */}
        <div className="block md:hidden overflow-hidden relative group py-2">
          <div className="flex w-max animate-infinite-scroll group-hover:[animation-play-state:paused] gap-3 px-3">
            {loopImages.map((src, index) => (
              <div 
                key={index} 
                className="relative flex-shrink-0 rounded-xl overflow-hidden shadow-md"
                style={{ height: '140px' }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`Gallery ${index + 1}`}
                  className="h-full w-auto object-contain hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
