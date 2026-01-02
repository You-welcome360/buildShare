
import { Calendar, RocketIcon } from "lucide-react";
import SectionHeader from "../common/section-header";
import ProductCard from "../products/product-card";
import EmptyState from "../common/empty-state";
import { getRecentlyLaunchedProducts } from "@/lib/product-select";

export default async function RecentlyLaunchedProducts() {
    const recentlyLaunchedProducts = await getRecentlyLaunchedProducts();
    // console.log(recentlyLaunchedProducts);
    
    return(
        <section className="py-20">
            <div className="wrapper space-y-12">
                <SectionHeader 
                title="Recently Launched"
                icon={RocketIcon}
                description="The most reccently launched products on the platform"/>

                {recentlyLaunchedProducts.length > 0 ? (
                <div className="grid-wrapper">
                 {recentlyLaunchedProducts.map((prodcut)=>(
                   <ProductCard key ={prodcut.id} product={prodcut} />
                ))}
            </div>
              ) :(
                <EmptyState 
                message="No products launched in the last week.
                Come back soon for new launches"
                icon={Calendar} />
              ) }
            </div>
              
        </section>
    )
}