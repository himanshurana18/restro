import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "@/components/CartContext";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TodaySpecial from "@/components/TodaySpecial";
import About from "@/components/About";
import Menu from "@/components/Menu";
import BookTable from "@/components/BookTable";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Offers from "@/components/Offers";
import Events from "@/components/Events";
import LoyaltyCard from "@/components/LoyaltyCard";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Cart from "@/components/Cart";
import Chatbot from "@/components/Chatbot";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BackToTop from "@/components/BackToTop";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Anantra Cafe & Kitchen — 100% Vegetarian Cafe in Noida" },
      { name: "description", content: "A modern vegetarian multi-cuisine cafe serving North Indian, Indo-Chinese, fast food, beverages & desserts in pure desi ghee. Book a table or order online via WhatsApp." },
      { property: "og:title", content: "Anantra Cafe & Kitchen" },
      { property: "og:description", content: "Where flavor meets warmth. 100% vegetarian. Pure desi ghee. Book your table today." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <CartProvider>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <TodaySpecial />
        <About />
        <Menu />
        <Offers />
        <BookTable />
        <Gallery />
        <Reviews />
        <Events />
        <LoyaltyCard />
        <Contact />
      </main>
      <Footer />
      <Cart />
      <Chatbot />
      <FloatingWhatsApp />
      <BackToTop />
      <Toaster position="top-center" />
    </CartProvider>
  );
}
