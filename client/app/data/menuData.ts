export type MenuItemData = {
  name: string;
  description?: string;
  price: number | null;
  imageUrl: string;
};

export type MenuCategoryData = {
  category: string;
  items: MenuItemData[];
};
export const menu: MenuCategoryData[] = [
  {
    category: "Maki",
    items: [
      {
        name: "Spicy Tuna Maki",
        description: "A tantalizing blend of spicy tuna, cucumber, and avocado, harmoniously rolled in nori and seasoned rice.",
        price: 5,
        imageUrl: "/images/menuImages/spicy-tuna-maki.jpg",
      },
      {
        name: "Mango Maki",
        description: "Tempura-fried shrimp, cucumber, and cream cheese embrace a center of fresh avocado, delivering a satisfying contrast of textures.",
        price: 5,
        imageUrl: "/images/menuImages/mango-maki.jpg",
      },
      {
        name: "Salmon Maki",
        description: "Shiitake mushrooms, avocado, and pickled daikon radish nestle within a roll of seasoned rice, coated with nutty sesame seeds.",
        price: 5,
        imageUrl: "/images/menuImages/salmon-maki.jpg",
      },
      {
        name: "Tuna Maki",
        description: "A vibrant assortment of julienned carrots, bell peppers, and cucumber, tightly encased in a nori-wrapped rice roll.",
        price: 5,
        imageUrl: "/images/menuImages/tuna-maki.jpg",
      },
    ],
  },
  {
    category: "Uramaki",
    items: [
      {
        name: "Volcano Delight",
        description: "Creamy crab salad, avocado, and cucumber rolled inside, topped with spicy tuna and drizzled with fiery sriracha sauce.",
        price: 12,
        imageUrl: "/images/menuImages/volcano-delight.jpg",
      },
      {
        name: "Rainbow Fusion",
        description: "A colorful blend of fresh tuna, salmon, yellowtail, and avocado, enveloping a core of cucumber and crab stick.",
        price: 12,
        imageUrl: "/images/menuImages/rainbow-fusion.jpg",
      },
      {
        name: "Dragon Elegance",
        description: "Grilled eel and avocado nestled within the roll, draped with slices of ripe avocado resembling dragon scales.",
        price: null,
        imageUrl: "/images/menuImages/dragon-elegance.jpg",
      },
      {
        name: "Sunset Serenity",
        description: "Tempura shrimp, cucumber, and spicy mayo embraced by a roll of soy paper, crowned with slices of creamy mango.",
        price: null,
        imageUrl: "/images/menuImages/sunset-serenity.jpg",
      },
      {
        name: "Mystic Garden",
        description: "Shiitake mushrooms, asparagus, and cucumber intermingle with crispy tempura bits, blanketed by a layer of sesame seeds.",
        price: 12,
        imageUrl: "/images/menuImages/mystic-garden.jpg",
      },
      {
        name: "Ocean Breeze",
        description: "A medley of fresh shrimp, crab stick, and avocado, laced with a gentle touch of zesty yuzu-infused tobiko.",
        price: 12,
        imageUrl: "/images/menuImages/ocean-breeze.jpg",
      },
      {
        name: "Tokyo Blossom",
        description: "Delicate pink soy paper envelopes a blend of tuna, crab stick, and cucumber, embellished with edible flower petals.",
        price: 12,
        imageUrl: "/images/menuImages/tokyo-blossom.jpg",
      },
    ],
  },
  {
    category: "Special Rolls",
    items: [
      {
        name: "Sunrise Bliss",
        description: "A delicate combination of fresh salmon, cream cheese, and asparagus, rolled in orange-hued tobiko for a burst of sunrise-inspired flavors.",
        price: 16,
        imageUrl: "/images/menuImages/sunrise-bliss.jpg",
      },
      {
        name: "Mango Tango Fusion",
        description: "Tempura shrimp, cucumber, and avocado dance alongside sweet mango slices, drizzled with a tangy mango sauce.",
        price: 16,
        imageUrl: "/images/menuImages/mango-tango-fusion.jpg",
      },
      {
        name: "Truffle Indulgence",
        description: "Decadent slices of black truffle grace a roll of succulent wagyu beef, cucumber, and microgreens, culminating in an exquisite umami symphony.",
        price: 16,
        imageUrl: "/images/menuImages/truffle-indulgence.jpg",
      },
      {
        name: "Pacific Firecracker",
        description: "Spicy crab salad, tempura shrimp, and jalapeño peppers combine in a fiery ensemble, accented with a chili-infused aioli.",
        price: 16,
        imageUrl: "/images/menuImages/pacific-firecracker.jpg",
      },
      {
        name: "Eternal Eel Enchantment",
        description: "An enchanting blend of eel tempura, foie gras, and cucumber, elegantly layered with truffle oil and gold leaf for a touch of opulence.",
        price: 16,
        imageUrl: "/images/menuImages/eternal-eel-enchantment.jpg",
      },
    ],
  },
];