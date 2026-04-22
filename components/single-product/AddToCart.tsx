import { Button } from "../ui/button"

function AddToCart({productID} : {productID:string}) {
  return (
    <Button className={'capitalize mt-8 w-52'} size={"lg"}>Add to Cart</Button>
  )
}
export default AddToCart