"use client";

import { ReloadIcon, TrashIcon } from "@radix-ui/react-icons";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SignInButton } from "@clerk/nextjs";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { CiEdit } from "react-icons/ci";
type btnSize = "default" | "lg" | "sm";

type SubmitButtonProps = {
    className?: string;
    text?: string;
    size?: btnSize;
};

export function SubmitButton({
    className = "",
    text = "submit",
    size = "lg",
}: SubmitButtonProps) {
    const { pending } = useFormStatus();

    return (
        <Button
            type="submit"
            disabled={pending}
            className={cn("capitalize", className)}
            size={size}
        >
            {pending ? (
                <>
                    <ReloadIcon className="mr-2 h-4 w-4 animate-spin" />
                    Please wait...
                </>
            ) : (
                text
            )}
        </Button>
    );
}
type actionType = "edit" | "delete";
export const IconButton = ({ actionType }: { actionType: actionType }) => {
    const { pending } = useFormStatus();
    const renderIcon = () => {
        switch (actionType) {
            case "edit":
                return <CiEdit />;
            case "delete":
                return <TrashIcon />;
            default:
                const never: never = actionType;
                throw new Error(`Invalid Action ${never}`);
        }
    };
    return (
        <Button
            type="submit"
            size={"icon"}
            variant={"link"}
            className={"cursor-pointer p-2"}
        >
            {pending ? <ReloadIcon /> : renderIcon()}
        </Button>
    );
};

export const CardSignInButton = () => {
    return <SignInButton mode="modal">
        <Button
            size={"icon"}
            variant={"outline"}
            className={"p-2 cursor-pointer"}
        >
            <FaRegHeart />
        </Button>
    </SignInButton>;
};

export const CardSubmitButton = ({ isFav }: { isFav: boolean }) => {
    const { pending } = useFormStatus();
    return (
        <Button
            size={"icon"}
            variant={"outline"}
            className={"p-2 cursor-pointer"}
            type="submit"
        >
            {pending ? (
                <ReloadIcon className="animate-spin" />
            ) : isFav ? (
                <FaHeart />
            ) : (
                <FaRegHeart />
            )}
        </Button>
    );
};
export const ProductSignInButton = () => {
  return (
    <SignInButton mode='modal'>
      <Button type='button' size='default' className='mt-8'>
        Please Sign In
      </Button>
    </SignInButton>
  );
};