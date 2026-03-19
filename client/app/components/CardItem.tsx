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
      className="group relative h-[170px] w-full cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-black/30 shadow-lg shadow-black/30 sm:h-[180px] md:h-[150px] lg:h-[190px]"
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
        className="absolute bottom-0 right-0 flex items-center justify-center whitespace-nowrap bg-black/90 text-[11px] font-semibold tracking-[0.3em] text-white/95"
        style={{ height: "48px", borderRadius: "48px 0 0 48px", padding: "0 28px" }}
        aria-label={title}
      >
        {title}
      </button>
    </motion.div>
  );
}
