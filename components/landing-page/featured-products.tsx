"use cache";
import SectionHeader from "@/components/common/section-header";
import { ArrowRight, SparkleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ProductCard from "../products/product-card";
import { getFeaturedProducts } from "@/lib/product-select";


export default async function FeaturedProducts(){
    // const featuredProducts = [
    //     {
    //         id: 1,
    //         name: "ParityKit",
    //         description: "A toolkit for creating parity products",
    //         tags: ["SaaS", "Pricing","Global"],
    //         votes: 615,
    //         isFeatured: true
    //     },{
    //         id: 2,
    //         name: "Mordern Full Stack Next.Js Course",
    //         description: "Learn to build production-ready full stack apps with Next.js",
    //         tags: ["Next.js", "Full-Stack","Course"],
    //         votes: 615,
    //         isFeatured: false
    //     }
    // ]
    const featuredProducts = await getFeaturedProducts()
    return(
        <section className="py-20 bg-muted/20">
            <div className="wrapper">
                <div className="flex items-center justify-between mb-8">
                    <SectionHeader title="Featured Today"
                    icon={SparkleIcon}
                    description="Top picks from our community this week" />
                    <Button asChild variant='outline'
                    className="hidden sm:flex">
                        <Link href='/explore'>View All <ArrowRight/></Link>
                        </Button>
                </div>
                <div className="grid-wrapper">
                    {featuredProducts.map((prodcut)=>(
                        <ProductCard key ={prodcut.id} product={prodcut} />
                    ))}
                </div>
            </div>
        </section>
    )
}