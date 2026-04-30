"use client";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Button, buttonVariants } from "../ui/button";
import { LuShare2 } from "react-icons/lu";

import {
    XShareButton,
    EmailShareButton,
    LinkedinShareButton,
    XIcon,
    EmailIcon,
    LinkedinIcon,
} from "react-share";
import { cn } from "@/lib/utils";

function ShareButton({ productId, name }: { productId: string; name: string }) {
    const url = process.env.NEXT_PUBLIC_WEBSITE_URL;
    const shareLink = `${url}/products/${productId}`;

    return (
        <Popover>
            <PopoverTrigger
                className={cn(
                    buttonVariants({ variant: "outline", size: "icon" }),
                    "p-2",
                )}
            >
                <LuShare2 />
            </PopoverTrigger>
            <PopoverContent
                side="top"
                align="end"
                sideOffset={10}
                className="flex items-center gap-x-2 justify-center w-full"
            >
                <XShareButton url={shareLink} title={name}>
                    <XIcon size={32} round />
                </XShareButton>
                <LinkedinShareButton url={shareLink} title={name}>
                    <LinkedinIcon size={32} round />
                </LinkedinShareButton>
                <EmailShareButton url={shareLink} subject={name}>
                    <EmailIcon size={32} round />
                </EmailShareButton>
            </PopoverContent>
        </Popover>
    );
}
export default ShareButton;
