import { auth } from "@clerk/nextjs/server";
import { CardSignInButton } from "../form/Buttons";
import { fetchFavoriteId } from "@/utils/action";
import FavoriteToggleForm from "./FavoriteToggleForm";
async function FavoriteToggleButton({ productId }: { productId: string }) {
    const { userId } = await auth();
    if (!userId) return <CardSignInButton />;
    const favoriteId = await fetchFavoriteId({ productId });
    return (
        <FavoriteToggleForm productId={productId} favoriteId={favoriteId} />
    );
}
export default FavoriteToggleButton;
