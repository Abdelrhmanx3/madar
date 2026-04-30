"use client";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
} from "../ui/dropdown-menu";
import { LuAlignLeft } from "react-icons/lu";
import { links } from "@/utils/NavLinks";
import Link from "next/link";
import { buttonVariants } from "../ui/button";
import { cn } from "@/lib/utils";
import SignOutLink from "./SignOutLink";
import UserIcon from "./UserIcon";
import { SignInButton, SignUpButton, useUser } from "@clerk/nextjs";
function LinksDropdown({ isAdmin }: { isAdmin: boolean }) {
    const { isSignedIn, user, isLoaded } = useUser();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                className={cn(
                    buttonVariants({ variant: "outline" }),
                    "flex gap-4  p-2 h-10! items-center",
                )}
            >
                <LuAlignLeft className="w-6 h-6" />
                <UserIcon imageUrl={user?.imageUrl} />
            </DropdownMenuTrigger>
            <DropdownMenuContent
                className={"w-48"}
                align="start"
                sideOffset={10}
            >
                {isSignedIn && isLoaded ? (
                    <div>
                        {links.map((link) => {
                            if (link.label === "dashboard" && !isAdmin)
                                return null;
                            return (
                                <DropdownMenuItem key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="capitalize w-full"
                                    >
                                        {link.label}
                                    </Link>
                                </DropdownMenuItem>
                            );
                        })}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                            <SignOutLink />
                        </DropdownMenuItem>
                    </div>
                ) : (
                    <>
                        <DropdownMenuItem>
                            <SignInButton mode="modal">
                                <button className="w-full text-left">
                                    Login
                                </button>
                            </SignInButton>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <SignUpButton mode="modal">
                                <button className="w-full text-left">
                                    Register
                                </button>
                            </SignUpButton>
                        </DropdownMenuItem>
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
export default LinksDropdown;
