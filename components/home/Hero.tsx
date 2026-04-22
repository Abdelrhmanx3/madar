import Link from "next/link";
import { Button } from "../ui/button";
import HeroCarousel from "./HeroCarousel";

function Hero() {
    return (
        <section className="grid grid-cols-1 lg:grid-cols-2  items-center mb-10 gap-10">
            <div>
                <h1 className="max-w-2xl font-bold text-4xl tracking-wide sm:text-6xl capitalize">
                    we are changing the way people shop
                </h1>
                <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Tempora voluptates explicabo placeat enim? Ex veritatis
                    corrupti cumque eaque dolore assumenda!
                </p>
                <Button size={"lg"} className={"mt-10"}>
                    <Link href={"/products"} >Our Products </Link>
                </Button>
            </div>
            <HeroCarousel />
        </section>
    );
}
export default Hero;
