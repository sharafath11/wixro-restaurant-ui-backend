
export interface IBlogData {
  slug: string;
  image: string;
  date: string;
  title: string;
  desc: string;
}
export interface ISingleBlogData {
    title: string,
    desc:string
}

export const blogData: IBlogData[] = [
  {
    slug: "flavor-harmony",
    image: "/images/blog/b1.jpg",
    date: "24TH AUG 2023",
    title: "HOW QITCHEN REDEFINES FLAVOR HARMONY IN EVERY BITE",
    desc: "Experience an orchestra of tastes as Qitchen’s sushi unfolds a symphony of perfectly balanced flavors.",
  },
  {
    slug: "culinary-craftsmanship",
    image: "/images/blog/b2.jpg",
    date: "24TH AUG 2023",
    title: "UNVEILING THE MASTERY BEHIND OUR CULINARY CRAFTSMANSHIP",
    desc: "Explore the meticulous artistry and dedication that shapes Qitchen’s renowned sushi perfection.",
  },
  {
    slug: "journey-through-freshness",
    image: "/images/blog/b3.jpg",
    date: "24TH AUG 2023",
    title: "JOURNEY THROUGH FRESHNESS EXQUISITE SUSHI SELECTION",
    desc: "Embark on a seafood adventure guided by Qitchen’s fresh and exquisite sushi creations.",
  },
  {
    slug: "sushi-delicacies",
    image: "/images/blog/b4.jpg",
    date: "24TH AUG 2023",
    title: "PALATE WITH QITCHEN’S UNSURPASSED SUSHI DELICACIES",
    desc: "Discover the highest standards defining Qitchen’s sushi mastery like never before.",
  },
  {
    slug: "beyond-sushi",
    image: "/images/blog/b5.jpg",
    date: "24TH AUG 2023",
    title: "THE QITCHEN EXPERIENCE BEYOND SUSHI",
    desc: "Immerse in Qitchen’s passion for culinary excellence, where sushi is more than a dish — it’s an experience.",
  },
];
export const singleBlogData:ISingleBlogData[] = [
    {
        title: "Unveiling Culinary Artistry: A Journey into Qitchen's Soul",
        desc:"In a world where dining experiences often blend into the ordinary, Qitchen stands as an emblem of culinary passion redefined. Beyond being a restaurant that serves sushi, Qitchen is an embodiment of dedication, creativity, and a profound love for the art of gastronomy. As you step through its doors, you're not merely entering an eatery; you're immersing yourself in an experience that goes beyond the boundaries of a traditional dining encounter."
    },
      {
        title: "Crafting a Feast for the Senses",
        desc:"The heart of Qitchen's allure lies in its meticulous attention to every detail, from the selection of ingredients to the presentation of each dish. While renowned for its exceptional sushi, Qitchen's passion for perfection extends to every facet of the culinary journey. The talented chefs curate a symphony of flavors, seamlessly blending textures, colors, and aromas to create a multisensory masterpiece .The ambiance itself speaks of a story where modern elegance meets warmth, inviting patrons to relish not only the food but also the atmosphere that envelopes them. Each dish that graces the table is not just a meal; it's a tale told through taste—a testament to the tireless commitment Qitchen has toward crafting an experience that resonates with food enthusiasts and connoisseurs alike."
    },
        {
        title: "Beyond Sushi: Nurturing Connections",
        desc:"While the gastronomic delights are undoubtedly the centerpiece, Qitchen goes beyond being a culinary haven. It's a place that fosters connections, where conversations flow as smoothly as the sake, and moments turn into cherished memories. The passionate team at Qitchen believes that dining is an act of bonding—a chance to share joy, laughter, and stories over a beautifully laid table.The Qitchen experience transcends the physical walls of the restaurant. It's an invitation to step out of the ordinary and into a world where passion for food is an art, and every guest is a cherished canvas. Through the symphony of flavors, the artistry of presentation, and the warmth of connection, Qitchen invites you to witness passion personified in every aspect of your dining journey."
    },
]
