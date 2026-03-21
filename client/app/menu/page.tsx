"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import FooterMeta from "../components/FooterMeta";
import { menu, type MenuCategoryData, type MenuItemData } from "../data/menuData";
import Navbar from "../components/Navbar";
import { SideOrnament } from "../components/Ornament";

function MenuItem({ item }: { item: MenuItemData }) {
  const hasDescription = Boolean(item.description?.trim());

  return (
    <div className="group rounded-xl px-4 py-5 transition-colors duration-300 hover:bg-white/5">
      <div className="flex items-start gap-4">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#EFE7D21A] bg-white/5">
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            sizes="64px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between gap-4">
            <h4 className="text-base font-semibold text-[#EFE7D2] sm:text-lg">
              {item.name}
            </h4>
            {item.price !== null ? (
              <span className="text-sm font-semibold text-[#EFE7D2]/70 sm:text-base">
                ${item.price.toFixed(2)}
              </span>
            ) : null}
          </div>
          {hasDescription ? (
            <p className="mt-1 text-sm text-[#EFE7D2]/55">{item.description}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function MenuCategory({ category }: { category: MenuCategoryData }) {
  return (
    <section className="space-y-2">
      <div className="pb-3 pt-6">
        <div className="flex flex-wrap items-center justify-center gap-4 text-center">
          <SideOrnament direction="left" />
          <h3 className="text-sm font-semibold tracking-[0.28em] text-[#EFE7D2] sm:tracking-[0.35em]">
            {category.category.toUpperCase()}
          </h3>
          <SideOrnament direction="right" />
        </div>
      </div>
      <div className="space-y-3">
        {category.items.map((item) => (
          <MenuItem key={item.name} item={item} />
        ))}
      </div>
    </section>
  );
}

export default function MenuPage() {
  const heroImage = "/images/menuHeroImage.jpg";

  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="min-h-screen w-full bg-black text-[#EFE7D2]"
    >
      <div className="flex min-h-screen w-full flex-col gap-8 px-4 py-6 sm:px-6 sm:py-8 lg:flex-row lg:gap-10 lg:px-10">
        <section className="w-full space-y-6 lg:w-1/2">
          <div className="relative overflow-hidden rounded-3xl border border-[#EFE7D2]/20 bg-white/5">
            <div className="relative h-[55vh] w-full lg:h-[80vh]">
              <Navbar />
              <Image
                src={heroImage}
                alt="Assorted sushi platter"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-6 left-4 right-4 space-y-2 sm:bottom-8 sm:left-6">
                <h2 className="text-[2.5rem] font-light tracking-[0.16em] text-[#EFE7D2] sm:text-5xl sm:tracking-[0.2em]">
                  MENU
                </h2>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full lg:w-1/2">
          <div
            className="rounded-2xl border border-[#EFE7D21A] bg-[#0a0a0a] p-5 sm:p-6"
            style={{ height: "-webkit-fill-available" }}
          >
            <div className="space-y-10">
              {menu.map((category) => (
                <MenuCategory key={category.category} category={category} />
              ))}
            </div>
          </div>
          <div className="pt-3">
            <FooterMeta />
          </div>
        </section>
      </div>
    </motion.main>
  );
}
