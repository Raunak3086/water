import Image from 'next/image';

interface ImageCarouselProps {
  images: string[];
}

export default function ImageCarousel({ images }: ImageCarouselProps) {
  // We duplicate the images to create an infinite loop effect
  const loopImages = [...images, ...images];

  return (
    <div className="w-full overflow-hidden relative py-12 bg-[#F9F7F3] flex flex-col items-center">
      
      {/* Container for the animated track */}
      <div className="group flex overflow-hidden">
        <div className="flex w-max animate-infinite-scroll group-hover:[animation-play-state:paused] gap-4 sm:gap-6 px-4">
          {loopImages.map((src, idx) => {
            // Add varied sizing to mimic the user's reference image
            const heights = ['h-64', 'h-52', 'h-72', 'h-48', 'h-60', 'h-80'];
            const heightClass = heights[idx % heights.length];
            const isEven = idx % 2 === 0;

            return (
              <div 
                key={`${src}-${idx}`} 
                className={`relative flex-shrink-0 rounded-2xl overflow-hidden shadow-md transition-transform duration-300 hover:scale-[1.02] ${heightClass} w-48 sm:w-60 md:w-72`}
                style={{
                  marginTop: isEven ? '2rem' : '0', // stagger effect
                }}
              >
                <Image
                  src={src}
                  alt={`Gallery image ${idx}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
