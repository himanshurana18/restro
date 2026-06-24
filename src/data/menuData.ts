import paneerImg from "@/assets/dish-paneer.jpg";
import chineseImg from "@/assets/dish-chinese.jpg";
import pizzaImg from "@/assets/dish-pizza.jpg";
import drinksImg from "@/assets/dish-drinks.jpg";
import dessertImg from "@/assets/dish-dessert.jpg";

export type MenuTag = "Bestseller" | "Chef's Special" | "House Special" | "Spicy" | "Seasonal";

export type MenuItem = {
  id: string;
  name: string;
  desc?: string;
  price: number;
  category: string;
  image: string;
  tags?: MenuTag[];
};

export const categories = [
  "Combos",
  "Starters",
  "Soups",
  "North Indian",
  "Dals",
  "Sabzis",
  "Rice",
  "Chinese",
  "Breads",
  "Pizza",
  "Pasta",
  "Burgers",
  "Momos",
  "Salads & Raita",
  "Desserts",
  "Shakes",
  "Mocktails",
] as const;

const ni = paneerImg;
const ch = chineseImg;
const pz = pizzaImg;
const dr = drinksImg;
const ds = dessertImg;

export const menu: MenuItem[] = [
  // COMBOS
  { id: "co1", name: "Party Combo", desc: "Chilly Paneer + Chilly Potato + Manchurian Dry + Fried Rice / Veg Noodles.", price: 599, category: "Combos", image: ch, tags: ["Chef's Special"] },
  { id: "co2", name: "Regular Combo", desc: "Fried Rice / Chilly Garlic Fried Rice + Chilly Paneer Gravy.", price: 389, category: "Combos", image: ch, tags: ["Bestseller"] },
  { id: "co3", name: "Value Combo", desc: "Fried Rice + Manchurian Gravy.", price: 344, category: "Combos", image: ch },

  // STARTERS — Swaad Ki Shuruaat
  { id: "st1", name: "Achari Paneer Tikka", price: 554, category: "Starters", image: ni },
  { id: "st2", name: "Afghani Paneer Tikka", price: 569, category: "Starters", image: ni },
  { id: "st3", name: "Harabhara Kabab", price: 524, category: "Starters", image: ni },
  { id: "st4", name: "Hariyali Paneer Tikka", price: 554, category: "Starters", image: ni },
  { id: "st5", name: "Malai Paneer Tikka", price: 569, category: "Starters", image: ni },
  { id: "st6", name: "Mushroom Tikka", price: 524, category: "Starters", image: ni },
  { id: "st7", name: "Paneer Tikka", price: 539, category: "Starters", image: ni, tags: ["Bestseller"] },
  { id: "st8", name: "Seekh Kabab", price: 494, category: "Starters", image: ni },
  { id: "st9", name: "Special Dahi Kebab", price: 524, category: "Starters", image: ni },
  { id: "st10", name: "Stuffed Aloo", price: 524, category: "Starters", image: ni },
  { id: "st11", name: "Stuffed Hariyal Chaap", price: 524, category: "Starters", image: ni },
  { id: "st12", name: "Stuffed Malai Chaap", price: 524, category: "Starters", image: ni },
  { id: "st13", name: "Stuffed Tandoori Chaap", price: 494, category: "Starters", image: ni },
  { id: "st14", name: "Corn Seekh Kebab", price: 539, category: "Starters", image: ni },
  { id: "st15", name: "Tandoori Platter", desc: "Paneer Tikka, Malai Tikka, Soya Chaap, Dahi Kebab, Harabhara Kebab, Mushroom Tikka — 2pc each.", price: 749, category: "Starters", image: ni, tags: ["Chef's Special"] },

  // SOUPS — Worth Sipping Soups
  { id: "sp1", name: "Cream Of Mushroom Soup", price: 284, category: "Soups", image: ni },
  { id: "sp2", name: "Hot N Sour Soup", price: 269, category: "Soups", image: ni, tags: ["Spicy"] },
  { id: "sp3", name: "Manchow Soup", price: 269, category: "Soups", image: ni },
  { id: "sp4", name: "Sweet Corn Soup", price: 269, category: "Soups", image: ni },
  { id: "sp5", name: "Tomato Soup", price: 284, category: "Soups", image: ni },

  // NORTH INDIAN — Rasoi Ke Paneer Vishesh
  { id: "ni1", name: "Kadhai Paneer", price: 539, category: "North Indian", image: ni },
  { id: "ni2", name: "Malai Kofta", price: 554, category: "North Indian", image: ni },
  { id: "ni3", name: "Palak Paneer", price: 539, category: "North Indian", image: ni, tags: ["Seasonal"] },
  { id: "ni4", name: "Paneer Butter Masala", price: 524, category: "North Indian", image: ni, tags: ["Bestseller"] },
  { id: "ni5", name: "Paneer Do Pyazza", price: 539, category: "North Indian", image: ni },
  { id: "ni6", name: "Paneer Korma", price: 554, category: "North Indian", image: ni },
  { id: "ni7", name: "Paneer Lababdaar", price: 539, category: "North Indian", image: ni },
  { id: "ni8", name: "Paneer Makhani", price: 524, category: "North Indian", image: ni },
  { id: "ni9", name: "Paneer Pasanda", price: 578, category: "North Indian", image: ni, tags: ["Bestseller"] },
  { id: "ni10", name: "Paneer Tikka Masala", price: 539, category: "North Indian", image: ni },
  { id: "ni11", name: "Shahi Paneer", price: 509, category: "North Indian", image: ni },

  // DALS — Dil Se Desi
  { id: "dl1", name: "Dal Handi", price: 494, category: "Dals", image: ni },
  { id: "dl2", name: "Dal Makhani", price: 445, category: "Dals", image: ni, tags: ["Bestseller"] },
  { id: "dl3", name: "Dal Tadka", price: 413, category: "Dals", image: ni },
  { id: "dl4", name: "Dhaba Dal", price: 443, category: "Dals", image: ni },
  { id: "dl5", name: "Pindi Chana", price: 449, category: "Dals", image: ni },

  // SABZIS — Sabzion Ki Bahar
  { id: "sb1", name: "Aloo Gobhi", price: 477, category: "Sabzis", image: ni },
  { id: "sb2", name: "Dum Aloo", price: 477, category: "Sabzis", image: ni },
  { id: "sb3", name: "Gobhi Masala", price: 509, category: "Sabzis", image: ni },
  { id: "sb4", name: "Kali Mirch Chaap", price: 509, category: "Sabzis", image: ni },
  { id: "sb5", name: "Kashmiri Dum Aloo", price: 318, category: "Sabzis", image: ni },
  { id: "sb6", name: "Matar Masala", price: 434, category: "Sabzis", image: ni },
  { id: "sb7", name: "Matar Mushroom", price: 477, category: "Sabzis", image: ni },
  { id: "sb8", name: "Mix Vegetable", price: 434, category: "Sabzis", image: ni },
  { id: "sb9", name: "Mushroom Masala", price: 339, category: "Sabzis", image: ni },
  { id: "sb10", name: "Palak Corn", price: 509, category: "Sabzis", image: ni },
  { id: "sb11", name: "Soya Chaap Masala", price: 477, category: "Sabzis", image: ni },

  // RICE — Basmati Ki Khushboo
  { id: "rc1", name: "Dum Biryani", price: 449, category: "Rice", image: ni, tags: ["Bestseller"] },
  { id: "rc2", name: "Jeera Rice", price: 299, category: "Rice", image: ni },
  { id: "rc3", name: "Matar Pulao", price: 338, category: "Rice", image: ni },
  { id: "rc4", name: "Steam Rice", price: 278, category: "Rice", image: ni },
  { id: "rc5", name: "Vegetable Pulao", price: 344, category: "Rice", image: ni },

  // CHINESE — Chalo Chale China Town
  { id: "cn1", name: "Chilly Chaap Dry", price: 374, category: "Chinese", image: ch },
  { id: "cn2", name: "Chilly Chaap Gravy", price: 389, category: "Chinese", image: ch },
  { id: "cn3", name: "Chilly Garlic Fried Rice", price: 389, category: "Chinese", image: ch },
  { id: "cn4", name: "Chilly Garlic Noodles", price: 404, category: "Chinese", image: ch },
  { id: "cn5", name: "Chilly Mushroom Dry", price: 419, category: "Chinese", image: ch },
  { id: "cn6", name: "Chilly Mushroom Gravy", price: 434, category: "Chinese", image: ch },
  { id: "cn7", name: "Chilly Paneer Dry", price: 419, category: "Chinese", image: ch, tags: ["Bestseller", "Spicy"] },
  { id: "cn8", name: "Chilly Paneer Gravy", price: 434, category: "Chinese", image: ch },
  { id: "cn9", name: "Chilly Potato", price: 374, category: "Chinese", image: ch },
  { id: "cn10", name: "Classic French Fries", price: 284, category: "Chinese", image: ch },
  { id: "cn11", name: "Crispy Corn", price: 259, category: "Chinese", image: ch },
  { id: "cn12", name: "Honey Chilli Potato", price: 389, category: "Chinese", image: ch },
  { id: "cn13", name: "Manchurian Dry", price: 374, category: "Chinese", image: ch },
  { id: "cn14", name: "Manchurian Gravy", price: 389, category: "Chinese", image: ch },
  { id: "cn15", name: "Mix Veg Hot Garlic Sauce", price: 449, category: "Chinese", image: ch, tags: ["Spicy"] },
  { id: "cn16", name: "Peri Peri Fries", price: 299, category: "Chinese", image: ch },
  { id: "cn17", name: "Schezwan Fried Rice", price: 389, category: "Chinese", image: ch },
  { id: "cn18", name: "Schezwan Noodles", price: 404, category: "Chinese", image: ch },
  { id: "cn19", name: "Veg Fried Rice", price: 359, category: "Chinese", image: ch },
  { id: "cn20", name: "Veg Hakka Noodles", price: 389, category: "Chinese", image: ch },
  { id: "cn21", name: "Veg Noodles", price: 359, category: "Chinese", image: ch },
  { id: "cn22", name: "Veg Spring Roll", price: 359, category: "Chinese", image: ch },

  // BREADS — Bread-o-Mania
  { id: "br1", name: "Aloo Stuff Naan", price: 143, category: "Breads", image: ni },
  { id: "br2", name: "Aloo Stuff Parantha", price: 143, category: "Breads", image: ni },
  { id: "br3", name: "Butter Naan", price: 93, category: "Breads", image: ni, tags: ["Bestseller"] },
  { id: "br4", name: "Butter Roti", price: 53, category: "Breads", image: ni },
  { id: "br5", name: "Garlic Naan", price: 119, category: "Breads", image: ni },
  { id: "br6", name: "Gobhi Stuff Naan", price: 143, category: "Breads", image: ni },
  { id: "br7", name: "Gobhi Stuff Parantha", price: 143, category: "Breads", image: ni },
  { id: "br8", name: "Laccha Parantha", price: 83, category: "Breads", image: ni },
  { id: "br9", name: "Methi Parantha", price: 90, category: "Breads", image: ni },
  { id: "br10", name: "Missi Roti", price: 83, category: "Breads", image: ni },
  { id: "br11", name: "Plain Naan", price: 74, category: "Breads", image: ni },
  { id: "br12", name: "Plain Roti", price: 45, category: "Breads", image: ni },
  { id: "br13", name: "Pudina Parantha", price: 87, category: "Breads", image: ni },
  { id: "br14", name: "Pyaaj Stuff Naan", price: 143, category: "Breads", image: ni },
  { id: "br15", name: "Pyaaj Stuff Parantha", price: 143, category: "Breads", image: ni },
  { id: "br16", name: "Special Paneer Kulcha", price: 149, category: "Breads", image: ni },
  { id: "br17", name: "Special Paneer Parantha", price: 149, category: "Breads", image: ni },

  // PIZZA — Pizza Mania
  { id: "pz1", name: "Chef Special", desc: "BBQ Sauce, Sweet Corn, Baby Corn, Olives, Tomato, Paneer, Rocket Chilly.", price: 777, category: "Pizza", image: pz, tags: ["Chef's Special"] },
  { id: "pz2", name: "Double Trouble", desc: "2 toppings of your choice.", price: 509, category: "Pizza", image: pz },
  { id: "pz3", name: "Farmhouse", desc: "Onion, Tomato, Corn, Capsicum.", price: 584, category: "Pizza", image: pz },
  { id: "pz4", name: "Hum Paanch", desc: "5 toppings of your choice.", price: 674, category: "Pizza", image: pz },
  { id: "pz5", name: "Margherita", price: 344, category: "Pizza", image: pz },
  { id: "pz6", name: "Mushroom Ghar", price: 599, category: "Pizza", image: pz },
  { id: "pz7", name: "Paneer Ka Pyaar", price: 644, category: "Pizza", image: pz },
  { id: "pz8", name: "Pineapple Special", price: 674, category: "Pizza", image: pz },
  { id: "pz9", name: "Royal Serve", price: 749, category: "Pizza", image: pz },
  { id: "pz10", name: "Soya Lover", price: 777, category: "Pizza", image: pz },
  { id: "pz11", name: "Tandoor Se Paneer", price: 777, category: "Pizza", image: pz, tags: ["Chef's Special"] },
  { id: "pz12", name: "Tangy Tongue", price: 674, category: "Pizza", image: pz },

  // PASTA — The Pasta Palette
  { id: "ps1", name: "Mixed Sauce Pasta", price: 299, category: "Pasta", image: pz },
  { id: "ps2", name: "Red Sauce Pasta", price: 254, category: "Pasta", image: pz },
  { id: "ps3", name: "White Sauce Pasta", price: 269, category: "Pasta", image: pz },

  // BURGERS — Big Bite Burger
  { id: "bg1", name: "Aloo Tikki Burger", price: 119, category: "Burgers", image: pz },
  { id: "bg2", name: "Classic Veg Burger", price: 134, category: "Burgers", image: pz },
  { id: "bg3", name: "Maharaja Burger", price: 224, category: "Burgers", image: pz, tags: ["Chef's Special"] },
  { id: "bg4", name: "Spicy Paneer Burger", price: 149, category: "Burgers", image: pz, tags: ["Spicy"] },
  { id: "bg5", name: "Unlimited Cheese Burger", price: 209, category: "Burgers", image: pz },

  // MOMOS — Momo Magic
  { id: "mo1", name: "Afghani Momos", price: 374, category: "Momos", image: ch, tags: ["Chef's Special"] },
  { id: "mo2", name: "Kurkure Momos", price: 299, category: "Momos", image: ch },
  { id: "mo3", name: "Kurkure Paneer Momos", price: 389, category: "Momos", image: ch },
  { id: "mo4", name: "Paneer Momos", price: 344, category: "Momos", image: ch },
  { id: "mo5", name: "Steamed Momos", price: 224, category: "Momos", image: ch },
  { id: "mo6", name: "Tandoori Momos", price: 374, category: "Momos", image: ch },

  // SALADS & RAITA
  { id: "sl1", name: "Boondi Raita", price: 224, category: "Salads & Raita", image: ni },
  { id: "sl2", name: "Cucumber Salad", price: 165, category: "Salads & Raita", image: ni },
  { id: "sl3", name: "Green Salad", price: 165, category: "Salads & Raita", image: ni },
  { id: "sl4", name: "Mix Raita", price: 224, category: "Salads & Raita", image: ni },
  { id: "sl5", name: "Onion Salad", price: 165, category: "Salads & Raita", image: ni },
  { id: "sl6", name: "Pineapple Raita", price: 224, category: "Salads & Raita", image: ni },
  { id: "sl7", name: "Plain Papad (2pcs)", price: 104, category: "Salads & Raita", image: ni },
  { id: "sl8", name: "Masala Papad (2pcs)", price: 134, category: "Salads & Raita", image: ni },

  // DESSERTS
  { id: "ds1", name: "Gulab Jamun (2pcs)", price: 147, category: "Desserts", image: ds, tags: ["Bestseller"] },
  { id: "ds2", name: "Ice Cream Double Scoop", price: 194, category: "Desserts", image: ds },
  { id: "ds3", name: "Ice Cream Single Scoop", price: 149, category: "Desserts", image: ds },
  { id: "ds4", name: "Gajar Ka Halwa (100g)", price: 149, category: "Desserts", image: ds, tags: ["Seasonal"] },
  { id: "ds5", name: "Moong Dal Ka Halwa (100g)", price: 149, category: "Desserts", image: ds },

  // SHAKES — Swirly Shakes
  { id: "sh1", name: "Blueberry Shake", price: 284, category: "Shakes", image: dr },
  { id: "sh2", name: "Chocolate Shake", price: 299, category: "Shakes", image: dr, tags: ["Bestseller"] },
  { id: "sh3", name: "Classic Cold Coffee", price: 209, category: "Shakes", image: dr },
  { id: "sh4", name: "Cold Drink", price: 49, category: "Shakes", image: dr },
  { id: "sh5", name: "Mango Shake", price: 239, category: "Shakes", image: dr },

  // MOCKTAILS — Sip'n'Chill Zone
  { id: "mc1", name: "Black Currant Mojito", price: 284, category: "Mocktails", image: dr },
  { id: "mc2", name: "Blueberry Sparkling", price: 189, category: "Mocktails", image: dr },
  { id: "mc3", name: "Cinderella", price: 269, category: "Mocktails", image: dr },
  { id: "mc4", name: "Green Apple Mojito", price: 284, category: "Mocktails", image: dr },
  { id: "mc5", name: "Ice Tea", price: 194, category: "Mocktails", image: dr },
  { id: "mc6", name: "Kala Khatta (Anantra Special)", price: 284, category: "Mocktails", image: dr, tags: ["House Special"] },
  { id: "mc7", name: "Kiwi Cooler", price: 269, category: "Mocktails", image: dr },
  { id: "mc8", name: "Lemon Ice Tea", price: 194, category: "Mocktails", image: dr },
  { id: "mc9", name: "Light Burst", price: 179, category: "Mocktails", image: dr },
  { id: "mc10", name: "Orange Mojito", price: 269, category: "Mocktails", image: dr },
  { id: "mc11", name: "Rainbow Paradise", price: 299, category: "Mocktails", image: dr, tags: ["Chef's Special"] },
  { id: "mc12", name: "Sparkling Peach", price: 284, category: "Mocktails", image: dr },
  { id: "mc13", name: "Strawberry Blue", price: 189, category: "Mocktails", image: dr },
  { id: "mc14", name: "Virgin Mojito", price: 269, category: "Mocktails", image: dr, tags: ["Bestseller"] },
  { id: "mc15", name: "Virgin Pina Colada", price: 299, category: "Mocktails", image: dr },
  { id: "mc16", name: "Watermelon Mojito", price: 269, category: "Mocktails", image: dr },
];

export const offers = [
  { id: "o1", title: "Party Combo", desc: "Chilly Paneer + Chilly Potato + Manchurian + Rice/Noodles — feast for the table.", code: "PARTY599", endsAt: Date.now() + 1000 * 60 * 60 * 24 * 7 },
  { id: "o2", title: "Birthday Treat", desc: "Free dessert + cake-cutting setup on your birthday.", code: "BDAYANANTRA" },
  { id: "o3", title: "Value Combo", desc: "Fried Rice + Manchurian Gravy — quick and satisfying at ₹344.", code: "VALUE344" },
];

export const reviews = [
  { name: "Neha Saini", rating: 5, date: "2 weeks ago", text: "Very nice ambience and service, food quality and quantity both are good." },
  { name: "Anil Garg", rating: 4, date: "1 month ago", text: "Good infrastructure, pleasant environment, service staff good." },
  { name: "Riya Aggarwal", rating: 5, date: "3 weeks ago", text: "Loved the Paneer Pasanda and the Kala Khatta mojito — pure veg done so beautifully. Interiors are stunning!" },
  { name: "Mohit Tyagi", rating: 5, date: "1 week ago", text: "Came for a family dinner — Dal Makhani and Butter Naan were outstanding. Scallop wall and hanging plants give such a premium feel." },
  { name: "Simran Kaur", rating: 5, date: "5 days ago", text: "Best veg restaurant in Raj Nagar by far. The Tandoori Platter is a must-try and service was warm and quick." },
  { name: "Aakash Bansal", rating: 4, date: "2 months ago", text: "Great spot for date nights. Lighting, music and the Sizzling Brownie made the evening perfect." },
];

export const galleryImages = [
  { src: paneerImg, cat: "Food" },
  { src: chineseImg, cat: "Food" },
  { src: pizzaImg, cat: "Food" },
  { src: drinksImg, cat: "Food" },
  { src: dessertImg, cat: "Food" },
];
