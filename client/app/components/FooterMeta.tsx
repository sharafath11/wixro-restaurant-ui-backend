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
        className={`flex w-full flex-wrap items-center justify-center gap-x-3 gap-y-3 rounded-[24px] border border-[#EFE7D21A] bg-white/[0.04] px-4 py-3 text-center text-[9px] tracking-[0.28em] text-[#EFE7D2]/50 sm:rounded-full sm:px-[34px] sm:py-[10px] sm:text-[10px] sm:tracking-[0.35em] ${className}`}
      >
        {items.map((item, index) => (
          <div key={item} className="flex items-center gap-3 sm:gap-[18px]">
            <span className="px-2 py-1 whitespace-nowrap sm:px-3">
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
