import Image from "next/image";
import { Playfair_Display } from "next/font/google";
import { notFound } from "next/navigation";

import FooterMeta from "../../components/FooterMeta";
import Navbar from "../../components/Navbar";
import { blogData, singleBlogData } from "../../data/blogData";

const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500"],
});

type BlogDetailsPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return blogData.map((item) => ({
    slug: item.slug,
  }));
}

export default async function BlogDetailsPage({
  params,
}: BlogDetailsPageProps) {
  const { slug } = await params;
  const blogItem = blogData.find((item) => item.slug === slug);

  if (!blogItem) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] p-4 text-[#EFE7D2] sm:p-[18px]">
      <div className="grid gap-[18px] lg:grid-cols-[1.08fr_0.92fr]">
        <section className="relative h-[55vh] overflow-hidden rounded-[18px] lg:h-auto">
          <Image
            src={blogItem.image}
            alt={blogItem.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/20" />
          <Navbar />
        </section>

        <section className="flex flex-col">
          <div
            className="rounded-[18px] border border-[#EFE7D21A] bg-[#0c0c0c] px-5 py-8 sm:px-8 sm:py-10 lg:px-[42px] lg:py-[48px]"
            style={{ height: "-webkit-fill-available" }}
          >
            <h1
              className={`${serif.className} mb-8 text-center text-[2rem] font-medium leading-[1.25] tracking-[0.03em] whitespace-pre-line sm:mb-[38px] sm:text-[44px] sm:tracking-[0.04em]`}
            >
              How Qitchen Redefines Flavor Harmony in Every Bite
            </h1>

            <div className="space-y-6 sm:space-y-[28px]">
              {singleBlogData.map((block) => (
                <div key={block.title} className="space-y-[10px]">
                  <h1 className="text-[26px]  text-bold text-[#EFE7D2]/80 sm:text-[32px]">
                    {block.title}
                  </h1>
                  <p className="text-[12px] leading-[1.75] text-[#EFE7D2]/55">
                    {block.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-[18px]">
            <FooterMeta align="right" />
          </div>
        </section>
      </div>
    </main>
  );
}
