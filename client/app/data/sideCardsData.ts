export type SideCardData = {
  title: string;
  imageUrl: string;
  href?: string;
};

export const sideCards: SideCardData[] = [
  {
    title: "MENU",
    imageUrl: "/images/menuImage.png",
    href: "/menu",
  },
  {
    title: "RESERVATION",
    imageUrl: "/images/reservationImage.png",
    href:"/reservation"
  },
  {
    title: "OUR RESTAURANT",
    imageUrl: "/images/restorentImage.png",
    href:"/ourrestorunt"
  },
];
