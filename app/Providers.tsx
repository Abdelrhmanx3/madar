"use client";
import { Toaster } from "sonner";
import { ThemeProvider } from "./ThemeProvider";
function Providers({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Toaster
                position="top-center"
                richColors
                duration={3000}
                visibleToasts={3}
                expand
                toastOptions={{
                    unstyled: false,
                    classNames: {
                        icon: "hidden",
                    },
                }}
            />
            <ThemeProvider
                attribute={"class"}
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
            >
                {children}
            </ThemeProvider>
        </>
    );
}
export default Providers;
