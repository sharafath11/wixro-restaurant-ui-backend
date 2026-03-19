"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type CardItemProps = {
  title: string;
  imageUrl: string;
};

export default function CardItem({ title, imageUrl }: CardItemProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className="group relative h-[170px] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#EFE7D2]/20 bg-black/30 p-4 shadow-lg shadow-black/30 sm:h-[180px] md:h-[150px] lg:h-[190px]"
    >
      <Image
        src={imageUrl}
        alt={title}
        fill
        className="object-cover"
        sizes="(min-width: 1024px) 300px, (min-width: 768px) 240px, 90vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
      <button
        type="button"
        className="absolute -bottom-[10px] right-0 flex items-center justify-between gap-4 whitespace-nowrap bg-black/90 text-[11px] font-semibold uppercase tracking-widest text-[#EFE7D2] transition duration-300 ease-out cursor-pointer"
        style={{ height: "48px", borderRadius: "48px 0 0 48px", padding: "0 16px 0 28px" }}
        aria-label={title}
      >
        <span>{title}</span>
        <span className="-mt-[5px] flex h-8 w-8 items-center justify-center rounded-full border border-[#EFE7D2]/50 text-[#EFE7D2] transition duration-300 ease-out hover:scale-105">
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h12" />
            <path d="m13 6 6 6-6 6" />
          </svg>
        </span>
      </button>
    </motion.div>
  );
}
