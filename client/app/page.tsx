import Image from "next/image";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SideCards from "./components/SideCards";

const heroImage = "/images/susi.png";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={heroImage}
          alt="Assorted sushi platter"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      <Navbar />
      <Hero />
      <SideCards />
    </main>
  );
}
