import Image from "next/image";
import { Playfair_Display } from "next/font/google";
import { notFound } from "next/navigation";

import Navbar from "../../components/Navbar";
import { DiamondSeparator } from "../../components/Ornament";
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
    <main className="min-h-screen bg-[#0a0a0a] p-[18px] text-[#EFE7D2]">
      <div className="grid gap-[18px] lg:grid-cols-[1.08fr_0.92fr]">
        <section className="relative h-[88vh] overflow-hidden rounded-[18px]">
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

        <section className="flex flex-col justify-between rounded-[18px] border border-[#EFE7D21A] bg-[#0c0c0c] px-[42px] py-[48px]">
          <div>

            <h1
              className={`${serif.className} mb-[38px] text-center text-[44px] font-medium leading-[1.25] tracking-[0.04em] whitespace-pre-line`}
            >
              How Qitchen Redefines Flavor Harmony in Every Bite
            </h1>

            <div className="space-y-[28px]">
              {singleBlogData.map((block) => (
                <div key={block.title} className="space-y-[10px]">
                  <h1 className="text-[32px]  text-bold text-[#EFE7D2]/80">
                    {block.title}
                  </h1>
                  <p className="text-[12px] leading-[1.75] text-[#EFE7D2]/55">
                    {block.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-[40px] flex justify-center">
            <div className="flex items-center gap-[18px] rounded-full border border-[#EFE7D21A] bg-white/[0.04] px-[22px] py-[10px] text-[10px] tracking-[0.35em] text-[#EFE7D2]/50">
              <span>By Pavel Gola</span>
              <DiamondSeparator
                className="border-[#EFE7D21A]"
                sizeClassName="h-[6px] w-[6px]"
              />
              <span>Licensing</span>
              <DiamondSeparator
                className="border-[#EFE7D21A]"
                sizeClassName="h-[6px] w-[6px]"
              />
              <span>Styleguide</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
