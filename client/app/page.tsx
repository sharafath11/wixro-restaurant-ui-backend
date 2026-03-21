import Image from "next/image";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SideCards from "./components/SideCards";

const heroImage = "/images/susi.png";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-black text-[#EFE7D2]">
      <div className="flex min-h-screen w-full flex-col gap-5 bg-black px-4 py-6 sm:px-6 sm:py-8 lg:flex-row lg:gap-6 lg:px-8">
        <section className="relative h-[55vh] w-full overflow-hidden rounded-2xl border border-[#EFE7D226] lg:h-auto lg:w-3/4">
          <Navbar />
          <Image
            src={heroImage}
            alt="Assorted sushi platter"
            fill
            priority
            className="object-cover object-center"
            sizes="(min-width: 1024px) 75vw, 100vw"
          />
          <div className="absolute inset-0 bg-black/30" />
          <Hero />
        </section>

        <section className="w-full lg:w-1/4">
          <div
            className="rounded-2xl border border-[#EFE7D226] bg-[#0a0a0a] p-4 sm:p-5"
            style={{ height: "-webkit-fill-available" }}
          >
            <SideCards />
          </div>
        </section>
      </div>
    </main>
  );
}
