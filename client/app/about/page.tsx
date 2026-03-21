import Image from "next/image";
import FooterMeta from "../components/FooterMeta";
import { SideOrnament } from "../components/Ornament";
import Navbar from "../components/Navbar";

export default function AboutPage() {
  const img = "/images/about-hero.jpg";
  const aboutImage1 = "/images/about-image-1.jpg";
  const aboutImage2 = "/images/about-image-2.jpg";

  return (
    <main className="min-h-screen w-full bg-black text-[#EFE7D2]">
      <div className="px-4 py-5 lg:px-8 lg:py-6">
        <section className="grid min-h-[calc(100vh-48px)] gap-5 lg:grid-cols-[50%_45%]">
          {/* LEFT HERO */}
          <section className="relative h-[55vh] w-full overflow-hidden rounded-2xl border border-[#EFE7D226] lg:h-auto">
            <Image
              src={img}
              alt="Sushi preparation"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover scale-[1.02]"
            />

            {/* overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />

            {/* navbar */}
            <div className="absolute top-0 left-0 w-full px-4 py-4 sm:px-6 sm:py-5">
              <Navbar />
            </div>

            {/* ABOUT text */}
            <div className="absolute bottom-5 left-4 right-4 sm:bottom-6 sm:left-6">
              <h1 className="text-[2.75rem] font-light tracking-[0.18em] sm:text-[64px] lg:text-[72px]">
                ABOUT
              </h1>
            </div>
          </section>

          {/* RIGHT PANEL */}
          <section className="flex w-full flex-col">
            <div
              className="rounded-2xl border border-[#EFE7D226] bg-[#0a0a0a] px-5 py-6 lg:px-10"
              style={{ height: "-webkit-fill-available" }}
            >
              <div className="grid gap-3">
              {/* TOP SECTION */}
                <div className="grid gap-3 lg:grid-cols-[1.15fr_0.85fr]">
                {/* TEXT */}
                  <div className="flex flex-col gap-3 rounded-2xl border border-[#EFE7D21A] bg-[#0b0b0b] p-5">
                  <h2 className="text-[17px] leading-[1.3] tracking-[0.14em] text-[#EFE7D2]/90 sm:text-[18px] sm:tracking-[0.16em]">
                    SUSHI ARTISTRY <br /> REDEFINED
                  </h2>

                  <p className="max-w-full text-[13px] leading-[1.85] text-[#EFE7D2]/55 sm:max-w-[90%]">
                    Where culinary craftsmanship meets modern elegance. Indulge
                    in the finest sushi, expertly curated to elevate your dining
                    experience.
                  </p>
                </div>

                {/* IMAGE */}
                  <div className="relative h-[190px] overflow-hidden rounded-2xl border border-[#EFE7D21A]">
                  <Image
                    src={aboutImage1}
                    alt="Restaurant interior"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* AWARDS */}
                <div className="grid gap-3 sm:grid-cols-3">
                {[
                  {
                    label: "TRIP ADVISOR",
                    sub: "BEST STEAK HOUSE",
                    loc: "PRAGUE",
                  },
                  {
                    label: "MICHELIN GUIDE",
                    sub: "BEST STEAK HOUSE",
                    loc: "PRAGUE",
                  },
                  {
                    label: "STAR DINING",
                    sub: "BEST STEAK HOUSE",
                    loc: "PRAGUE",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="relative overflow-hidden rounded-2xl border border-[#EFE7D21A] bg-[#0b0b0b] py-4 text-center"
                  >
                    {/* subtle glow (same as before) */}
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.06),transparent_60%)] opacity-40" />

                    <div className="relative z-10 flex flex-col items-center gap-2">
                      {/* stars */}
                      <div className="text-[11px] tracking-[0.45em] text-[#F5F2EAB2]">
                        ★★★★★
                      </div>

                      {/* title */}
                      <p className="text-[10px] tracking-[0.32em] text-[#F5F2EAB2]">
                        {item.label}
                      </p>

                      {/* subtitle */}
                      <p className="text-[9px] tracking-[0.28em] text-[#F5F2EAB2]/70">
                        {item.sub}
                      </p>

                      {/* location */}
                      <p className="text-[8px] tracking-[0.3em] text-[#F5F2EAB2]/50">
                        {item.loc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* LOWER SECTION */}
                <div className="grid gap-3 lg:grid-cols-2">
                {/* IMAGE */}
                  <div className="relative h-[150px] overflow-hidden rounded-xl border border-[#EFE7D21A] lg:h-auto">
                  <Image
                    src={aboutImage2}
                    alt="Chef cooking"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover scale-[1.03]"
                  />
                </div>

                {/* STORY */}
                  <div className="flex flex-col justify-center rounded-xl border border-[#EFE7D21A] bg-[#0d0d0d] px-5 py-5 text-center">
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <SideOrnament
                      direction="left"
                      diamondClassName="border-[#EFE7D21A]"
                      lineClassName="bg-[#EFE7D21A]"
                    />
                    <p className="text-[10px] tracking-[0.35em] text-[#EFE7D2]/60">
                      OUR STORY
                    </p>
                    <SideOrnament
                      direction="right"
                      diamondClassName="border-[#EFE7D21A]"
                      lineClassName="bg-[#EFE7D21A]"
                    />
                  </div>

                  <p className="mt-4 max-w-[320px] text-[12px] leading-[1.8] text-[#EFE7D2]/50 mx-auto">
                    Founded with a passion for culinary excellence, Qitchen&apos;s
                    journey began in Prague and evolved into a destination for
                    sushi enthusiasts, defined by craft and modern gastronomy.
                  </p>
                </div>
              </div>

              </div>
            </div>
            <div className="mt-3">
              <FooterMeta />
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}
