import Image from "next/image";
import Link from "next/link";
import { blogData } from "../data/blogData";
import FooterMeta from "../components/FooterMeta";
import { SideOrnament } from "../components/Ornament";
import Navbar from "../components/Navbar";

export default function BlogPage() {
  const blogHeroImg = "/images/blog/blog-hero.jpg";
  return (
    <main className="min-h-screen bg-[#0b0b0b] px-4 py-6 text-[#EFE7D2] lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:min-h-[calc(100vh-48px)]">
        {/* LEFT - HERO */}
        <div className="relative rounded-2xl overflow-hidden">
          <Image src={blogHeroImg} alt="Blog" fill className="object-cover" />

          {/* overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />

          {/* NAV */}
          <Navbar />

          {/* BLOG TITLE */}
          <div className="absolute bottom-8 left-8">
            <h1 className="text-[64px] leading-none font-light tracking-wide">
              BLOG
            </h1>
          </div>
        </div>

        {/* RIGHT - BLOG LIST */}
        <div className="flex flex-col">
          <div
            className="rounded-2xl border border-[#EFE7D21A] p-6 flex flex-col"
            style={{ height: "-webkit-fill-available" }}
          >
            {/* HEADER */}
            <div className="mb-8 flex items-center justify-between gap-4">
              <SideOrnament direction="left" />
              <div className="text-center">
                <p className="text-[12px] tracking-[0.4em] text-[#EFE7D2]/70">
                  BEHIND THE SCENES
                </p>
                <p className="text-[12px] tracking-[0.4em] text-[#EFE7D2]/70">
                  & LATEST NEWS
                </p>
              </div>
              <SideOrnament direction="right" />
            </div>

            {/* LIST */}
            <div className="flex flex-col gap-6 overflow-y-auto pr-2">
              {blogData.map((item, i) => (
                <Link
                  key={i}
                  href={`/blog/${item.slug}`}
                  className="flex gap-4 group cursor-pointer transition"
                >
                  {/* IMAGE */}
                  <div className="relative w-[80px] h-[80px] rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* TEXT */}
                  <div className="flex flex-col justify-between">
                    <div className="flex items-center gap-2">
                      <SideOrnament direction="left" />
                      <span className="text-[9px] tracking-[0.3em] text-[#EFE7D2]/40">
                        {item.date}
                      </span>
                      <SideOrnament direction="right" />
                    </div>

                    <h3 className="text-[13px] leading-snug font-medium group-hover:text-white transition">
                      {item.title}
                    </h3>

                    <p className="text-[11px] text-[#EFE7D2]/50 leading-snug line-clamp-2">
                      {item.desc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <FooterMeta />
          </div>
        </div>
      </div>
    </main>
  );
}
