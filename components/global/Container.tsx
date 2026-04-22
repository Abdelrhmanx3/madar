import { cn } from "@/lib/utils";
import React from "react";

function Container({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <section  className={cn('max-w-8xl mx-auto px-8 w-full', className)}>
            {children}
        </section>
    );
}
export default Container;
