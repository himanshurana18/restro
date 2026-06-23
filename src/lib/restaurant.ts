// Central restaurant config — edit values to update site-wide.
export const RESTAURANT = {
  name: "Anantra Cafe & Kitchen",
  tagline: "Where flavor meets warmth.",
  shortTag: "100% Vegetarian • Pure Desi Ghee",
  phone: "+91 98765 43210",
  whatsapp: "919876543210", // digits only for wa.me link
  email: "hello@anantracafe.com",
  address: "Plot 12, Food Street, Sector 18, Noida, UP 201301",
  instagram: "https://instagram.com/anantra_cafe",
  facebook: "https://facebook.com/anantracafe",
  zomato: "https://zomato.com",
  swiggy: "https://swiggy.com",
  mapsUrl: "https://maps.google.com/?q=Anantra+Cafe+Kitchen",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.123!2d77.32!3d28.57!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM0JzEyLjAiTiA3N8KwMTknMTIuMCJF!5e0!3m2!1sen!2sin!4v1700000000000",
  hours: [
    { day: "Mon", open: "11:00", close: "23:00" },
    { day: "Tue", open: "11:00", close: "23:00" },
    { day: "Wed", open: "11:00", close: "23:00" },
    { day: "Thu", open: "11:00", close: "23:00" },
    { day: "Fri", open: "11:00", close: "23:30" },
    { day: "Sat", open: "10:00", close: "23:30" },
    { day: "Sun", open: "10:00", close: "23:00" },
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
