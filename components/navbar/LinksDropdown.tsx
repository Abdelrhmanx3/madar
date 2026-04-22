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
function LinksDropdown() {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                className={cn(
                    buttonVariants({ variant: "outline", size: "icon" }),
                    "flex gap-4 max-w-9 p-2 h-9",
                )}
            >
                <LuAlignLeft className="w-6 h-6" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
                className={"w-48"}
                align="start"
                sideOffset={10}
            >
                {links.map((link) => {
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
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
export default LinksDropdown;
