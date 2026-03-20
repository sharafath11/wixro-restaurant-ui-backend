import Image from "next/image";
import FooterMeta from "../components/FooterMeta";
import Navbar from "../components/Navbar";
import { SideOrnament } from "../components/Ornament";

const heroImage = "/images/book-a-table.jpg";

export default function ReservationPage() {
  return (
    <main className="min-h-screen w-full bg-black text-[#EFE7D2]">
      <div className="flex min-h-screen w-full flex-col gap-5 bg-black px-4 py-6 sm:px-6 sm:py-8 lg:flex-row lg:gap-6 lg:px-8">
        <section className="relative h-[55vh] w-full overflow-hidden rounded-2xl border border-[#EFE7D226] lg:h-auto lg:w-1/2">
          <Navbar />
          <Image
            src={heroImage}
            alt="Book a table"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className=""
          />
          <div className="absolute inset-0 bg-black/35" />
          <div className="absolute bottom-8 left-6 sm:left-8">
            <h2 className="font-serif text-4xl font-medium tracking-[0.18em] text-[#EFE7D2] sm:text-5xl">
              BOOK
            </h2>
            <h2 className="font-serif text-4xl font-medium tracking-[0.18em] text-[#EFE7D2] sm:text-5xl">
              A TABLE
            </h2>
          </div>
        </section>

        <section className="flex w-full flex-col lg:w-1/2">
          <div
            className="relative flex items-stretch justify-center overflow-hidden rounded-2xl border border-[#EFE7D226] bg-[#0a0a0a] px-6 py-10 lg:px-12"
            style={{ height: "-webkit-fill-available" }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_60%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,_rgba(255,255,255,0.04),_transparent_45%)]" />

            <div className="relative flex h-full w-full max-w-md flex-col items-center">
              <div className="mt-2 w-full">
              <div className="space-y-3 text-center">
                <div className="flex items-center justify-center gap-4">
                  <SideOrnament
                    direction="left"
                    diamondSizeClassName="h-3 w-3"
                    lineWidthClassName="w-16"
                  />
                  <h1 className="font-serif text-2xl tracking-[0.3em] text-[#EFE7D2]">
                    RESERVATION
                  </h1>
                  <SideOrnament
                    direction="right"
                    diamondSizeClassName="h-3 w-3"
                    lineWidthClassName="w-16"
                  />
                </div>
                <p className="text-xs uppercase tracking-[0.26em] text-[#EFE7D2]/70">
                  Secure your spot at Qitchen, where exceptional sushi and a
                  remarkable dining experience await.
                </p>
              </div>

              <form className="mx-auto mt-6 max-w-sm space-y-3">
                <input
                  type="text"
                  placeholder="Name"
                  className="h-10 w-full rounded-md border border-[#EFE7D2]/20 bg-black/40 px-3 text-sm text-[#EFE7D2] placeholder:text-[#EFE7D2]/45 focus:border-[#EFE7D2]/50 focus:outline-none"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="h-10 w-full rounded-md border border-[#EFE7D2]/20 bg-black/40 px-3 text-sm text-[#EFE7D2] placeholder:text-[#EFE7D2]/45 focus:border-[#EFE7D2]/50 focus:outline-none"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="h-10 w-full rounded-md border border-[#EFE7D2]/20 bg-black/40 px-3 text-sm text-[#EFE7D2] placeholder:text-[#EFE7D2]/45 focus:border-[#EFE7D2]/50 focus:outline-none"
                />
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="Guests"
                    className="h-10 rounded-md border border-[#EFE7D2]/20 bg-black/40 px-3 text-xs text-[#EFE7D2] placeholder:text-[#EFE7D2]/45 focus:border-[#EFE7D2]/50 focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Date"
                    className="h-10 rounded-md border border-[#EFE7D2]/20 bg-black/40 px-3 text-xs text-[#EFE7D2] placeholder:text-[#EFE7D2]/45 focus:border-[#EFE7D2]/50 focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Time"
                    className="h-10 rounded-md border border-[#EFE7D2]/20 bg-black/40 px-3 text-xs text-[#EFE7D2] placeholder:text-[#EFE7D2]/45 focus:border-[#EFE7D2]/50 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="h-10 w-full rounded-md bg-[#EFE7D2] text-xs font-semibold tracking-[0.35em] text-black transition hover:bg-[#f6f1e4]"
                >
                  RESERVE
                </button>
              </form>
            </div>
            </div>
          </div>
          <div className="pt-4">
            <FooterMeta />
          </div>
        </section>
      </div>
    </main>
  );
}
