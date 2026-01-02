import Link from "next/link";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { ArrowRight, EyeIcon, RocketIcon, Sparkle, UserIcon } from "lucide-react";
import StarsCard from "./stars-card";

const LiveBadge = ()=>{
    return(
            <Badge
            variant='outline'
            className="px-14 py-2 mb-8 text-sm backdrop-blur-sm"
            >
            <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex 
                h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>    
            <span className="text-muted-foreground">Join thousands of creators sharing their work</span></Badge>
    )
}

export default function HeroSection(){
    const starData = [
        {
        icon: RocketIcon,
        value: "2.5K",
        label : "Projects Shared"
    },
    {
        icon: UserIcon,
        value: "1.8K",
        label : "Active Creators",
        hasBorder: true
    },
    {
        icon: EyeIcon,
        value: "50K",
        label : "Monthly Visitors"
    }
    ]
    return(
   <section className="relative overflow-hidden
     bg-linear-to-b from-background via-background 
     to-muted/20">
     <div className="wrapper" >
    <div className="flex flex-col items-center justify-center
    lg:py-24 py-12 text-center">
        <LiveBadge/>
    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 max-w-5xl">Share What You&apos;ve Built, Discover What&apos;s Launching</h1>
   <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
    Lorem ipsum dolor sit amet consectetur adipisicing elit.
     Nihil quos quidem iste necessitatibus 
    molestiae saepe ipsam illum, nobis recusandae iure.
   </p>
  <div className="flex flex-col sm:flex-row gap-4 mb-16">
     <Button asChild size="lg"
     className="btn-glow text-base px-8 shadow-lg">
        <Link href='/submit'><Sparkle className="size-5" />Share Your Project</Link>
     </Button>
  <Button variant='secondary' asChild size="lg"
     className="btn-glow text-base px-8 shadow-lg">
        <Link href='/explore'>Explore Projects<ArrowRight className="size-5" />
</Link>
     </Button>
  </div>
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 max-w-2xl w-full">
    {starData.map((stat)=>(
    <StarsCard key={stat.label} {...stat} />
  ))}
  </div>
   </div>
   {/* <StarsCard /> */}
   </div>
   </section>
    )
}