"use client"
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { downVoteProductAction, upVoteProductAction } from "@/lib/product-action";
import { useOptimistic, useTransition } from "react";

export default function VotingButton({hasVoted,voteCount:initialVoteCount,productId}:
    {hasVoted?:boolean, voteCount:number, productId: number}
) {

    const [optimisticVoteCount,setOptimisticVoteCount] = useOptimistic(
        initialVoteCount, (currentCount,change: number) =>Math.max(0, currentCount + change));

    const [isPending, startTransition] = useTransition();

    const handleUpvote = async ()=>{
       startTransition(async ()=>{
         setOptimisticVoteCount(1);
       await upVoteProductAction(productId);
       })
        // console.log(
        //     result
        // );
        
    }
    const handleDownvote = async ()=>{
       startTransition(async()=>{
         setOptimisticVoteCount(-1);
        await downVoteProductAction(productId)
       })
        // console.log(
        //     result
        // );
        
    }
    return(
         <div className="flex flex-col items-center gap-1 shrink-0"
         onClick={(e)=>{
            e.preventDefault();
            e.stopPropagation();
         }}>
                    <Button
                    onClick={handleUpvote}
                    variant='ghost' size='icon-sm'
                    className={cn("h-8 w-8 text-primary", 
                        hasVoted
                        ? "bg-primary/10 text-primary hover:bg-primary/20" : 
                        "hover:bg-primary/10 hover:text-primary"
                    )}>
                        <ChevronUp className="size-5" />
                    </Button>
                    <span className="text-sm font-semibold transition-colors text-foreground">
                        {optimisticVoteCount}
                    </span>
                    <Button
                    onClick={handleDownvote}
                    disabled={isPending}
                    variant='ghost' size='icon-sm'
                    className=
                    {cn("h-8 w-8 text-primary", 
                        hasVoted
                        ? "hover:text-destructive" : 
                        "opacity-50 cursor-not-allowed"
                    )}>
                        <ChevronDown className="size-5" />
                    </Button>
                 </div>
    )
}