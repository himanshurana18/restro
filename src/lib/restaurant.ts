// Central restaurant config — real data for Anantra Cafe & Kitchen.
export const RESTAURANT = {
  name: "Anantra Cafe & Kitchen",
  tagline: "Where Every Bite Tells a Story",
  shortTag: "100% Pure Veg · Raj Nagar, Ghaziabad",
  phone: "+91 89205 82296",
  whatsapp: "918920582296", // digits only for wa.me link
  email: "hello@anantracafe.com",
  address:
    "C-59, RDC, Sector 15, Sector 10, Raj Nagar, Ghaziabad, Uttar Pradesh 201002",
  instagram: "https://instagram.com/anantra_cafe",
  facebook: "https://facebook.com/anantracafe",
  zomato: "https://zomato.com",
  swiggy: "https://swiggy.com",
  magicpin: "https://magicpin.in",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Anantra+Cafe+%26+Kitchen+C-59+RDC+Raj+Nagar+Ghaziabad",
  mapsEmbed:
    "https://www.google.com/maps?q=C-59,+RDC,+Sector+15,+Raj+Nagar,+Ghaziabad,+Uttar+Pradesh+201002&output=embed",
  ratings: {
    google: 4.0,
    zomato: 3.9,
    swiggy: 4.1,
    magicpin: 3.7,
  },
  hours: [
    { day: "Mon", open: "11:00", close: "23:00" },
    { day: "Tue", open: "11:00", close: "23:00" },
    { day: "Wed", open: "11:00", close: "23:00" },
    { day: "Thu", open: "11:00", close: "23:00" },
    { day: "Fri", open: "11:00", close: "23:00" },
    { day: "Sat", open: "11:00", close: "23:00" },
    { day: "Sun", open: "11:00", close: "23:00" },
  ],
};

export function waLink(message: string) {
  return `https://wa.me/${RESTAURANT.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function isOpenNow(): boolean {
  const now = new Date();
  const dayKey = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][now.getDay()];
  const today = RESTAURANT.hours.find((h) => h.day === dayKey);
  if (!today) return false;
  const [oH, oM] = today.open.split(":").map(Number);
  const [cH, cM] = today.close.split(":").map(Number);
  const mins = now.getHours() * 60 + now.getMinutes();
  return mins >= oH * 60 + oM && mins <= cH * 60 + cM;
}
