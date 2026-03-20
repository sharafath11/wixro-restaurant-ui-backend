import { DiamondSeparator } from "./Ornament";

type FooterMetaProps = {
  items?: string[];
  align?: "center" | "right";
  className?: string;
};

const alignmentClasses = {
  center: "justify-center",
  right: "justify-center lg:justify-end",
};

export default function FooterMeta({
  items = ["By Pavel Gola", "Licensing", "Styleguide"],
  align = "center",
  className = "",
}: FooterMetaProps) {
  return (
    <div className={`flex w-full ${alignmentClasses[align]}`}>
      <div
        className={`flex w-full flex-wrap items-center justify-center gap-x-[18px] gap-y-3 rounded-full border border-[#EFE7D21A] bg-white/[0.04] px-[34px] py-[10px] text-center text-[10px] tracking-[0.35em] text-[#EFE7D2]/50 ${className}`}
      >
        {items.map((item, index) => (
          <div key={item} className="flex items-center gap-[18px]">
            <span className=" px-3 py-1 whitespace-nowrap">
              {item}
            </span>
            {index < items.length - 1 ? (
              <DiamondSeparator
                className="border-[#EFE7D21A]"
                sizeClassName="h-[6px] w-[6px]"
              />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
