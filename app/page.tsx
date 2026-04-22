import Loading from "@/components/global/Loading";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Hero from "@/components/home/Hero";
import { Suspense } from "react";

async function HomePage() {
    return <>
    <Hero/>
    <Suspense fallback={<Loading/>}>
    <FeaturedProducts/>
    </Suspense>
    </>;
}

export default HomePage;
