import { VscCode } from "react-icons/vsc"
import { Button } from "../ui/button"
import Link from "next/link"
function Logo () {
  return <Button size={'icon-lg'}>
    <Link href={'/'} >
    <VscCode />
    </Link>
  </Button>
}
export default Logo