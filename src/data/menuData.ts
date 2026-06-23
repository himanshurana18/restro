import paneerImg from "@/assets/dish-paneer.jpg";
import chineseImg from "@/assets/dish-chinese.jpg";
import pizzaImg from "@/assets/dish-pizza.jpg";
import drinksImg from "@/assets/dish-drinks.jpg";
import dessertImg from "@/assets/dish-dessert.jpg";

export type MenuItem = {
  id: string;
  name: string;
  desc: string;
  price: number;
  category: "North Indian" | "Chinese" | "Fast Food" | "Beverages" | "Desserts";
  image: string;
  tags?: ("Bestseller" | "Chef's Special" | "New" | "Spicy")[];
};

export const categories = ["North Indian", "Chinese", "Fast Food", "Beverages", "Desserts"] as const;

export const menu: MenuItem[] = [
  // NORTH INDIAN
  { id: "ni1", name: "Paneer Pasanda", desc: "Stuffed paneer dumplings in a rich cashew tomato gravy.", price: 299, category: "North Indian", image: paneerImg, tags: ["Chef's Special"] },
  { id: "ni2", name: "Shahi Paneer", desc: "Royal Mughlai gravy with cream, cashew & golden paneer.", price: 279, category: "North Indian", image: paneerImg, tags: ["Bestseller"] },
  { id: "ni3", name: "Paneer Tikka", desc: "Smoky tandoor-grilled paneer marinated in yogurt & spices.", price: 269, category: "North Indian", image: paneerImg, tags: ["Bestseller"] },
  { id: "ni4", name: "Malai Chaap", desc: "Creamy soy chaap simmered in mild white kaju gravy.", price: 259, category: "North Indian", image: paneerImg },
  { id: "ni5", name: "Kadhai Paneer", desc: "Paneer & peppers tossed in freshly ground kadhai masala.", price: 269, category: "North Indian", image: paneerImg, tags: ["Spicy"] },
  { id: "ni6", name: "Palak Paneer", desc: "Soft paneer in silky spinach gravy with desi ghee tadka.", price: 249, category: "North Indian", image: paneerImg },
  { id: "ni7", name: "Paneer Butter Masala", desc: "Velvety tomato-butter gravy with melt-in-mouth paneer.", price: 289, category: "North Indian", image: paneerImg, tags: ["Bestseller", "Chef's Special"] },
  { id: "ni8", name: "Dal Makhani", desc: "Slow-cooked black lentils, finished with cream & butter.", price: 219, category: "North Indian", image: paneerImg, tags: ["Chef's Special"] },
  { id: "ni9", name: "Mix Veg", desc: "Seasonal vegetables in aromatic homestyle masala.", price: 199, category: "North Indian", image: paneerImg },
  { id: "ni10", name: "Jeera Rice", desc: "Long-grain basmati tempered with cumin & desi ghee.", price: 159, category: "North Indian", image: paneerImg },
  { id: "ni11", name: "Veg Biryani", desc: "Fragrant dum-cooked basmati with vegetables & saffron.", price: 229, category: "North Indian", image: paneerImg, tags: ["Bestseller"] },
  { id: "ni12", name: "Lacha Paratha", desc: "Flaky layered whole-wheat paratha, brushed with ghee.", price: 59, category: "North Indian", image: paneerImg },
  { id: "ni13", name: "Butter Naan", desc: "Soft tandoor naan glazed with white butter.", price: 49, category: "North Indian", image: paneerImg },
  { id: "ni14", name: "Rumali Roti", desc: "Wafer-thin handkerchief roti, freshly tossed.", price: 39, category: "North Indian", image: paneerImg },

  // CHINESE
  { id: "ch1", name: "Chilly Paneer (Dry)", desc: "Crispy paneer tossed in tangy Indo-Chinese sauce.", price: 269, category: "Chinese", image: chineseImg, tags: ["Bestseller", "Spicy"] },
  { id: "ch2", name: "Chilly Paneer (Gravy)", desc: "Saucy chilli paneer in glossy schezwan gravy.", price: 279, category: "Chinese", image: chineseImg },
  { id: "ch3", name: "Chilly Chaap (Dry)", desc: "Crispy soy chaap wok-tossed with chilli & garlic.", price: 259, category: "Chinese", image: chineseImg, tags: ["Spicy"] },
  { id: "ch4", name: "Chilly Chaap (Gravy)", desc: "Hot & sour chaap in glossy Indo-Chinese gravy.", price: 269, category: "Chinese", image: chineseImg },
  { id: "ch5", name: "Veg Manchurian", desc: "Crispy veg dumplings in tangy Manchurian sauce.", price: 229, category: "Chinese", image: chineseImg, tags: ["Bestseller"] },
  { id: "ch6", name: "Veg Fried Rice", desc: "Wok-tossed basmati with crunchy veggies & soy.", price: 199, category: "Chinese", image: chineseImg },
  { id: "ch7", name: "Veg Hakka Noodles", desc: "Classic stir-fried noodles with garden vegetables.", price: 199, category: "Chinese", image: chineseImg, tags: ["Bestseller"] },
  { id: "ch8", name: "Spring Rolls", desc: "Crispy golden rolls stuffed with veggies, sweet chilli dip.", price: 179, category: "Chinese", image: chineseImg },

  // FAST FOOD
  { id: "ff1", name: "Classic Veg Burger", desc: "Crispy veggie patty, fresh lettuce, signature sauce.", price: 149, category: "Fast Food", image: pizzaImg },
  { id: "ff2", name: "Cheese Burst Burger", desc: "Loaded paneer patty with double cheese & jalapeños.", price: 189, category: "Fast Food", image: pizzaImg, tags: ["Bestseller"] },
  { id: "ff3", name: "Steamed Veg Momos", desc: "Pillowy dumplings stuffed with cabbage & herbs.", price: 139, category: "Fast Food", image: pizzaImg, tags: ["Bestseller"] },
  { id: "ff4", name: "Fried Crispy Momos", desc: "Golden-fried momos served with fiery red chutney.", price: 159, category: "Fast Food", image: pizzaImg, tags: ["Spicy"] },
  { id: "ff5", name: "White Sauce Pasta", desc: "Creamy béchamel pasta with herbs & parmesan.", price: 219, category: "Fast Food", image: pizzaImg },
  { id: "ff6", name: "Pink Sauce Pasta", desc: "Classic pink sauce pasta with veggies & basil.", price: 229, category: "Fast Food", image: pizzaImg, tags: ["Chef's Special"] },
  { id: "ff7", name: "Cheese Mushroom Roll", desc: "Crispy roll filled with cheesy garlic mushrooms.", price: 169, category: "Fast Food", image: pizzaImg },
  { id: "ff8", name: "Arabian Veg Delight Pizza", desc: "Hummus base, olives, sun-dried tomato, feta.", price: 349, category: "Fast Food", image: pizzaImg, tags: ["Chef's Special"] },
  { id: "ff9", name: "Italian Veg Pizza", desc: "San Marzano sauce, mozzarella, basil, peppers.", price: 329, category: "Fast Food", image: pizzaImg, tags: ["Bestseller"] },

  // BEVERAGES
  { id: "bv1", name: "Cold Coffee", desc: "Frothy iced coffee blended with ice cream.", price: 159, category: "Beverages", image: drinksImg, tags: ["Bestseller"] },
  { id: "bv2", name: "Blue Lagoon", desc: "Refreshing blue mocktail with lemon & soda fizz.", price: 139, category: "Beverages", image: drinksImg },
  { id: "bv3", name: "Swirl Shakes", desc: "Choose your flavour: Oreo, Kitkat, Chocolate.", price: 169, category: "Beverages", image: drinksImg, tags: ["Bestseller"] },
  { id: "bv4", name: "Fresh Lime Soda", desc: "Sweet • salt • sparkling — your favorite combo.", price: 89, category: "Beverages", image: drinksImg },
  { id: "bv5", name: "Pina Colada Mocktail", desc: "Tropical pineapple + coconut cream blend.", price: 159, category: "Beverages", image: drinksImg, tags: ["Chef's Special"] },
  { id: "bv6", name: "Mint Mojito", desc: "Crushed mint, lime & soda — pure freshness.", price: 139, category: "Beverages", image: drinksImg, tags: ["Bestseller"] },
  { id: "bv7", name: "Mango Lassi", desc: "Thick chilled yogurt blended with alphonso mango.", price: 129, category: "Beverages", image: drinksImg },
  { id: "bv8", name: "Rose Milk", desc: "Chilled milk with rose syrup & basil seeds.", price: 99, category: "Beverages", image: drinksImg },

  // DESSERTS
  { id: "ds1", name: "Sizzling Brownie", desc: "Warm brownie, vanilla ice cream, chocolate sauce.", price: 199, category: "Desserts", image: dessertImg, tags: ["Bestseller", "Chef's Special"] },
  { id: "ds2", name: "Gulab Jamun with Ice Cream", desc: "Warm gulab jamun paired with cold vanilla.", price: 159, category: "Desserts", image: dessertImg },
  { id: "ds3", name: "Choco Lava Cake", desc: "Molten chocolate centre, dusted with cocoa.", price: 179, category: "Desserts", image: dessertImg, tags: ["Bestseller"] },
];

export const offers = [
  { id: "o1", title: "Weekday Delight", desc: "Flat 10% off on dine-in, Mon–Thu (lunch).", code: "WEEK10", endsAt: Date.now() + 1000 * 60 * 60 * 24 * 7 },
  { id: "o2", title: "Birthday Treat", desc: "Free dessert + photo memory on your birthday.", code: "BDAY24" },
  { id: "o3", title: "Family Combo", desc: "Meal for 4 — starter, mains, naan, dessert at ₹999.", code: "FAM999" },
];

export const reviews = [
  { name: "Aarav Sharma", rating: 5, date: "2 weeks ago", text: "The Paneer Butter Masala here is unreal — like grandma's recipe but better. Ambience is super Instagrammable." },
  { name: "Priya Mehta", rating: 5, date: "1 month ago", text: "Perfect date-night spot. Lighting, food, service — all on point. The mocktails are 🤌" },
  { name: "Rohan Verma", rating: 4, date: "3 weeks ago", text: "Best Chilly Paneer in town. Family loved the cozy vibe. Will be back!" },
  { name: "Ishita Kapoor", rating: 5, date: "5 days ago", text: "Booked for my mom's birthday — they decorated the table and gifted dessert. So sweet 🥹" },
  { name: "Karan Singh", rating: 5, date: "2 months ago", text: "100% veg done right. Pure desi ghee actually tastes like it. Dal Makhani is legendary." },
  { name: "Sneha Joshi", rating: 4, date: "1 week ago", text: "Loved the Sizzling Brownie. The interiors feel like a luxury cafe — totally worth it." },
];

export const galleryImages = [
  { src: paneerImg, cat: "Food" },
  { src: chineseImg, cat: "Food" },
  { src: pizzaImg, cat: "Food" },
  { src: drinksImg, cat: "Food" },
  { src: dessertImg, cat: "Food" },
];
