import { fetchFeaturedProducts } from "@/utils/action"
import EmptyList from "../global/EmptyList"
import SectionTitle from "../global/SectionTitle"
import ProductsGrid from "../product/ProductsGrid"

async function FeaturedProducts() {
  const products = await fetchFeaturedProducts()
  if(products.length === 0 ) return <EmptyList/>
  return (
    <div>
      <SectionTitle text="Featured Product"/>
      <ProductsGrid products = {products}/>
    </div>
  )
}
export default FeaturedProducts