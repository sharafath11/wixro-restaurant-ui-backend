import Image from "next/image";
import Navbar from "../components/Navbar";

export default function AboutPage() {
  const img = "/images/about-hero.jpg";
  const aboutImage1 = "/images/about-image-1.jpg";
  const aboutImage2 = "/images/about-image-2.jpg";

  return (
    <main className="min-h-screen bg-black text-[#EFE7D2]">
      <div className="px-4 py-6 lg:px-8 lg:py-8">
        {/* MAIN GRID */}
        <section className="grid min-h-[calc(100vh-64px)] gap-6 lg:grid-cols-[50%_45%]">
          {/* LEFT HERO */}
          <div className="relative h-[75vh] min-h-[560px] overflow-hidden rounded-2xl border border-[#EFE7D21A] lg:h-full">
            <Image
              src={img}
              alt="Sushi preparation"
              fill
              priority
              className="object-cover scale-[1.02]"
            />

            {/* overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />

            {/* navbar */}
            <div className="absolute top-0 left-0 w-full px-6 py-5">
              <Navbar />
            </div>

            {/* ABOUT text */}
            <div className="absolute bottom-6 left-6">
              <h1 className="text-[58px] font-light tracking-[0.2em] sm:text-[64px] lg:text-[72px]">
                ABOUT
              </h1>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="h-full rounded-2xl border border-[#EFE7D21A] bg-[#0a0a0a] p-6">
            <div className="grid gap-4">
              {/* TOP SECTION */}
              <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
                {/* TEXT */}
                <div className="rounded-2xl border border-[#EFE7D21A] bg-[#0b0b0b] p-6 flex flex-col gap-4">
                  <h2 className="text-[18px] leading-[1.3] tracking-[0.16em] text-[#EFE7D2]/90">
                    SUSHI ARTISTRY <br /> REDEFINED
                  </h2>

                  <p className="text-[13px] leading-[1.85] text-[#EFE7D2]/55 max-w-[90%]">
                    Where culinary craftsmanship meets modern elegance. Indulge
                    in the finest sushi, expertly curated to elevate your dining
                    experience.
                  </p>
                </div>

                {/* IMAGE */}
                <div className="relative h-[220px] overflow-hidden rounded-2xl border border-[#EFE7D21A]">
                  <Image
                    src={aboutImage1}
                    alt="Restaurant interior"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* AWARDS */}
              <div className="grid gap-4 sm:grid-cols-3">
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
                    className="relative rounded-2xl border border-[#EFE7D21A] bg-[#0b0b0b] py-5 text-center overflow-hidden"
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
              <div className="grid gap-4 lg:grid-cols-2">
                {/* IMAGE */}
                <div className="relative h-[200px] overflow-hidden rounded-xl border border-[#EFE7D21A] lg:h-auto">
                  <Image
                    src={aboutImage2}
                    alt="Chef cooking"
                    fill
                    className="object-cover scale-[1.03]"
                  />
                </div>

                {/* STORY */}
                <div className="flex flex-col justify-center rounded-xl border border-[#EFE7D21A] bg-[#0d0d0d] px-5 py-6 text-center">
                  <div className="flex items-center justify-center gap-3">
                    <div className="flex items-center gap-0">
                      <div className="h-2.5 w-2.5 rotate-45 border border-[#EFE7D21A]" />
                      <div className="h-px w-10 bg-[#EFE7D21A]" />
                    </div>
                    <p className="text-[10px] tracking-[0.35em] text-[#EFE7D2]/60">
                      OUR STORY
                    </p>
                    <div className="flex items-center gap-0">
                      <div className="h-px w-10 bg-[#EFE7D21A]" />
                      <div className="h-2.5 w-2.5 rotate-45 border border-[#EFE7D21A]" />
                    </div>
                  </div>

                  <p className="mt-4 max-w-[320px] text-[12px] leading-[1.8] text-[#EFE7D2]/50 mx-auto">
                    Founded with a passion for culinary excellence, Qitchen's
                    journey began in the heart of Prague. Over years, it evolved
                    into a haven for sushi enthusiasts, celebrated for its
                    artful mastery and devotion to redefining gastronomy.
                  </p>
                </div>
              </div>

              {/* FOOTER META */}
              <div className="flex justify-center mt-6">
  <div className="flex items-center gap-6 px-6 py-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[10px] tracking-[0.35em] text-[#EFE7D2]/50">
    
    <span className="whitespace-nowrap">By Pavel Gola</span>
    
    <span className="w-[3px] h-[3px] rounded-full bg-[#EFE7D2]/30"></span>
    
    <span className="whitespace-nowrap">Licensing</span>
    
    <span className="w-[3px] h-[3px] rounded-full bg-[#EFE7D2]/30"></span>
    
    <span className="whitespace-nowrap">Styleguide</span>

  </div>
</div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
