"use client";

import CardItem from "./CardItem";
import { sideCards } from "../data/sideCardsData";

export default function SideCards() {
  return (
    <div className="h-full w-full">
      <div className="flex h-full flex-col gap-4 md:gap-6">
        {sideCards.map((card) => (
          <CardItem
            key={card.title}
            title={card.title}
            imageUrl={card.imageUrl}
            href={card.href||""}
          />
        ))}
      </div>
    </div>
  );
}
