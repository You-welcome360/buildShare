"use client"
import { Loader, Sparkle } from "lucide-react";
import { FormField } from "../forms/form-field";
import { Button } from "../ui/button";
import { useActionState } from "react";
import { addProductAction } from "@/lib/product-action";
import { FormState } from "@/types";
import { cn } from "@/lib/utils";

const initialState: FormState = {
    success: false,
    errors: {},
    message: ""
}
export default function ProductSubmitForm() {
    const [state, formAction, isPending] = useActionState(
        addProductAction,initialState)
    
    const {errors, message, success} = state;
     const getFieldErrors = (fieldName: string): string[] => {
    if (!errors) return [];
    return (errors as Record<string, string[]>)[fieldName] ?? [];
  };
    // console.log(state);
    
    return(
       <form className="space-y-6" action={formAction} >
        {message && (
            <div className={cn("p-4 rounded-lg border",
                success ?
                "bg-primary/10 border-primary text-primary":
                "bg-destructive/10 border-destructive text-destructive"
            )}
            role="alert"
            aria-live="polite"
            >
                {message}
            </div>
        )}
        <FormField 
        label="Product Name"
        name="name"
        id="name"
        placeholder="My Awesome Project"
        required
        onChange={()=>{}}
        error={getFieldErrors("name")}/>

        <FormField 
        label="Slug"
        name="slug"
        id="slug"
        placeholder="awesome-Project"
        required
        onChange={()=>{}}
        error={getFieldErrors("slug")}
        helpertext="URL-friendly version of your product name"/>

        <FormField 
        label="Tagline"
        name="tagline"
        id="tagline"
        placeholder="A breif, catchy description"
        required
        onChange={()=>{}}
        error={getFieldErrors("tagline")}/>

        <FormField 
        label="Description"
        name="description"
        id="description"
        placeholder="Tell us about your project"
        required
        onChange={()=>{}}
        error={getFieldErrors("description")}
        textarea/>

        <FormField 
        label="Website URL"
        name="websiteUrl"
        id="websiteurl"
        placeholder="htpps://www.websiteurl.com"
        required
        onChange={()=>{}}
        error={getFieldErrors("websiteurl")}
        helpertext="Enter your product's website or landing page"/>
  
        <FormField 
        label="Tags"
        name="tags"
        id="tags"
        placeholder="AI, Productivity, Saas"
        required
        onChange={()=>{}}
        error={getFieldErrors("tags")}
        helpertext="Comma-seperated tags (e.g:AI, Productivity, Saas)"/>
        
        <Button type="submit" size={'lg'}
        className="w-full">
           {isPending ? (
            <Loader className="size-4 animate-spin" />
           ):(
             <>
            <Sparkle className="size-4" />
            Submit Project
            </>
           )
           }
            </Button>
       </form>
    )
}