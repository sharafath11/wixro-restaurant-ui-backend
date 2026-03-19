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
    <div className="relative z-10 w-full px-6 pb-8 pt-[70vh] sm:pt-[68vh] md:absolute md:top-6 md:right-6 md:bottom-6 md:w-[240px] md:px-0 md:pb-0 md:pt-0 lg:w-[300px]">
      <div className="flex h-full flex-col gap-4">
        {cards.map((card) => (
          <CardItem key={card.title} title={card.title} imageUrl={card.imageUrl} />
        ))}
      </div>
    </div>
  );
}
