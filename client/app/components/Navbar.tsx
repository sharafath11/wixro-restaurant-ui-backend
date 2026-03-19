"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Sidebar from "./Sidebar";

const navItems = ["MENU", "ABOUT", "BOOK A TABLE"];

export default function Navbar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="absolute left-[50px] right-2 top-[50px] z-20 flex items-center justify-between rounded-xl border border-white/10 bg-black/45 px-4 py-3 backdrop-blur-md md:left-[50px] md:right-auto md:top-[50px] md:rounded-2xl md:px-6"
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Open sidebar"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white/80 transition hover:border-white/30 hover:text-white"
            onClick={() => setIsSidebarOpen(true)}
          >
            <span className="flex h-3.5 w-4 flex-col justify-between">
              <span className="h-[2px] w-full rounded-full bg-current" />
              <span className="h-[2px] w-full rounded-full bg-current" />
              <span className="h-[2px] w-full rounded-full bg-current" />
            </span>
          </button>
          <div className="text-[12px] font-semibold tracking-[0.35em] text-white/90">
            QITCHEN
          </div>
        </div>
        <div className="hidden items-center gap-4 md:flex">
          {navItems.map((item) => (
            <button
              key={item}
              type="button"
              className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/80 transition hover:text-white"
            >
              {item}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.3em] text-white/80 md:hidden">
          {navItems.map((item) => (
            <button
              key={item}
              type="button"
              className="transition hover:text-white"
            >
              {item}
            </button>
          ))}
        </div>
      </motion.nav>
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </>
  );
}
