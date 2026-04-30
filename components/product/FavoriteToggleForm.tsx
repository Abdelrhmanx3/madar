'use client'
import { toggleFavoriteAction } from "@/utils/action";
import { usePathname } from "next/navigation";
import FormContainer from "../form/FormContainer";
import { CardSubmitButton } from "../form/Buttons";

type FavoriteToggleProps = {
    productId: string;
    favoriteId: string | null;
};

function FavoriteToggleForm({ productId, favoriteId }: FavoriteToggleProps) {
    const path = usePathname();
    const toggleAction = toggleFavoriteAction.bind(null, {
        path,
        productId,
        favoriteId,
    });
    return (
        <FormContainer action={toggleAction}>
            <CardSubmitButton isFav={favoriteId ? true : false}  />
        </FormContainer>
    );
}
export default FavoriteToggleForm;
