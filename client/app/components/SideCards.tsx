"use client";

import CardItem from "./CardItem";

const cards = [
  {
    title: "MENU",
    imageUrl: "/images/menuImage.png",
  },
  {
    title: "RESERVATION",
    imageUrl: "/images/reservationImage.png",
  },
  {
    title: "OUR RESTAURANT",
    imageUrl: "/images/restorentImage.png",
  },
];

export default function SideCards() {
  return (
    <div className="w-full">
      <div className="flex h-full flex-col gap-4 md:gap-6">
        {cards.map((card) => (
          <CardItem key={card.title} title={card.title} imageUrl={card.imageUrl} />
        ))}
      </div>
    </div>
  );
}
