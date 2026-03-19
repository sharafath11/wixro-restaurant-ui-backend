"use client";

import Image from "next/image";

type ImageCardProps = {
  title: string;
  imageUrl: string;
};

export default function ImageCard({ title, imageUrl }: ImageCardProps) {
  return (
    <div className="group relative h-[220px] w-full overflow-hidden rounded-2xl">
      <Image
        src={imageUrl}
        alt={title}
        fill
        className="object-cover"
        sizes="(min-width: 1024px) 420px, (min-width: 768px) 360px, 90vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

      <div className="absolute bottom-6 right-0 translate-x-4 transition-transform duration-300 ease-out group-hover:translate-x-6">
        <div className="relative flex items-center">
          <div
            className="relative bg-black px-6 py-3 pr-12 font-serif text-[13px] uppercase tracking-widest text-[#EFE7D2] [mask-image:radial-gradient(circle_18px_at_100%_50%,transparent_0_18px,#000_19px)] [-webkit-mask-image:radial-gradient(circle_18px_at_100%_50%,transparent_0_18px,#000_19px)]"
            aria-hidden="true"
          >
            {title}
          </div>
          <button
            type="button"
            className="absolute right-0 flex h-9 w-9 translate-x-1/2 items-center justify-center rounded-full border border-[#EFE7D2]/80 text-sm text-[#EFE7D2] transition duration-200 ease-out group-hover:translate-x-[55%]"
            aria-label={`${title} arrow`}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
