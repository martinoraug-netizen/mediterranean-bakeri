import { Hero } from "@/components/sections/Hero";
import { PopularProducts } from "@/components/sections/PopularProducts";
import { FreshToday } from "@/components/sections/FreshToday";
import { Story } from "@/components/sections/Story";
import { Reviews } from "@/components/sections/Reviews";
import { InstagramFeed } from "@/components/sections/Instagram";
import { VisitUs } from "@/components/sections/VisitUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PopularProducts />
      <FreshToday />
      <Story />
      <Reviews />
      <InstagramFeed />
      <VisitUs />
    </>
  );
}
