export const products = [
  {
    id: 1,
    name: "Mystic Lavender",
    description: "Breath in serenity with the calming scent of pure lavender. Keep insects at bay while relaxing your mind.",
    image: "/1.jpg",
    theme: {
      light: "#F4F0FB",
      secondary: "#E6DCF5",
      primary: "#9D84B7",
      dark: "#2A1D38"
    }
  },
  {
    id: 2,
    name: "Citrus Breeze",
    description: "Energize your wardrobe with zesty lemon and orange. A fresh way to protect your clothes.",
    image: "/2.jpg",
    theme: {
      light: "#FFFDF2",
      secondary: "#FFF6D1",
      primary: "#E6C147",
      dark: "#3B3109"
    }
  },
  {
    id: 3,
    name: "Rose Garden",
    description: "Experience the romance of a blooming rose garden inside your home, organically protecting your space.",
    image: "/3.jpg",
    theme: {
      light: "#FBF2F4",
      secondary: "#F5DDE2",
      primary: "#C77D8F",
      dark: "#381820"
    }
  },
  {
    id: 4,
    name: "Ocean Mist",
    description: "A cool, refreshing aroma of the ocean. Clean, crisp, and completely harmless to you.",
    image: "/4.jpg",
    theme: {
      light: "#F0F7FA",
      secondary: "#DCEFF5",
      primary: "#6A9CB3",
      dark: "#1A2B33"
    }
  },
  {
    id: 5,
    name: "Forest Pine",
    description: "Bring the tranquility of the deep forest into your closet. Natural woodsy notes to repel pests.",
    image: "/5.jpg",
    theme: {
      light: "#F2F7F3",
      secondary: "#DDECDX", // Fixed typo below
      primary: "#6D9A77",
      dark: "#1C2E21"
    }
  },
  {
    id: 6,
    name: "Vanilla Dream",
    description: "Sweet, comforting vanilla. Turn your insect repellent into a beautiful, scented artwork.",
    image: "/6.jpg",
    theme: {
      light: "#FAF7F2",
      secondary: "#F3EBD9",
      primary: "#C9A776",
      dark: "#362917"
    }
  }
];

// Fixing the typo in theme 5
products[4].theme.secondary = "#DDECDA";
