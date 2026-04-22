import ProductsGrid from "./ProductsGrid";
import ProductsList from "./ProductsLits";
import { LuLayoutGrid, LuList } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { fetchAllProducts } from "@/utils/action";
import Link from "next/link";

async function ProductsContainer({
    layout,
    search,
}: {
    layout: string;
    search: string;
}) {
    const products = await fetchAllProducts({search});
    const totalProducts = products.length;
    const searchTerm = search ? `&${search}` : "";
    return (
        <>
            {/* Header */}
            <section className="flex flex-row justify-between items-center">
                <div>
                    <h4 className="font-medium text-lg">
                        {totalProducts} Product{totalProducts > 1 && "s"}
                    </h4>
                </div>
                <div className="flex gap-x4">
                    <Button
                        variant={layout === "list" ? "ghost" : "default"}
                        size={"icon-lg"}
                    >
                        <Link href={`/products?layout=grid${searchTerm}`}>
                            <LuLayoutGrid />
                        </Link>
                    </Button>
                    <Button
                        variant={layout === "grid" ? "ghost" : "default"}
                        size={"icon-lg"}
                    >
                        <Link href={`/products?layout=list${searchTerm}`}>
                            <LuList />
                        </Link>
                    </Button>
                </div>
            </section>
            {/* Products */}
            <div>
                {totalProducts === 0 ? (
                    <h5 className="text-2xl mt-16">
                        Sorry, no products matched your search
                    </h5>
                ) : layout === "grid" ? (
                    <ProductsGrid products={products} />
                ) : (
                    <ProductsList products={products} />
                )}
            </div>
        </>
    );
}
export default ProductsContainer;
