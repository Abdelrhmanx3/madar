import { Suspense } from "react";
import Container from "../global/Container";
import CartButton from "./CartButton";
import DarkMode from "./DarkMode";
import LinksDropdown from "./LinksDropdown";
import Logo from "./Logo";
import NavSearch from "./NavSearch";
import { auth } from "@clerk/nextjs/server";
async function Navbar() {
    const { userId } = await auth();
    const isAdmin = userId === process.env.ADMIN_USER;

    return (
        <nav className="border-b">
            <Container className="flex flex-col sm:flex-row sm:justify-between sm:items-center flex-wrap gap-4 py-8">
                <div className="flex  justify-between sm:w-3xl gap-4">
                    <Logo />
                    <Suspense>
                        <NavSearch />
                    </Suspense>
                </div>
                <div className="flex gap-4 items-center justify-end">
                    <CartButton />
                    <DarkMode />
                    <LinksDropdown isAdmin={isAdmin} />
                </div>
            </Container>
        </nav>
    );
}
export default Navbar;
