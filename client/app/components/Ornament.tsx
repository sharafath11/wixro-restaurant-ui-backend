type SideOrnamentProps = {
  direction: "left" | "right";
  diamondClassName?: string;
  lineClassName?: string;
  diamondSizeClassName?: string;
  lineWidthClassName?: string;
};

type DiamondSeparatorProps = {
  className?: string;
  sizeClassName?: string;
};

export function SideOrnament({
  direction,
  diamondClassName = "border-[#EFE7D226]",
  lineClassName = "bg-[#EFE7D226]",
  diamondSizeClassName = "h-2.5 w-2.5",
  lineWidthClassName = "w-10",
}: SideOrnamentProps) {
  const diamond = (
    <div
      className={`${diamondSizeClassName} rotate-45 border ${diamondClassName}`}
    />
  );

  const line = <div className={`h-px ${lineWidthClassName} ${lineClassName}`} />;

  return (
    <div className="flex items-center gap-0">
      {direction === "left" ? (
        <>
          {diamond}
          {line}
        </>
      ) : (
        <>
          {line}
          {diamond}
        </>
      )}
    </div>
  );
}

export function DiamondSeparator({
  className = "border-[#EFE7D226]",
  sizeClassName = "h-1.5 w-1.5",
}: DiamondSeparatorProps) {
  return <span className={`${sizeClassName} rotate-45 border ${className}`} />;
}
