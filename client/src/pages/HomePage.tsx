import { BestSellers } from "@/components/home/BestSellers";
import { BrandStory } from "@/components/home/BrandStory";
import { BridalBand } from "@/components/home/BridalBand";
import { EditorialShowcase } from "@/components/home/EditorialShowcase";
import { Hero } from "@/components/home/Hero";
import { InstagramGallery } from "@/components/home/InstagramGallery";
import { Occasions } from "@/components/home/Occasions";
import { ShopByCollection } from "@/components/home/ShopByCollection";
import { TrendingNow } from "@/components/home/TrendingNow";
import { useReveal } from "@/hooks/useReveal";

export function HomePage() {
  const page = useRef<HTMLDivElement>(null);
  useReveal(page);

  return (
    <div ref={page}>
      <Hero />
      <ShopByCollection />
      <EditorialShowcase />
      <BestSellers />
      <BridalBand />
      <TrendingNow />
      <Occasions />
      <BrandStory />
      <InstagramGallery />
    </div>
  );
}
import { useRef } from "react";
