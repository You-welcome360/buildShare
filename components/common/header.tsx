import { Building, Compass, Home, ListTree, Loader, LoaderIcon, SparkleIcon, UserIcon } from "lucide-react"
import Link from "next/link"
import { Button } from "../ui/button"
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs"
import { Suspense } from "react";
import CustomUserButton from "./custom-user-button";


const Logo = () => {
    return (
        <Link href='/' className="flex items-center gap-2 group">
            <div className="size-8 rounded-lg bg-primary flex items-center justify-center ">
                <ListTree />
            </div>
            buildShare
        </Link>
    )
}

const Header = () => {
    const isSignedIn = true;
    return (
        <div className="sticky top-0 z-50 border-b bg-background/95
        backdrop-blur supports-backdrop-filter:bg-background/60">
            <div className="wrapper px-12">
                <div className="flex h-16 items-center justify-between">
                    <Logo />
                    <nav className="flex items-center gap-1">
                        <Link href='/' className="flex items-center gap-2 px-3 py-2
                        text-sm font-medium text-muted-foreground transition-color
                        hover:bg-muted/50">
                            <Home className="size-4" />
                            <span>Home</span>
                        </Link>
                        <Link href='/explore' className="flex items-center gap-2 px-3 py-2
                        text-sm font-medium text-muted-foreground transition-color
                        hover:bg-muted/50">
                            <Compass className="size-4" />
                            <span>Explore</span>
                        </Link>

                    </nav>
                    <div className="flex items-center gap-3">
                        <Suspense
                                fallback={
                                    <div>
                                    <LoaderIcon className="size-4 animate-spin" />
                                    </div>
                                }
                                >
                        <SignedOut>
                            <SignInButton />
                            <SignUpButton>
                                <Button>
                                    Sign Up
                                </Button>
                            </SignUpButton>
                        </SignedOut>
                        <SignedIn>
                            <Button asChild>
                                <Link href='/' className="flex items-center gap-2 px-3 py-2
                                        text-sm font-medium text-muted-foreground transition-color
                                        hover:bg-muted/50">
                                    <SparkleIcon className="size-4" />

                                    <span>Submit Project</span>
                                </Link>
                            </Button>
                            <CustomUserButton />

                        </SignedIn>
                        
                    </Suspense>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header