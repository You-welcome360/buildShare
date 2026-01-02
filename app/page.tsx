import FeaturedProducts from "@/components/landing-page/featured-products";
import HeroSection from "@/components/landing-page/hero-section";
import RecentlyLaunchedProducts from "@/components/landing-page/recently-launched-products";
import ProductSkeleton from "@/components/products/prduct-skeleton";
import { Suspense } from "react";


export default function Home() {
  return (
   <div className="">

    <HeroSection />
    <FeaturedProducts />
    
    <Suspense fallback={
      <ProductSkeleton />
    }>
      <RecentlyLaunchedProducts />
    </Suspense>
    
   </div>
  );
}
