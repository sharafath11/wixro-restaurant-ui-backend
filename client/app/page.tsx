import Image from "next/image";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SideCards from "./components/SideCards";

const heroImage = "/images/susi.png";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-black p-6 md:p-8">
      <Navbar />
      <div className="grid h-full grid-cols-1 gap-5 lg:h-[calc(100vh-3rem)] lg:grid-cols-[3fr_1fr]">
        <section className="relative h-[60vh] overflow-hidden rounded-2xl lg:h-full">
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

        <aside className="h-full">
          <SideCards />
        </aside>
      </div>
    </main>
  );
}
