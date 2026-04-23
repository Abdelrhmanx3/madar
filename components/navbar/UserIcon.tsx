import Image from "next/image";
import { LuUser } from "react-icons/lu";

function UserIcon({ imageUrl }: { imageUrl?: string }) {
    if (imageUrl) {
        return (
            <Image
                src={imageUrl}
                alt="userIcon"
                width={32}
                height={32}
                className="rounded-full object-cover w-6 h-6"
            />
        );
    }
    return <LuUser className="w-6 h-6 rounded-full text-foreground" />;
}

export default UserIcon;
