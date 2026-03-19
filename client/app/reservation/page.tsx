import Image from "next/image";
import Navbar from "../components/Navbar";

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

        <section className="relative flex w-full items-stretch justify-center overflow-hidden rounded-2xl border border-[#EFE7D226] bg-[#0a0a0a] px-6 py-10 lg:w-1/2 lg:px-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_60%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,_rgba(255,255,255,0.04),_transparent_45%)]" />

          <div className="relative flex h-full w-full max-w-md flex-col items-center">
            <div className="mt-2 w-full">
              <div className="space-y-3 text-center">
                <div className="flex items-center justify-center gap-4">
                  <div className="flex items-center gap-0">
                    <div className="h-3 w-3 rotate-45 border border-[#EFE7D226]" />
                    <div className="h-px w-16 bg-[#EFE7D226]" />
                  </div>
                  <h1 className="font-serif text-2xl tracking-[0.3em] text-[#EFE7D2]">
                    RESERVATION
                  </h1>
                  <div className="flex items-center gap-0">
                    <div className="h-px w-16 bg-[#EFE7D226]" />
                    <div className="h-3 w-3 rotate-45 border border-[#EFE7D226]" />
                  </div>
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
           <div className="mt-auto w-full pt-16">
  {/* Changed max-w-sm to max-w-xl and px-6 to px-12 */}
  <div className="mx-auto flex w-full max-w-xl items-center justify-center gap-6 rounded-2xl border border-[#EFE7D226] px-12 py-3 text-[10px] uppercase tracking-[0.3em] text-[#EFE7D2]/55">
    <span>By Pawel Gola</span>
    <span className="h-1.5 w-1.5 rotate-45 border border-[#EFE7D226]" />
    <span>Licensing</span>
    <span className="h-1.5 w-1.5 rotate-45 border border-[#EFE7D226]" />
    <span>Styleguide</span>
  </div>
</div>
          </div>
          
        </section>
        
      </div>
    </main>
  );
}
