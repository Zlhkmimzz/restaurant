export type MenuCategory = "Starters" | "Mains" | "Desserts" | "Beverages";

export type MenuItem = {
  id: string;
  name: string;
  price: number; // MYR
  image: string;
  description: string;
  category: MenuCategory;
  tags?: ("spicy" | "vegetarian" | "signature")[];
};

export const MENU_CATEGORIES: MenuCategory[] = [
  "Starters",
  "Mains",
  "Desserts",
  "Beverages",
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "ember-burger",
    name: "Smoked Ember Burger",
    price: 49,
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop",
    description: "Charcoal-grilled beef patty, molten cheddar, ember onions, brioche bun.",
    category: "Mains",
    tags: ["signature"],
  },
  {
    id: "charred-ribeye",
    name: "Charred Ribeye",
    price: 89,
    image:
      "https://images.unsplash.com/photo-1546964170-81d3e88fbfcd?q=80&w=1200&auto=format&fit=crop",
    description: "300g ribeye, smoked butter, sea salt flakes, herb jus.",
    category: "Mains",
  },
  {
    id: "flame-salmon",
    name: "Flame-kissed Salmon",
    price: 72,
    image:
      "https://images.unsplash.com/photo-1546549039-49dc0410eeae?q=80&w=1200&auto=format&fit=crop",
    description: "Crisp skin salmon, citrus glaze, young asparagus.",
    category: "Mains",
  },
  {
    id: "roasted-tomato-pasta",
    name: "Roasted Tomato Pasta",
    price: 39,
    image:
      "https://images.unsplash.com/photo-1521389508051-d7ffb5dc8bbf?q=80&w=1200&auto=format&fit=crop",
    description: "San Marzano tomatoes, basil, pecorino. Simple and perfect.",
    category: "Mains",
    tags: ["vegetarian"],
  },
  {
    id: "blistered-margherita",
    name: "Blistered Margherita",
    price: 45,
    image:
      "https://images.unsplash.com/photo-1541745537413-b8046dc6d66c?q=80&w=1200&auto=format&fit=crop",
    description: "Wood-fired pizza, fior di latte, basil, EVOO.",
    category: "Mains",
    tags: ["vegetarian"],
  },
  {
    id: "lava-cake",
    name: "Caramel Lava Cake",
    price: 28,
    image:
      "https://images.unsplash.com/photo-1541976076758-347942db1970?q=80&w=1200&auto=format&fit=crop",
    description: "Gooey center, vanilla bean gelato, caramel shard.",
    category: "Desserts",
  },
  {
    id: "ember-wings",
    name: "Ember Wings",
    price: 26,
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
    description: "Smoked chilli glaze, lime, sesame."
    ,
    category: "Starters",
    tags: ["spicy"],
  },
  {
    id: "coal-corn",
    name: "Coal-roasted Corn",
    price: 18,
    image:
      "https://images.unsplash.com/photo-1586201375754-1421e0aa2e3c?q=80&w=1200&auto=format&fit=crop",
    description: "Brown butter, chilli salt, parmesan.",
    category: "Starters",
    tags: ["vegetarian"],
  },
  {
    id: "sparkling-lemon",
    name: "Sparkling Lemon",
    price: 12,
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1200&auto=format&fit=crop",
    description: "Lemon, soda, mint. Refreshing and bright.",
    category: "Beverages",
  },
  {
    id: "house-espresso",
    name: "House Espresso",
    price: 10,
    image:
      "https://images.unsplash.com/photo-1517705008128-361805f42e86?q=80&w=1200&auto=format&fit=crop",
    description: "Dark roast, caramel finish.",
    category: "Beverages",
  },
];
