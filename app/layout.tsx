import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import Navbar from "@/components/navbar/Navbar";
import Container from "@/components/global/Container";
import Providers from "./Providers";
import { ClerkProvider } from "@clerk/nextjs";
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
    title: "Madar",
    description: "A nifty store built with Next.js",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <ClerkProvider>
            <html
                lang="en"
                className={cn("font-sans", inter.variable)}
                suppressHydrationWarning
            >
                <head>
                    <link rel="icon" href="/favicon.png" />
                </head>
                <body
                    className="min-h-full flex flex-col"
                    suppressHydrationWarning
                >
                    <Providers>
                        <Navbar />
                        <Container className="py-15">{children}</Container>
                    </Providers>
                </body>
            </html>
        </ClerkProvider>
    );
}
