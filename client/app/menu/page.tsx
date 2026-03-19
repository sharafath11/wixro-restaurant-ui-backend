"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";

import { menu, type MenuCategoryData, type MenuItemData } from "../data/menuData";
import Navbar from "../components/Navbar";

function MenuItem({ item }: { item: MenuItemData }) {
  const hasDescription = Boolean(item.description?.trim());

  return (
    <div className="group rounded-xl border-b border-[#EFE7D2]/20 px-2 py-5 transition-colors duration-300 hover:bg-white/5">
      <div className="flex items-start gap-4">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#EFE7D2]/20 bg-white/5">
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
       
        <div className="flex items-center justify-center gap-4 text-center">
          <svg
            viewBox="0 0 60 10"
            className="h-3 w-12 text-[#EFE7D2]/45"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M58 5H4" />
            <path d="M10 1 4 5l6 4" />
          </svg>
          <h3 className="text-sm font-semibold tracking-[0.35em] text-[#EFE7D2]">
            {category.category.toUpperCase()}
          </h3>
          <svg
            viewBox="0 0 60 10"
            className="h-3 w-12 text-[#EFE7D2]/45"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M2 5h54" />
            <path d="m50 1 8 4-8 4" />
          </svg>
        </div>
      </div>
      <div>
        {category.items.map((item) => (
          <MenuItem key={item.name} item={item} />
        ))}
      </div>
    </section>
  );
}

export default function MenuPage() {
  const heroImage = "/images/menuHeroImage.jpg";
  const [activeCategory, setActiveCategory] = useState(menu[0]?.category ?? "");
  const filteredMenu = useMemo(
    () => menu.filter((category) => category.category === activeCategory),
    [activeCategory]
  );

  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="min-h-screen w-full bg-black text-[#EFE7D2]"
    >
      <div className="flex min-h-screen w-full flex-col gap-8 px-6 py-8 lg:flex-row lg:gap-10 lg:px-10">
      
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
              <div className="absolute bottom-8 left-6 space-y-2">
                <h2 className="text-4xl font-light tracking-[0.2em] text-[#EFE7D2] sm:text-5xl">
                  {activeCategory || "MENU"}
                </h2>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full lg:w-1/2">
          <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
            {menu.map((category) => (
              <button
                key={category.category}
                type="button"
                onClick={() => setActiveCategory(category.category)}
                className={`rounded-full border px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] transition ${
                  activeCategory === category.category
                    ? "border-[#EFE7D2]/80 text-[#EFE7D2]"
                    : "border-[#EFE7D2]/25 text-[#EFE7D2]/70 hover:border-[#EFE7D2]/60 hover:text-[#EFE7D2]"
                }`}
              >
                {category.category}
              </button>
            ))}
          </div>
          <div className="space-y-10">
            {filteredMenu.map((category) => (
              <MenuCategory key={category.category} category={category} />
            ))}
          </div>
        </section>
      </div>
    </motion.main>
  );
}
