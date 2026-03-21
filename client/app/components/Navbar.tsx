"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Sidebar from "./Sidebar";

const navItems = [
  { label: "MENU", href: "/menu" },
  { label: "ABOUT", href: "/about" },
  { label: "BOOK A TABLE", href: "/reservation" },
];

export default function Navbar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="absolute left-4 right-4 top-4 z-20 flex items-center justify-between gap-4 rounded-xl border border-[#EFE7D2]/20 bg-[#0A0B0A] px-4 py-3 backdrop-blur-md sm:left-6 sm:right-6 sm:top-6 sm:px-5 md:left-[50px] md:right-auto md:top-[50px] md:rounded-2xl md:px-8"
      >
        <div className="flex items-center gap-5">
          <button
            type="button"
            aria-label="Open sidebar"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#EFE7D2]/25 bg-black/40 text-[#EFE7D2]/80 transition hover:border-[#EFE7D2]/60 hover:text-[#EFE7D2]"
            onClick={() => setIsSidebarOpen(true)}
          >
            <span className="flex h-3.5 w-4 flex-col justify-between">
              <span className="h-[2px] w-full rounded-full bg-current" />
              <span className="h-[2px] w-full rounded-full bg-current" />
              <span className="h-[2px] w-full rounded-full bg-current" />
            </span>
          </button>
          <div className="text-[12px] font-semibold tracking-[0.35em] text-[#EFE7D2]">
            <Link href={"/"}>QITCHEN</Link>
          </div>
        </div>
        <div className="hidden items-center gap-6 md:flex md:ml-8">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#EFE7D2]/80 transition hover:text-[#EFE7D2]"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="hidden items-center gap-4 text-[10px] font-medium uppercase tracking-[0.3em] text-[#EFE7D2]/80 sm:flex md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="transition hover:text-[#EFE7D2]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </motion.nav>
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </>
  );
}
