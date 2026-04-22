import { MdFavorite } from "react-icons/md";
import { Button } from '../ui/button'
function FavoriteToggleButton({productID} : {productID : string}) {
  return (
      <Button variant={'outline'} size={"default"}>
        <MdFavorite/>
      </Button>
  )
}
export default FavoriteToggleButton