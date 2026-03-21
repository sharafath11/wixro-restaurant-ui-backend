"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type CardItemProps = {
  title: string;
  imageUrl: string;
  href: string;
};

export default function CardItem({ title, imageUrl, href }: CardItemProps) {
  return (
    <Link href={href} className="block h-full flex-1">
      <motion.div
        whileHover={{ scale: 1.03 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        className="group relative h-[170px] w-full overflow-hidden rounded-2xl border border-[#EFE7D2]/20 bg-black/30 p-4 shadow-lg shadow-black/30 sm:h-[180px] md:h-[150px] lg:h-full"
      >
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

        <div
          className="absolute bottom-3 right-0 flex max-w-[calc(100%-12px)] items-center gap-3 bg-black/90 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#EFE7D2] sm:text-[11px] sm:tracking-widest"
          style={{ height: "44px", borderRadius: "44px 0 0 44px", padding: "0 14px 0 20px" }}
        >
          <span className="truncate">{title}</span>
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#EFE7D2]/50 sm:h-8 sm:w-8">
            →
          </span>
        </div>
      </motion.div>
    </Link>
  );
}
